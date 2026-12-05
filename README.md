# Xi Jinping Simulator

A browser-based, turn-based political strategy game with dry satirical humor. You play Xi Jinping from November 2012, when he becomes General Secretary, and try to survive until 2035.

It mixes *Reigns*-style decision cards with a *Democracy*-style dashboard and a game of elite politics, in a red-and-gold propaganda-poster style. Every card is a red-header Party document tabled at a real kind of meeting.

> A satirical game. Historical events are simplified, and some events are clearly labelled fictional what-ifs. Real figures appear only as illustrated advisors in their public roles, and only officially announced outcomes are shown for them. There are no invented personal scandals. Factional labels follow how analysts and journalists describe informal networks.

**Play it:** https://jpstevens68w.github.io/xi-simulator/

## How the game works

- **Prologue.** The road to 2012 in five poster panels (Liangjiahe, the provinces, Shanghai, the fall of Bo Xilai, the 18th Congress), then four consultation cards before you take office.
- **Turns.** Each turn is one quarter. You chair the quarter's meetings (Politburo, Standing Committee, plenums, the Two Sessions, the Central Economic Work Conference, the Military Commission) and every agenda item is a card. Some cards carry a real quotation from Xi, with its year and occasion.
- **Meters (0–100).** Public mood, economy, military, international standing and personal power. A meter at 0 ends the game with a matching loss.
- **Blocs.** Seven networks sit at the table: your own, the Youth League, the Jiang network, the princelings, the security and oil network, the old PLA brass and the Party elders. Each has strength, an attitude toward you and a file of compromising material ("dirt"). When an option is opposed you can **build consensus** with political capital or **force it through** and make enemies.
- **Rudd's three axes.** Your line moves along politics (reform to Leninist), economics (market to Marxist) and foreign policy (accommodating to nationalist), after Kevin Rudd's reading of Xi. Each bloc wants something different, and the axes push the meters every quarter. A marker shows where Rudd places Xi.
- **The gun and the knife.** Eight organs of power (Military Commission, Armed Police, Political-Legal Commission, State Security, Central Guard Bureau, Beijing Garrison, Discipline Commission, Propaganda). Install loyalists to lower coup risk.
- **Red phone, investigations, coups.** Use the red phone for private deals or warnings (a warning only works if you hold something on them). Open discipline investigations once you control the commission; the odds depend on the dirt. Hostile blocs and purge backlash raise **coup risk**; at 100 you are removed. As your power grows, your reports about the blocs grow vaguer and more flattering. Every summer the elders judge you at Beidaihe.
- **Dossiers.** With the discipline commission, inspectors build a file on every rival bloc each quarter, faster on the bloc you focus on. Strike on a thin file, or twice within a year, and the other factions close ranks against you. Click the 📁 beside a faction to read its file: an overview, key figures, cases from the public record (revealed as the game reaches the year they became public) and fictional inspectors' notes. Sections open as evidence builds or as you open investigations.
- **Succession.** Name an heir from a shortlist of real candidates, each tied to a faction and shown with an illustrated portrait and a public-record bio, to lower coup risk; candidates leave the list as their careers end. The heir builds a following that drains your power and can challenge you. Leave the question open and Party anxiety grows, faster after 2022 and 2027. You can remove an heir, at a cost.
- **Speeches.** At key meetings (2012, the 2013 and 2015 plenums, the 19th Congress, and each Five-Year Plan) you pick the formulation your speech turns on, from real Xi formulations shown with year and occasion (`src/content/speeches.ts`). Each wording moves blocs and the axes differently.
- **Taiwan and the United States.** Tension and deterrence, set by your standing line (patience, deterrence or escalation) and by flashpoints: the 2015 Singapore meeting, Tsai Ing-wen's 2016 inauguration, the December 2016 phone call, and in the plan years the 2018 tariffs, the 2022 Pelosi visit, Lai Ching-te in 2024 and fictional flashpoints after 2026. High tension costs trade and standing; in a crisis, deterrence decides who blinks.
- **The Taiwan & US panel** (台). Its own sidebar icon, and a section of the plan screen. Two actions a quarter (four per Five-Year Plan) from seven groups: gray-zone pressure, carrots for Taiwan, a Washington back channel, trade war levers, PLA readiness, united front work and sanctions-proofing. Carrots and influence work tip Taiwan's elections from 2020 on (a friendly result calls off the next flashpoint); the back channel makes crises rarer and softer; stockpiles and CIPS cushion lost crises, trade-war and sanctions shocks; united front work can be exposed. Tunables in `src/content/taiwan.ts`, logic in `src/engine/taiwan.ts`.
- **Information control.** A censorship level steadies public mood by keeping bad news out of view, but hidden problems grow and can burst all at once. It moves 20 points a quarter, or 40 per Five-Year Plan.
- **The historians' verdict.** The end screen judges your rule twice, as a *People's Daily* editorial and as a Western historian, from what actually happened in your game.
- **The world.** Five regions track China's standing abroad, moved by the Belt and Road, the AIIB and other choices.
- **Dynamics.** Every quarter, each meter drifts toward a resting point, is pushed by your line, and gets a little seeded noise. Some decisions leave a *legacy* (a flag) that permanently moves a resting point.
- **2018–2035.** After the 19th Congress you govern by Five-Year Plans: drag each axis within its allowed band, execute the plan, and see what shocks hit. Losses and coups are still possible.
- **Winning.** Survive to the end of 2035. Your **Chinese Dream score** decides your ending:
  - prosperity: average of all meters over the whole game (weight 0.5)
  - balance: average of the lowest meter each quarter (weight 0.3)
  - milestones: points for key flags, capped at +20
  - the weighted sum is stretched to 0–100 as `(raw - 30) x 2`
  - 74 or more: *The Great Rejuvenation*. 45 or more: *A Moderately Prosperous Ending*. Below 45: *The Middle-Income Trap*.
