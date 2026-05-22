# Repository Guidelines

## Project Structure & Module Organization

This is a static personal webpage that runs React through browser-loaded UMD scripts and Babel. There is no build system or package manifest.

- `index.html` is the main orbit homepage entry point.
- `reading.html` is the standalone article-reading entry point.
- `pages/main.jsx` wires the homepage scene, orbit, drawer, guide, and tweak controls.
- `pages/reading.jsx` renders article pages using data from `data/articles.js`.
- `components/orbit.jsx`, `components/atmosphere.jsx`, `components/moth.jsx`, `components/panel.jsx`, and `components/tweaks-panel.jsx` hold visual and interaction components.
- `scripts/nav.js` contains shared navigation behavior.
- `data/articles.js` stores article content and metadata.

Keep new source files in the matching folder unless the project is intentionally reorganized.

## Build, Test, and Development Commands

There is no install or build step. Serve the directory locally so relative scripts and browser behavior match production:

```sh
python3 -m http.server 5500
```

Visit `http://localhost:5500/` for the homepage or `http://localhost:5500/reading.html?id=yushan-2025-11` for a reading page.

Use browser DevTools to check console errors, responsive layout, animation performance, and CDN loading.

## Coding Style & Naming Conventions

Use plain JavaScript and JSX without module imports; components and helpers are exposed globally by script order. Name React components in `PascalCase`, locals in `camelCase`, and true constants in `UPPER_SNAKE_CASE`.

Match the compact style: two-space indentation in HTML/CSS blocks, single quotes in JSX/JS where existing files use them, and concise comments only for non-obvious behavior. Preserve Traditional Chinese content and bilingual labels.

## Testing Guidelines

No automated test framework is configured. For changes, manually verify:

- `index.html` loads without console errors.
- `reading.html` renders each affected article ID.
- Navigation via `window.__navigate` still works.
- Desktop and mobile viewport layouts do not overlap or clip text.

If adding tests later, document the command here and prefer small tests around article lookup, navigation helpers, and component state transitions.

## Commit & Pull Request Guidelines

This directory does not contain Git history, so no local commit convention can be inferred. Use short, imperative messages such as `Add reading page article metadata` or `Fix orbit hover state`.

Pull requests should include a concise summary, pages changed, manual verification steps, and screenshots or recordings for visual changes. Link related issues when available.

## Security & Configuration Tips

External scripts use CDN URLs with integrity attributes. When updating CDN versions, update the matching `integrity` value and test both entry points. Do not commit secrets or private notes in `data/articles.js`; it is public client-side data.
