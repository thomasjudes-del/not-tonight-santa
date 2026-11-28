# Not Tonight, Santa!

[Play](https://thomasjudes-del.github.io/not-tonight-santa/?v=08)

## v0.8: Christmas Eve at night

Six distinct 3D Christmas environments, with moonlight, warm local lighting from fireplaces, Christmas trees and lamps, and children's flashlight beams. The red flashlight beam means Santa has been spotted and the run ends immediately; a brief frozen red frame precedes the retry screen. There are no extra lives, dash, speed or cookie buttons.

### Controls

- Tap or click a destination on the floor. Santa walks there, navigating around furniture. Drag to change the destination; tap Santa to stop.
- On a computer, arrow keys, WASD or ZQSD also work.
- Gold markers identify gift destinations; the green marker appears at the exit when all gifts are delivered.
- P or Escape pauses the game.

### Sound

The existing synthesized arrangements of Silent Night and Jingle Bells speed up progressively as time runs down and children wake or investigate a noise. Added synthesized cartoon footsteps, a cat meow, and wake-up/caught cues. No external audio or rendering assets.

### Campaign

1. Christmas Eve: a cottage with a bedroom, kitchen, hallway, and tree.
2. The creaky staircase: raised landing and sleeping children.
3. Snowbound chalet: outdoor garden with ice and bells.
4. The cat's Christmas: indoor rooms and a noisy cat.
5. The snowy estate: outdoor obstacles and children.
6. Christmas manor: combined indoor/outdoor environment.

### QA

Automated tests ran the actual game logic using the software rasterizer and a simulated DOM and touch events, including:
- Rendering all six scenes and inspecting the nocturnal first house.
- First house completed by tapping the gift and exit markers with the child enabled.
- All six houses completed via tap destinations with children/cat disabled to isolate and test navigation; all gifts deposited, no blocked routes.
- Drag retargeting and staircase elevation.
- Immediate transition to caught state on visibility, then retry screen; walls block vision.
- Increased music tension near timeout and as children wake, and audio scheduling for steps and meow.

These tests do not substitute for human playtesting on a real mobile browser or listening to the audio. WebGL and GitHub Pages deployment are not visually verified here.

Previous version is preserved on archive-v0.7. GitHub Pages serves index.html and campaign.js directly.
