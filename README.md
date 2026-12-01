# Xi Jinping Simulator

A browser-based, turn-based political strategy game with dry satirical humor. You play Xi Jinping from November 2012, when he becomes General Secretary, and try to survive until 2035.

It mixes *Reigns*-style decision cards with a *Democracy*-style policy dashboard, in a red-and-gold propaganda-poster style.

> A satirical game. Historical events are simplified, and some events are clearly labelled fictional what-ifs. Real figures appear only as illustrated advisors in their public roles. There are no invented personal scandals.

**Play it:** https://jpstevens68w.github.io/xi-simulator/

## How the game works

- **Turns.** Each turn is one quarter. You are dealt 2–4 event cards, each with 2–3 choices. You can also change up to two standing policies per quarter. Then the quarter resolves and a news ticker summarizes what happened.
- **Meters (0–100).** Party loyalty, public mood, economy, military, international standing and personal power. If any meter reaches 0, the game ends with a matching loss: a palace coup, mass unrest, economic collapse, a military revolt, isolation or being sidelined.
- **Dynamics.** Every quarter, each meter drifts toward a resting point, is pushed by your standing policies, and gets a little seeded noise. Some decisions leave a *legacy* (a flag) that permanently moves a meter's resting point, so choices in 2013 still matter in 2035. The policy panel shows a long-run forecast.
- **v1 content.** 58 hand-written events cover Q4 2012 to Q4 2017 (the 19th Party Congress), including chains such as the anti-corruption campaign, the Belt and Road, the South China Sea, and the 2015 stock bubble and crash.
- **2018–2035.** After 2017 you govern by Five-Year Plans: set policies, execute the plan, and see what shocks hit along the way. Losses are still possible.
- **Winning.** Survive to the end of 2035. Your **Chinese Dream score** decides your ending:
  - prosperity: average of all meters over the whole game (weight 0.5)
  - balance: average of the lowest meter each quarter (weight 0.3)
  - milestones: points for key flags (Belt and Road, PLA reform and so on), capped at +20
  - the weighted sum is stretched to 0–100 as `(raw - 30) x 2`
  - 60 or more: *The Great Rejuvenation*. 40 or more: *A Moderately Prosperous Ending*. Below 40: *The Middle-Income Trap*.
- **Also:** seeded runs (type a seed on the title screen to replay the same game), autosave plus a manual save slot (localStorage), a stats screen with meter graphs, 10 achievements that persist across games, procedural ambient music and UI sounds with a mute toggle, and a layout that works on phones.

## Setup

Requires Node 20 or newer.

```bash
npm install
npm run dev        # local dev server at http://localhost:5173
npm test           # unit tests for the game logic
npm run build      # type-check and build into dist/
npm run preview    # serve the production build
npm run balance    # play thousands of simulated games and print ending distributions (slow, macOS/Linux)
```

## Deployment

Every push to `main` runs the tests, builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`. In the repo, **Settings → Pages → Source** must be set to **GitHub Actions** (one time).

The build uses a relative base path (`base: './'` in `vite.config.ts`), so `dist/` also works on any other static host (Netlify, Cloudflare Pages, S3 and so on) without changes.

## Project layout

```
src/
  engine/            Pure game logic. No React, no DOM.
    types.ts         All data types (events, choices, state, endings…)
    game.ts          State transitions: newGame, dealHand, chooseOption, setPolicy, endTurn, runPlan
    rng.ts           Seeded RNG (mulberry32); its state lives inside GameState
    calendar.ts      Turn <-> quarter mapping. Turn 0 = Q4 2012, turn 92 = Q4 2035
    scoring.ts       Chinese Dream score and win-ending selection
    achievements.ts  Achievement checks
    save.ts          Save/load with a pluggable key-value store
    content.ts       ContentPack: bundles all game data, plus the EventSource hook
  content/           Game data: events, policies, shocks, plans, endings, legacies, characters
  i18n/              All player-facing strings. en/index.ts (UI) and en/events.ts (event text)
  ui/                React components (cards, meters, policies, report, chart, screens)
  audio/             Web Audio music and sound effects (no audio files)
