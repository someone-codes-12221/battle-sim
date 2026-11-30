# NOCTURNE — Collision Arena

A modular browser-based battle simulator built with HTML, CSS and vanilla JavaScript ES modules.

## Core rule: free motion, collision-only combat

Every fighter is an independent moving body. It receives a random initial position and heading, travels at its own constant base speed, and reflects from arena walls. Fighters do not inspect, track, pursue, orbit, steer toward, or choose opponents. No enemy position is used by the movement engine.

Damage is applied only when two hitboxes physically overlap and the collision engine resolves their impact. Passive abilities may run on timers, but they never alter a fighter's heading or select another fighter.

## Modules
- `index.html` — page structure and controls
- `css/styles.css` — gothic responsive interface
- `js/config.js` — 12 selectable fighter definitions and stats
- `js/arena.js` — canvas arena and impact rings
- `js/movement-engine.js` — independent constant-velocity motion and wall reflection
- `js/collision-engine.js` — circle overlap, separation and physical impulse
- `js/combat-engine.js` — collision damage, knockouts, match state and counters
- `js/abilities.js` — collision/passive abilities with no targeting
- `js/renderer.js` — distinct creature silhouettes, trails and health bars
- `js/particles.js` — lightweight effects particle system
- `js/ui.js` — selection, fighter health and match statistics
- `js/main.js` — setup, controls and animation loop

## Run
Serve the repository as a static site (ES modules do not work reliably from `file://`). GitHub Pages can host it directly.

Choose any fighters, set participant count, then use Fight, Pause/Resume, Reset, Frame Step and simulation speed. All 12 fighters can participate together.