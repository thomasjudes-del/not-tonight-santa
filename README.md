# Not Tonight, Santa!

A free, single-file Christmas arcade game. Sneak in, deliver the presents, dodge the kids and escape before time runs out.

## Play online

Expected GitHub Pages URL (once enabled): https://thomasjudes-del.github.io/not-tonight-santa/

## Play locally

Open `index.html` in a desktop browser. There are no dependencies, build steps, third-party assets or network requests. To play on mobile and share playable challenge links, publish the file to a static HTTPS host.

- Move: arrow keys, WASD, ZQSD, click-and-hold with the mouse or drag on touch screens.
- Dash: Space or the Dash button. Cooldown: 2.65 seconds.
- Pause: P or Escape.
- Run over the glowing gift markers, then return to the green front door.
- Avoid the kids' line of sight, snowballs, ice and noisy bells.
- Complete progressively harder houses and beat your high score.

## Deploy with GitHub Pages

The game is already committed to `main`. In [Settings > Pages](https://github.com/thomasjudes-del/not-tonight-santa/settings/pages), choose **Deploy from a branch**, `main`, `/ (root)`, then Save. Open the published URL once deployment succeeds.

The Challenge a Friend button includes the seed and score in the URL when the game is served over HTTP(S). A recipient opens the same starting challenge, with the score to beat. No account, server, global leaderboard or player database is needed. Local records are stored in the browser where local storage is available.

## Prototype scope (v0.1)

- Responsive 2D Canvas rendering and original vector artwork.
- Four handcrafted layouts, mirrored variations, changing starting conditions, progressive gift/enemy/trap counts and shorter timers.
- Obstacle collision, enemy pathfinding, line of sight, pursuit, snowballs, dash, ice, bell triggers, sound effects, pause and retry.
- Daily seed, shareable score challenges and browser-local high scores.
- English UI. No online multiplayer, anti-cheat, analytics or global leaderboard.

## QA

Validated in Chromium using Playwright: desktop and mobile viewport rendering, start, movement, dash, pause, resume, end and retry; no JavaScript exceptions observed. Checked navigability of targets in the first 40 generated houses for the test seed. Automated movement through the normal simulation cleared the first three houses and lost the final life in house four. This is functional QA, not a human playtest or a guarantee of replay appeal. Test actual mobile Safari and Chrome before public launch.

Deployment is complete only once GitHub Pages reports a successful publication.
