# Sarthak Viche, tech portfolio

React 19 and Vite, prerendered to static HTML. Set in Geist with Instrument Serif italic accents.

- `src/content/site.js`: all copy. Projects, the recruiter view (`roles`) and smaller builds (`more`).
- `src/Visual.jsx`: the interactive "Try the logic" panels and project media.
- `src/Player.jsx`: the full-screen film player. A project gets it by setting `film` (with sound) and `strip` (12 frames) in `media`.
- `src/App.jsx`, `src/index.css`: pages and styles.
- `scripts/prerender.mjs`: writes every route as HTML.
- `scripts/agent-files.mjs`: builds `llms.txt`, the Markdown project pages and `profile.json`, for the build and the dev server.

Share a role-specific view with `/?role=ai`, `backend`, `fullstack` or `fintech`.

To add a project, add an entry to `projects` (with a `proof` line for every role), list its slug in each role's `order`, and add a panel to `demos` in `src/Visual.jsx`.

```bash
npm install
npm run dev
npm run build
```
