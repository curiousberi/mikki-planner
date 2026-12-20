# Mikki

A year planner you talk to.

Mikki started as a 2027 planner and turned into a voice journal. You tell it what you want from the year, and it draws your year as a map. Then you just talk (or type) whenever something is on your mind, and it files every thought in the right place and hands you one small next step.

![Mikki](public/og.png)

## See it move

<p align="center">
  <img src="docs/dots-split.gif" width="300" alt="Tapping a goal opens its steps as dots, and tapping a dot breaks it into smaller dots">
  &nbsp;&nbsp;
  <img src="docs/voice.gif" width="300" alt="Saying three things into the mic at once, and Mikki turning them into three dots">
</p>
<p align="center"><b>Left:</b> tap a goal and it opens into dots. Tap a dot and it breaks into smaller ones.<br><b>Right:</b> say three things in one breath. Each one becomes its own dot on the goal it belongs to.</p>

## What it does

- **Your goals become a map of circles.** A short setup asks about your people, your week, how life feels right now and what you want from the year. Every goal becomes a circle, grouped by part of life: health, money, work, family, fun, mind.
- **Every goal opens into a two-minute step.** Tap any step and it splits into smaller ones, until the next one is something you can start right now.
- **Talk instead of type.** Hold the space bar (or tap the mic) and just say it. Say three things in one breath and Mikki splits them apart.
- **Each entry lands as a dot on the goal it belongs to.** "Bought flour for the bread" goes on your baking goal. Anything that doesn't fit a goal goes to your journal.
- **Three mentions grow a new circle.** Keep bringing up something that isn't a goal yet, and after the third time it gets its own circle.
- **Goal bingo.** A 5 by 5 card of milestones for your year, written from your own goals when the AI is on. Get five in a line.
- **365 dots.** One dot for every day of the year. Tick one thing and the day lights up.
- **Wheel of life.** Rate health, money, work, family, fun and mind out of 10. The lower an area, the more often Mikki suggests something from it.

## A tour

Every screen below belongs to Sam, a made-up person, about ten weeks into 2027. The AI's answers in these pictures were written ahead of time for Sam. With your own key, Claude writes them from what you say.

### Setup: talk about your year

![Setup: a step asking what you want from the year, with a mic, a text box and a small map growing on the right](docs/screenshots/setup.png)

Seven short steps: your name, your people, your week, how life feels, your goals, one word for the year and who you're becoming. Talk or type. The little map on the right grows as you go.

![After setup: the year drawn as a map, with a note about what Sam seems to want and one first step](docs/screenshots/your-year.png)

Then Mikki reads all of it, draws your year and gives you one first step you can start right now.

### Home: just talk

![Home: "What's on your mind, Sam?" with a big round mic, a text box and the next small step underneath](docs/screenshots/home.png)

One question, one mic. Tap it and say whatever is on your mind. Underneath is your next small step.

### The map of your year

![The map: the year in the middle, six parts of life around it, each goal a circle with a progress ring and small dots for entries](docs/screenshots/map.png)

The year sits in the middle, with the six parts of life around it and your goals around those. Each ring fills as you make progress. Each small dot is something you said, filed beside the goal it belongs to.

### Every goal opens into dots

<p>
  <img src="docs/screenshots/goal-dots.png" width="49%" alt="A goal opened into a column of dots, one per step, done steps crossed out">
  <img src="docs/screenshots/dot-split.png" width="49%" alt="One step tapped open into five smaller steps beside it">
</p>

Tap a goal and its steps open as a column of dots. Tap any dot and it splits into smaller ones (yellow means "two minutes, no decision needed"), and so on until the next step is easy.

![Goal details: the map zoomed into one goal, with everything said about it listed on the right](docs/screenshots/goal-details.png)

**Details** shows everything you've said about a goal, with buttons to break it into steps, reply, move it or mark it done.

### Today

![Today: a two-minute starter, then the day's list, with the top one highlighted](docs/screenshots/today.png)

Your day in one list: your habits for the day, plus the next step from whatever you've been talking about. Had a rough day? **Shrink it** keeps only the essentials, in their smallest form.

### 365 dots, the wheel of life and goal bingo

![365 dots: 68 of 365 days lit, in a grid by month](docs/screenshots/365-dots.png)

![Wheel of life: a six-sided chart of health, money, work, family, fun and mind, with a slider for each](docs/screenshots/wheel.png)

![Goal bingo: a 5 by 5 card of milestones from Sam's own goals, with the done ones filled in](docs/screenshots/bingo.png)

### And more

<p>
  <img src="docs/screenshots/12-weeks.png" width="49%" alt="The first 12 weeks: one focus a week">
  <img src="docs/screenshots/day-page.png" width="49%" alt="A day's page: free writing for one day, with a button to turn it into dots">
</p>
<p>
  <img src="docs/screenshots/journal.png" width="49%" alt="Thoughts and journal: entries that don't belong to a goal">
  <img src="docs/screenshots/index.png" width="49%" alt="Index: every goal as a list, grouped by part of life, with a percentage">
</p>

![Share card: "Sam's 2027" as a picture to share, with tabs for the bingo card and the dots](docs/screenshots/share-card.png)

- **The first 12 weeks:** one focus a week, on top of your daily list.
- **A page for each day:** write freely, then turn it into dots.
- **Journal:** anything that doesn't belong to a goal lands here.
- **Index:** every goal as a plain list, if you'd rather not use the map.
- **Share:** your year, your bingo card or your dots as a picture.

### On a phone

<p>
  <img src="docs/screenshots/phone-home.png" width="19%" alt="Phone: home with the mic">
  <img src="docs/screenshots/phone-map.png" width="19%" alt="Phone: the map">
  <img src="docs/screenshots/phone-dots.png" width="19%" alt="Phone: a dot broken into smaller dots">
  <img src="docs/screenshots/phone-bingo.png" width="19%" alt="Phone: goal bingo">
  <img src="docs/screenshots/phone-wheel.png" width="19%" alt="Phone: wheel of life">
</p>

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
docs/            the screenshots and clips in this README
```

## License

MIT. See [LICENSE](LICENSE).
