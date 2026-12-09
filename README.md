<div align="center">
  <img src="./mark.svg" width="72" alt="Northstar compass mark" />
  <h1>Northstar</h1>
  <p><strong>Learn with direction.</strong><br />A calm, complete workspace for the semester ahead.</p>
  <p>
    <a href="https://northstar-study.vercel.app"><img src="https://img.shields.io/badge/OPEN_NORTHSTAR-Live-1769ff?style=for-the-badge&amp;logo=vercel&amp;logoColor=white" alt="Open Northstar live on Vercel" /></a>
    <img src="https://img.shields.io/badge/Offline-ready-222222?style=for-the-badge&amp;logo=pwa&amp;logoColor=white" alt="Offline ready PWA" />
    <img src="https://img.shields.io/badge/License-MIT-35a66f?style=for-the-badge" alt="MIT license" />
  </p>
</div>

<p align="center"><img src="./preview.svg" alt="Northstar dashboard with a daily study plan, exam countdown, and weekly focus chart" width="100%" /></p>

Northstar brings courses, deadlines, notes, exam prep, focus time, and reflection into one browser-based learning workspace. Its quiet interface is designed to make the next useful step easy to see.

## Your semester, in one place

- **Plan:** a daily overview, week-at-a-glance planner, workload snapshot, and exam countdown.
- **Build a realistic day:** set your available focus time, review urgent suggestions, and save a task sequence without changing due dates.
- **Learn:** organize courses and milestones, capture searchable notes, and review flashcards with a persistent queue.
- **Focus:** run 25- or 50-minute sessions, link a task, and switch into a distraction-light fullscreen view.
- **Reflect:** track completed work, weekly focus, learning streaks, and workload balance.
- **Keep it yours:** data stays in this browser. Export or import a workspace backup whenever you need it.

## Make a plan that fits

Choose the time you actually have. Northstar ranks open work by urgency and importance, suggests a manageable sequence, and carries it into the daily overview and focus queue. Adjust the plan whenever your day changes.

<p align="center"><img src="./plan-builder.svg" alt="Northstar day planner selecting urgent course tasks within a 120 minute focus budget" width="100%" /></p>

## Start in seconds

Northstar is a static site with no package install or build step. Clone the repo, then serve the folder locally:

```bash
git clone https://github.com/Srikousick1224/northstar-study.git
cd northstar-study
python -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173). To deploy, import the repository into Vercel or deploy the folder directly.

## Made to feel at home

The interface uses each platform’s native system font, generous spacing, and clear blue pill actions. The installable PWA keeps its lightweight app shell available offline.

## Data and privacy

Courses, notes, cards, assignments, and preferences are saved to this browser’s local storage. Northstar does not require an account or server database. Use **Settings → Export workspace** to keep a backup or move to another browser.

## License

MIT — see [`LICENSE`](./LICENSE).