- **Music.** Five custom tracks supplied for the game (*Rise of the Eastern Dawn*, *Dawn of the People's Rise*, *Red and Expert United*, *Inevitable Dawn of Victory* and *From Fields to Glory*), played in order on a loop across every screen, in `public/music`. If the tracks can't load, the game falls back to original, simplified arrangements of two public-domain melodies, *The East Is Red* (a Shaanxi folk tune) on the title screen and *The Internationale* (De Geyter, 1888) during the Five-Year Plans, plus a guzheng-like ambient loop in meetings. All synthesized with Web Audio; no audio files. The national anthem is deliberately not used.
- **Also:** seeded runs, autosave plus a manual save slot (localStorage), a stats screen with meter and coup-risk history, 12 achievements that persist across games, and a layout that works on phones.

### Sources for the politics

Bloc membership and the prologue follow widely reported accounts: Cheng Li's work on Chinese elite politics (Brookings), Kevin Rudd's *On Xi Jinping* (2024), Richard McGregor's *Xi Jinping: The Backlash*, Bloomberg's 2012 report on the Xi family's wealth (which traced no assets to Xi, his wife or his daughter, and alleged no wrongdoing), and Desmond Shum's *Red Roulette* (used only for how the system works; its fixer is a fictional character). Quotations in `src/content/sayings.ts` are from official sources such as *The Governance of China* and Xinhua.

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
  content/           Game data: events (v1 events.ts + overlay.ts, v2 events2.ts), politics, sayings, shocks, plans, endings, characters
  i18n/              All player-facing strings. en/index.ts (UI), en/events.ts and en/events2.ts (event text)
  ui/                React components (documents, meeting table, power panel, axes, communiqué, chart, screens)
  audio/             Web Audio music and sound effects (no audio files)
tests/               Vitest unit tests, simulated strategies and the balance report
```

Every engine function takes a state and returns a new one, so the UI is a thin layer: it calls `chooseOption(state, eventId, choiceId)`, `resolveVote(state, 'consensus' | 'force')`, `phoneCall`, `appoint`, `purge`, `endTurn(state)` and so on, and renders the result.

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
  meeting: 'politburo',          // optional: which meeting tables it (see MeetingKind)
  saying: 'new_normal',          // optional: a key in src/content/sayings.ts
  choices: [
    {
      id: 'restrict',
      effects: { economy: 3, international: -6 },
      axes: { foreign: 8 },                  // optional: moves your line
      blocs: { pla: 5, tuanpai: -4 },         // optional: attitude changes ('others' = every bloc but yours)
      regions: { africa: -3 },                // optional
      setFlags: ['rare_earth_curbs'],
    },
    { id: 'export', effects: { economy: 5, military: -2 } },
    {
      id: 'gamble',
      effects: {},
      // optional: a seeded coin flip
      gamble: { chance: 0.5, success: { effects: { international: 4 } }, failure: { effects: { economy: -4 } } },
    },
  ],
},
```

Meter keys are `mood`, `economy`, `military`, `international` and `power`. Typical effects are ±2 to ±12. Every choice should cost something. Bloc stances are computed from the explicit `blocs` effects plus whether the `axes` shift moves the line toward what each bloc prefers (`BLOC_DEFS` in `src/content/politics.ts`).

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

Raise `CONTENT_END_TURN` in `src/engine/calendar.ts` and add events with later windows. The Five-Year Plan phase starts automatically after the last content turn. Adjust `PLANS` in `src/content/policies.ts` to match. Tuning numbers for blocs, capital and coup risk live in `src/content/politics.ts`.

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
