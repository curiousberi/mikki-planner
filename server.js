// Mikki's tiny server.
// It does two things: serves the planner page from ./public, and answers the
// page's "think about this" calls at /api/ai using your own Claude API key.
// Nothing you write is stored here. Your planner lives in your browser.

import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";

const here = path.dirname(fileURLToPath(import.meta.url));
try {
  process.loadEnvFile(path.join(here, ".env"));
} catch {
  // no .env file: fine, the key can also come from the shell or `ant auth login`
}

const PORT = Number(process.env.PORT) || 3000;
// 127.0.0.1 means only this computer can reach the server (and spend your key).
const HOST = process.env.HOST || "127.0.0.1";
const MODEL = process.env.MIKKI_MODEL || "claude-opus-5-5";
const FAST_MODEL = process.env.MIKKI_FAST_MODEL || MODEL;
const PUBLIC = path.join(here, "public");

// The page asks for three speeds. "default" is for plans and reflections,
// "fast" and "quick" are for splitting what you said and shrinking one step.
const TIERS = {
  default: { model: MODEL, effort: "medium" },
  fast: { model: FAST_MODEL, effort: "low" },
  quick: { model: FAST_MODEL, effort: "low" },
};

// Models that can hand a declined request to another model inside the same call.
const FALLBACK_MODELS = new Set([
  "claude-opus-5-5",
  "claude-opus-5",
  "claude-sonnet-5-5",
  "claude-fable-5-2",
  "claude-fable-5-1",
]);

// An empty line in .env ("ANTHROPIC_API_KEY=") should mean "no key", not a blank key.
for (const name of ["ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN"]) {
  if (process.env[name] !== undefined && !process.env[name].trim()) delete process.env[name];
}

function hasCredentials() {
  if (process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN) return true;
  // `ant auth login` (Anthropic's command line tool) keeps its sign-in here
  try {
    return fs.readdirSync(path.join(os.homedir(), ".config", "anthropic", "credentials")).some((f) => f.endsWith(".json"));
  } catch {
    return false;
  }
}

let client = null;
if (hasCredentials()) {
  try {
    client = new Anthropic(); // reads ANTHROPIC_API_KEY, or an `ant auth login` sign-in
  } catch (err) {
    console.warn("Could not start the Claude client: " + err.message);
  }
}
if (!client) {
  console.warn("No Claude key found, so Mikki will use its simple built-in rules.");
  console.warn("Add ANTHROPIC_API_KEY to .env to turn the AI on.");
}

function coded(code, status) {
  const e = new Error(code);
  e.code = code;
  e.status = status;
  return e;
}

async function think(prompt, wantJson, tierName) {
  const tier = TIERS[tierName] || TIERS.default;
  const params = {
    model: tier.model,
    max_tokens: 16000,
    output_config: { effort: tier.effort },
    messages: [{ role: "user", content: prompt }],
  };
  if (wantJson) {
    params.system =
      "Reply with only the JSON the message asks for. No code fences, no words before or after it.";
  }

  const res = FALLBACK_MODELS.has(tier.model)
    ? await client.beta.messages.create({
        ...params,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
      })
    : await client.messages.create(params);

  if (res.stop_reason === "refusal") throw coded("refusal", 422);
  const text = res.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
  if (res.stop_reason === "max_tokens" && wantJson) throw coded("too_long", 502);
  return { text, usage: res.usage, model: res.model };
}

// Pull the JSON out of a reply, even if it came wrapped in a code fence.
function parseJson(text) {
  const t = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "").trim();
  try {
    return JSON.parse(t);
  } catch {}
  const starts = [t.indexOf("{"), t.indexOf("[")].filter((i) => i >= 0);
  const end = Math.max(t.lastIndexOf("}"), t.lastIndexOf("]"));
  if (!starts.length || end < 0) throw coded("bad_json", 502);
  try {
    return JSON.parse(t.slice(Math.min(...starts), end + 1));
  } catch {
    throw coded("bad_json", 502);
  }
}

function readBody(req, limit = 512 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(coded("too_big", 413));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function sendJson(res, status, obj) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(obj));
}

