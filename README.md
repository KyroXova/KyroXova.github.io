# KyroXova - Developer workbench

Personal, responsive portfolio for KyroXova. The site includes an interactive skill explorer, filterable project case studies and links to public work, plus the approved personal avatar.

Open `index.html` with the included `style.css`, `app.js`, and `avatar.png` in the same directory. No external scripts, fonts, tracking, or build process.

Hosted via GitHub Pages from the repository root.

Public project cards display a compact 26-week calendar of KyroXova's authored
commits on the default branch of each explicitly allowlisted public repository.
The daily GitHub Actions job refreshes aggregates on `project-activity-data`;
the portfolio uses that public JSON snapshot with a bundled offline fallback.
Private projects, missing data and inactive cards do not receive calendars.
