# Nocturne Wars

A modular, browser-based territory battle simulation built with vanilla HTML, CSS and JavaScript ES modules.

## Project structure

- `index.html` — page structure and module entry point
- `css/styles.css` — visual theme and responsive layout
- `js/config.js` — character definitions and starting roster
- `js/arena.js` — grid, territory ownership and arena rendering
- `js/character-engine.js` — movement, character behaviours and collisions
- `js/renderer.js` — creature drawing and visual effects
- `js/ui.js` — roster, stats, territory leaderboard and battle feed
- `js/main.js` — game setup and animation loop

Run locally with a static server (ES modules do not work reliably from `file://`). GitHub Pages can host the project directly.