tests/               Vitest unit tests, simulated strategies and the balance report
```

Every engine function takes a state and returns a new one, so the UI is a thin layer: it calls `chooseOption(state, eventId, choiceId)`, `endTurn(state)` and so on, and renders the result.

## Adding events

An event has two parts with the same `id`: mechanics in `src/content/events.ts` and text in `src/i18n/en/events.ts`.

**1. Mechanics** (`src/content/events.ts`):

```ts
{
  id: 'rare_earths',
  character: 'dr_qian',          // a key in src/content/characters.ts
  from: 12, to: 14,              // turn window: 0 = Q4 2012, 1 = Q1 2013 … 20 = Q4 2017
  priority: 'must',              // optional: guaranteed to appear in its window
  requires: ['mic2025'],         // optional: only if all these flags are set
  excludes: ['trade_prep'],      // optional: never if any of these are set
  weight: 2,                     // optional: draw weight for non-must events (default 1)
  repeatable: { cooldown: 6 },   // optional: may recur after 6 turns
  choices: [
    { id: 'restrict', effects: { economy: 3, international: -6 }, setFlags: ['rare_earth_curbs'] },
    { id: 'export', effects: { economy: 5, military: -2 } },
    {
      id: 'gamble',
      effects: {},
      // optional: a seeded coin flip
      gamble: { chance: 0.5, success: { international: 4 }, failure: { economy: -4 } },
    },
  ],
},
```

Meter keys are `loyalty`, `mood`, `economy`, `military`, `international` and `power`. Typical effects are ±2 to ±12. Every choice should cost something.

**2. Text** (`src/i18n/en/events.ts`):

```ts
rare_earths: {
  title: 'The Rare Earth Card',
  text: 'Dr. Qian notes that the world gets most of its rare earths from us…',
  choices: {
    restrict: { label: 'Restrict exports', result: 'Prices triple. Foreign ministries call.' },
    export: { label: 'Keep exporting', result: 'Business as usual, at a discount.' },
    gamble: { label: 'Hint at restrictions', result: 'The hint works.', failResult: 'Nobody takes the hint.' },
  },
},
```

**3. Optional extras:**

- To make a flag matter for the rest of the game, add it to `LEGACY` in `src/content/endings.ts`. That shifts a meter's resting point.
- To make it count toward the score, add it to `MILESTONES` in the same file.
- To add a new character, add their portrait traits to `src/content/characters.ts` and their name and role to `characters` in `src/i18n/en/index.ts`.

**4. Run `npm test`.** The content-integrity tests check that every event has text for every choice, a known character, a valid window, and that every required flag is set somewhere. Run `npm run balance` to see how a change moves the ending distribution.

### Adding events after 2017

Raise `CONTENT_END_TURN` in `src/engine/calendar.ts` and add events with later windows. The Five-Year Plan phase starts automatically after the last content turn. Adjust `PLANS` in `src/content/policies.ts` to match.

### Generated events (future)

`EventDef` has `source: 'generated'` and `inlineText`, so an event can carry its own text instead of using the locale file. `src/engine/content.ts` defines an `EventSource` interface (`fetchEvents({ turn, flags })`) and `withEvents(pack, extra)` to merge new events into a content pack. All engine functions accept a content pack, so AI-generated events can be added without changing the engine.

## Adding endings

Endings are defined in `src/content/endings.ts`, with text under `endings` in the locale file.

- **Loss endings** have `kind: 'loss'` and the `meter` that triggers them.
- **Win endings** have `kind: 'win'` and a `minScore`. They are checked from the highest `minScore` down. A win ending with `requiresFlags` is a special ending: it is chosen first when its flags are set and the score is high enough. For example, `{ id: 'eternal_helmsman', kind: 'win', minScore: 50, requiresFlags: ['term_limits_gone', 'xi_thought'] }`.

The system supports any number of endings. v1 ships with 3 win endings and 6 loss endings.

## Adding a language

All strings are in `src/i18n/en/`. To add Simplified Chinese, copy the folder to `src/i18n/zh/`, translate the values (keep the keys), and register it in `LOCALES` in `src/i18n/index.ts`. Missing keys fall back to English.

## Tech

React 19, TypeScript and Vite. No game engine. Vitest for tests. Fonts are Oswald and Source Serif 4 from Google Fonts, and portraits are drawn in SVG.
