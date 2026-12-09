<div align="center">
  <img src="./mark.svg" width="70" alt="Northstar compass mark" />
  <h1>Northstar</h1>
  <p><strong>Make room for what matters.</strong><br />A calm, local-first workspace for the semester ahead.</p>
  <p>
    <a href="https://northstar-study.vercel.app"><img src="https://img.shields.io/badge/OPEN_THE_LIVE_APP-Northstar-0071E3?style=for-the-badge&amp;logo=vercel&amp;logoColor=white" alt="Open Northstar" /></a>
    <img src="https://img.shields.io/badge/Installable-PWA-18213A?style=for-the-badge" alt="Installable progressive web app" />
    <img src="https://img.shields.io/badge/License-MIT-2C9B72?style=for-the-badge" alt="MIT license" />
  </p>
  <p><sub>Plan with intention · Learn in small steps · Focus without noise</sub></p>
</div>

<p align="center"><img src="./preview.svg" alt="Northstar dashboard showing a study plan, exam countdown, and weekly rhythm" width="100%" /></p>

## A little more direction for every study day

Northstar brings courses, assignments, notes, flashcards, and focus sessions into one thoughtful study space. It helps you see the next useful step, make a plan that fits your time, and keep your progress in view.

| 🧭 Plan | 📚 Learn | ⏱️ Focus | ✨ Reflect |
| --- | --- | --- | --- |
| Daily overview, weekly planner, workload snapshot, exam countdown, and a time-budgeted day plan. | Course topics, milestones, searchable notes, flashcards, and a persistent review queue. | 15/25/45/60-minute sessions, an animated timer ring, personal daily focus goals, task linking, and fullscreen mode. | Weekly study insights, session history, and learning streaks. |

The day planner ranks unfinished work by urgency and importance, then builds a sequence that fits the time you have. Saving the plan updates your daily overview and focus queue; it never changes a task’s due date.

<p align="center"><img src="./plan-builder.svg" alt="Northstar day planner fitting selected study tasks into a 120 minute focus budget" width="100%" /></p>

## Try it now

<p align="center"><a href="https://northstar-study.vercel.app"><strong>Open the live study workspace ↗</strong></a></p>

## Run Northstar locally

Northstar is a static site with no package install or build step:

```bash
git clone https://github.com/Srikousick1224/northstar-study.git
cd northstar-study
python -m http.server 4173
```

Open the address printed by the server. The live app is ready at [northstar-study.vercel.app](https://northstar-study.vercel.app).

## Built to feel calm

The interface uses the platform’s system font, clear blue actions, generous spacing, and restrained motion. Screen transitions and the focus timer add a little feedback; reduced-motion preferences are respected. Install Northstar as a PWA to keep its lightweight app shell available offline.

## Your data stays in your hands

Courses, notes, cards, tasks, and preferences are saved in this browser’s local storage. Northstar needs no account or server database. Use **Settings → Export workspace** to keep a backup or move your data to another browser.

## What’s next

- Calendar import and export
- Safer saved-data migrations and restore tools
- Optional cross-device sync

## License

MIT — see [LICENSE](./LICENSE).
