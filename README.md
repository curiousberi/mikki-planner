# Mikki

A year planner you talk to.

Mikki started as a 2027 planner and turned into a voice journal. You tell it what you want from the year, and it draws your year as a map. Then you just talk (or type) whenever something is on your mind, and it files every thought in the right place and hands you one small next step.

![Mikki](public/og.png)

## What it does

- **Your goals become a map of circles.** A short setup asks about your people, your week, how life feels right now and what you want from the year. Every goal becomes a circle, grouped by part of life: health, money, work, family, fun, mind.
- **Every goal opens into a two-minute step.** Tap any step and it splits into smaller ones, until the next one is something you can start right now.
- **Talk instead of type.** Hold the space bar (or tap the mic) and just say it. Say three things in one breath and Mikki splits them apart.
- **Each entry lands as a dot on the goal it belongs to.** "Bought flour for the bread" goes on your baking goal. Anything that doesn't fit a goal goes to your journal.
- **Three mentions grow a new circle.** Keep bringing up something that isn't a goal yet, and after the third time it gets its own circle.
- **Goal bingo.** A 5 by 5 card of milestones for your year, written from your own goals when the AI is on. Get five in a line.
- **365 dots.** One dot for every day of the year. Tick one thing and the day lights up.

## Set it up in five steps

1. **Install Node.js** version 20.12 or newer from [nodejs.org](https://nodejs.org).
2. **Get this folder.** Click the green Code button above, then Download ZIP (or `git clone` it). Open a terminal inside the folder and run:
   ```
   npm install
   ```
3. **Add your Claude key.** Copy `.env.example` to a new file called `.env`, then paste your API key after `ANTHROPIC_API_KEY=`. You get a key at [platform.claude.com](https://platform.claude.com) under API keys. (Already use Anthropic's `ant` command line tool? `ant auth login` works too, and you can skip the key.)
4. **Start it:**
   ```
   npm start
   ```
5. **Open [http://localhost:3000](http://localhost:3000) in Chrome**, go through the setup, and start talking.

No key? Mikki still runs. It falls back to simple built-in rules: entries still land on your goals and steps still split, just less cleverly.

## Where your data lives

**Everything you write stays in your browser's localStorage**, on this computer, in this browser. There is no account and no database. The server keeps nothing: it only passes text to Claude and hands back the answer.

- Clearing your browser data deletes your planner. Use the **Copy a backup** button now and then, and paste it somewhere safe.
- A different browser or computer starts a fresh, empty planner.

What does leave your computer:

- When Mikki needs to think, it sends the words it needs to Claude, through your own key.
- In Chrome, voice typing uses the browser's own speech service, which sends your audio to Google to turn it into text. Typing never does.
- The page loads its fonts from Google Fonts.

## Voice

Voice uses the speech recognition built into the browser. **It works best in Chrome.** Edge and recent Safari usually work too. Firefox doesn't support it, so the mic button doesn't show there and you type instead.

## Cost

Every time Mikki thinks, it is one call to Claude on your key, billed by Anthropic. To keep a loop from ever running up your bill, Mikki stops after 150 calls a day per browser (it keeps saving everything, it just stops thinking until tomorrow).

To spend less, put this line in `.env`:

```
MIKKI_FAST_MODEL=claude-haiku-5-5
```

## Settings

In `.env`:

| Setting | What it does |
|---|---|
| `ANTHROPIC_API_KEY` | Your Claude key. Empty means no AI. |
| `MIKKI_MODEL` | The model for plans and reflections. Default `claude-opus-5-5`. |
| `MIKKI_FAST_MODEL` | The model for quick jobs. Default: same as `MIKKI_MODEL`. |
| `PORT` | Default `3000`. |
| `HOST` | Default `127.0.0.1`, so only your own computer can open it. |

At the top of the script in `public/index.html`, in `CONFIG`:

| Setting | What it does |
|---|---|
| `aiUrl` | Where the page asks Claude. Set it to `""` to switch the AI off. |
| `aiCap` | Most AI calls per browser per day. Default `150`. |
| `site`, `shareUrl` | Your own address if you host Mikki somewhere. Used on share cards and share links. |

## Putting it online

The server only listens on your own computer on purpose. If you put it on the internet as it is, anyone who finds it can use your Claude key. Add a login in front of it first.

## What's inside

```
server.js        the tiny server: serves the page, answers /api/ai with your key
public/
  index.html     the whole planner: one file, no build step
  og.png, icon-192.png, icon-512.png, manifest.webmanifest
.env.example     copy to .env and add your key
```

## License

MIT. See [LICENSE](LICENSE).
