<div align="center">
  <img src="./mark.svg" width="68" alt="Northstar star mark" />
  <h1>Northstar</h1>
  <p><strong>Learn with direction.</strong><br />A considered study system for everything you’re working toward.</p>
  <p><a href="https://northstar-study.vercel.app">Open the live site</a> · <a href="#features">Features</a> · <a href="#run-locally">Run locally</a></p>
</div>

<p align="center"><img src="./preview.svg" alt="Northstar study dashboard preview showing the study plan, exam countdown, and weekly focus chart" width="100%" /></p>

Northstar is a complete, browser-based learning workspace. It brings the loose pieces of a semester—courses, deadlines, reading notes, exam prep, focus time, and reflection—into one calm place.

## Features

- **Daily overview** — a clear next step, workload snapshot, exam countdown, weekly rhythm, and today's study plan.
- **Day plan builder** — choose a focus-time budget, review urgent suggestions, and save a task sequence without changing any due dates.
- **Course library** — course progress, milestones, exam dates, study materials, and completion tracking.
- **Planner** — assignment and study-session timeline, due dates, estimates, and priority at a glance.
- **Searchable notes** — capture lecture takeaways, tag them by class, and find them later.
- **Flashcard decks** — review, flip, mark cards known or due again, and keep a persistent study queue.
- **Focus room** — 25- and 50-minute deep-work blocks with task linking and a quiet fullscreen mode.
- **Insights** — weekly focus chart, completed work, learning streak, and a gentle workload check-in.
- **Portable and private** — works as a static site, stores your workspace in this browser, and supports JSON export/import.
- **Installable** — a small offline shell keeps the main workspace available as a PWA.

### Shape a study day

Pick the time you actually have. Northstar ranks the open work, suggests a realistic set of tasks, and carries that sequence into your daily overview and focus queue. You can adjust the plan at any time.

<p align="center"><img src="./plan-builder.svg" alt="The Northstar plan builder suggesting a selected sequence of course tasks within a 120 minute budget" width="100%" /></p>

The interface uses each platform’s native system font, generous spacing, and clear blue pill actions to keep the workspace calm and legible across devices.

## Run locally

No build tools or packages are required. Serve this folder with any static server, for example:

```bash
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Data and privacy

Northstar saves courses, notes, cards, assignments, and focus preferences to this browser's local storage. No account or server database is required. Use **Settings → Export workspace** to keep a backup or move it to another browser.

## Deploy

The project is a plain static site and deploys directly to Vercel with no build command. Import the repository or deploy the folder from the Vercel dashboard.

## License

MIT. See [`LICENSE`](./LICENSE).