async function handleAi(req, res) {
  if (req.method === "GET") return sendJson(res, 200, { ai: Boolean(client) });
  if (req.method !== "POST") return sendJson(res, 405, { code: "method" });

  // Only the page itself may call this: no other website can spend your key.
  const origin = req.headers.origin;
  if (origin) {
    let ok = false;
    try {
      ok = new URL(origin).host === req.headers.host;
    } catch {}
    if (!ok) return sendJson(res, 403, { code: "origin" });
  }
  if (!String(req.headers["content-type"] || "").includes("application/json")) {
    return sendJson(res, 415, { code: "json_only" });
  }
  if (!client) return sendJson(res, 503, { code: "no_key" });

  const started = Date.now();
  try {
    const body = JSON.parse(await readBody(req));
    const prompt = String(body.prompt || "");
    if (!prompt.trim()) return sendJson(res, 400, { code: "empty" });
    const tier = TIERS[body.tier] ? body.tier : "default";
    const out = await think(prompt, Boolean(body.json), tier);
    // Log only sizes and timing, never what anyone wrote.
    console.log(
      `ai ${tier} ${out.model} ${Date.now() - started}ms in:${out.usage?.input_tokens ?? "?"} out:${out.usage?.output_tokens ?? "?"}`
    );
    if (body.json) return sendJson(res, 200, { data: parseJson(out.text) });
    return sendJson(res, 200, { text: out.text });
  } catch (err) {
    if (err.code && err.status) {
      console.warn(`ai failed: ${err.code}`);
      return sendJson(res, err.status, { code: err.code });
    }
    if (err instanceof SyntaxError) return sendJson(res, 400, { code: "bad_request" });
    if (err instanceof Anthropic.AuthenticationError) {
      console.warn("ai failed: the Claude API key was rejected. Check ANTHROPIC_API_KEY in .env.");
      return sendJson(res, 401, { code: "bad_key" });
    }
    if (err instanceof Anthropic.RateLimitError) {
      console.warn("ai failed: rate limited, try again in a minute.");
      return sendJson(res, 429, { code: "rate_limited" });
    }
    if (err instanceof Anthropic.BadRequestError) {
      console.warn("ai failed: bad request: " + err.message);
      return sendJson(res, 400, { code: "bad_request" });
    }
    if (err instanceof Anthropic.APIError) {
      console.warn(`ai failed: API error ${err.status}: ${err.message}`);
      return sendJson(res, 502, { code: "api_error" });
    }
    if (err instanceof Anthropic.AnthropicError) {
      // The client could not find a usable key or sign-in. Stop trying until restart.
      console.warn("ai failed: no usable Claude key or sign-in (" + err.message + "). Using built-in rules.");
      client = null;
      return sendJson(res, 503, { code: "no_key" });
    }
    console.error("ai failed:", err);
    return sendJson(res, 500, { code: "server_error" });
  }
}

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".webmanifest": "application/manifest+json",
  ".json": "application/json",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function serveFile(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405);
    return res.end();
  }
  let p;
  try {
    p = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400);
    return res.end();
  }
  if (p.endsWith("/")) p += "index.html";
  const file = path.normalize(path.join(PUBLIC, p));
  if (!file.startsWith(PUBLIC + path.sep)) {
    res.writeHead(403);
    return res.end();
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      return res.end("Not found");
    }
    res.writeHead(200, {
      "content-type": TYPES[path.extname(file)] || "application/octet-stream",
      "cache-control": "no-cache",
    });
    res.end(req.method === "HEAD" ? undefined : data);
  });
}

const server = http.createServer((req, res) => {
  if (req.url === "/api/ai" || req.url.startsWith("/api/ai?")) {
    handleAi(req, res);
  } else {
    serveFile(req, res);
  }
});

server.listen(PORT, HOST, () => {
  const shown = HOST === "127.0.0.1" || HOST === "0.0.0.0" ? "localhost" : HOST;
  console.log(`Mikki is running at http://${shown}:${PORT}`);
  console.log(client ? `AI: on (${MODEL}, fast replies: ${FAST_MODEL})` : "AI: off (no key), using built-in rules");
});
