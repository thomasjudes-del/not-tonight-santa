# Not Tonight, Santa!

[Play the game](https://thomasjudes-del.github.io/not-tonight-santa/)

A free Christmas stealth arcade game. Deliver gifts without waking the children. If they wake up, escape their snowballs and use cover.

## v0.4: Six-house campaign

1. The silent cottage: sleeping child, creaky floorboards and a Christmas tree.
2. The creaky staircase: a split-level interior, raised landing and two sleepers.
3. Snowbound chalet: outdoor garden, ice and bells.
4. The cat's Christmas: larger interior, sleeping children and a noisy cat.
5. The snowy estate: outdoor estate, obstacles, sleeping and awake children.
6. Christmas manor: indoor/outdoor level, combined hazards and final escape.

Noise accumulates for nearby sleeping children; they wake gradually, investigate, and only start throwing snowballs when they spot Santa. A quiet completion earns a bonus. The campaign has a finish screen and score-sharing challenge link.

## Controls

- Move: arrow keys, WASD, ZQSD or touch joystick.
- Sneak: hold Shift or toggle the Sneak button.
- Dash: Space or the Dash button.
- Cookie: E or Cookie button, available in levels with a cat.
- Pause: P or Escape.

## Sound and rendering

New synthesized arrangements of the public-domain traditional melodies Silent Night and Jingle Bells. Tempo and accompaniment respond to suspicion and pursuit. Original 3D models, WebGL rendering and a software fallback. No external dependencies.

## Hosting

The repository is served by GitHub Pages. Both index.html and campaign.js must remain at the root. No build step.

## QA

Automated tests checked all six geometry layouts, gift and exit accessibility, CPU rasterizer output, waking transitions, an undetected first-house completion using the normal movement simulation, and a final campaign completion. The new release still requires human playtesting and browser/device-specific visual and audio QA. The software rasterizer is a fallback, not a guarantee of equivalent performance on all devices.

Previous v0.3 is preserved on the archive-v0.3 branch.
