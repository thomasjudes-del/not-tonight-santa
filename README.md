# Not Tonight, Santa!

[Play the game](https://thomasjudes-del.github.io/not-tonight-santa/)

A free Christmas stealth arcade game. Deliver gifts without waking the children. If they wake up, escape their snowballs and use cover.

## v0.7: Responsive controls and readable stealth

1. Christmas Eve: distinct entry hall, bedroom, kitchen, sitting room and lounge. Deliver all three presents underneath the Christmas tree, then exit.
2. The creaky staircase: a split-level interior, raised landing and two sleepers.
3. Snowbound chalet: outdoor garden, ice and bells.
4. The cat's Christmas: larger interior, sleeping children and a noisy cat.
5. The snowy estate: outdoor estate, obstacles, sleeping and awake children.
6. Christmas manor: indoor/outdoor level, combined hazards and final escape.

Walking speed and visible floor materials determine footstep noise. Loose boards and individual stair treads produce creaks, rugs dampen sound, and decorated trees shake and rustle on contact. No advance text labels identify noisy spots. Gold gift markers identify delivery destinations and a green marker indicates the exit once all presents are placed. Awake children's visible vision cones match their field of view and turn red when Santa is visible. Movement is faster, with wider doorways, a smaller player collision radius and corner sliding. Gifts are delivered automatically when Santa approaches a visible delivery rug or tree skirt; the parcels appear with a short drop animation. The first house uses a single group delivery below the tree. Noise accumulates for nearby sleeping children; they wake gradually, investigate, and only start throwing snowballs when they spot Santa. A quiet completion earns a bonus. The campaign has a finish screen and score-sharing challenge link.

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

Automated tests checked all six geometry layouts, gift and exit accessibility, CPU rasterizer output, waking transitions, an undetected first-house completion using the normal movement simulation, and a final campaign completion. v0.5 simulation additionally verified all gift locations, six distinct staircase treads, contact-induced tree movement, a quiet first-house route without waking a child and the same route at ordinary speed waking the child. v0.6 also verified the six levels' gift interactions, rendered the first house before and after delivery with the CPU rasterizer, and completed the first house through simulated movement. v0.7 also checked gift accessibility in all six houses, movement-based completion of houses 1 and 2 without a blocked path or loss of life, actual keyboard movement, and visibility in front of and behind awake children, through open doors and behind walls. The new release still requires human playtesting and browser/device-specific visual and audio QA. The software rasterizer is a fallback, not a guarantee of equivalent performance on all devices.

Previous versions are preserved on archive-v0.3, archive-v0.4, archive-v0.5 and archive-v0.6.
