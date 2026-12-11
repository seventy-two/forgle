# forgle

A daily sword-forging game. Every day (from 5am UK time) brings a new commission (a blade,
its steel, its size and shape) to forge, grind, harden and temper, much as
on Forged in Fire, with some of the busy heat management of RuneScape's
Giants' Foundry. Then the blade is tested: paper, a hardwood post, rope, and
a bend. No meat.

All five stages are built. The one-go-a-day lock and stats are still to come.

A day's first real go is logged in [dailies](https://0x48.io/dailies/)
as soon as it's finished, for whoever is logged in there (same site, so its
login comes along); later goes that day aren't (remembered in the browser,
and dailies won't replace a score anyway). `#12` or `#2026-10-21` plays an
earlier day, up to yesterday, which dailies files on its own day; it isn't
counted by the server's beacon.

The commission card can also skip to a stage for practice, with a perfect
blade up to it: forged exactly to the commission, and ground to the line
with an even 1 mm edge.

## The forge

- The billet starts as a plain bar, a quarter wider than the blade's widest
  section and shorter than the blade. The blade is forged in 8 sections:
  pick one (tap it or its box, ← → or 1–8) and strike (Space) as the marker
  crosses the anvil's centre. A centred blow takes up to 6% of the
  section's width; an off-centre one less; a glancing one stresses it. Each
  blow also moves the sections either side by a fifth as much.
- Steel moves, it doesn't vanish: each section keeps its area, so a narrower
  section is a longer one, and a bar forged to the right widths is the right
  length. Over-thin sections can't be widened again.
- The blade has one temperature, shown only by its glow. It cools on the
  anvil (time constant 20s) and heats in the fire (3.2s) towards 1340°C,
  hotter than any steel can stand. Each steel has a range: hot steel moves
  most; near the bottom of the range it moves little, which is how fine
  corrections are made; below it, blows hardly move it and build stress
  (cracks, revealed at the quench). Above the steel's burning point it
  throws sparks and loses metal to scale.
- 90 seconds. The score is three quarters profile (each 1% off on average
  costs 10 points) and a quarter length (each 1% off costs 20).

## The grind

- The forged blade goes to a belt grinder that stays put on the right of
  the scene; the player holds the sword upright, point up, and drags it
  around: up and down to run it along the belt, right to lean the edge in
  (or ↑ ↓ ← →). The sword is drawn as on the commission, true to life with
  its hilt; the scene shows 0.9 of the blade's length around the belt (or
  22 of its widths if that's less, so a rapier is seen closer up), and
  along the blade it moves 1.5 times as far as the pointer, so one drag
  covers the whole blade. The grinder is drawn from the side: the belt
  runs down a flat platen between two small wheels, back round the drive
  wheel and up over the tracking wheel. The platen is 16% of the blade's
  length long, and the stretch of edge on it is what grinds.
- The sword is rocked (up to 40°) so the stretch of edge over the belt
  sits flat on it: every strip under the belt is pressed alike, and the
  belt's centre can run 5% of the blade's length past the guard and 6.5%
  past the point, so the point grinds like the rest.
- Pressure is how far the pointer pushes on past the belt's face: 72 px
  for all of it on any sword, shown by a bar. Letting go lifts the blade
  clear.
- The belt takes the same thickness off every edge: 3.5 mm a second at
  full pressure, with the square of the pressure (a light touch grinds
  slowly). The edge comes off the anvil 2.9–4.5 mm thick, varying along
  the blade each day, so thick stretches take longer. The bevel climbs as
  the edge thins, reaching the day's line at 1 mm. Both faces are ground
  alike.
- Past the line the bevel climbs at 30% of the speed, so there's time to
  stop once it turns green.
- The ground bevel is coloured strip by strip for its edge: pale while
  over 1.4 mm, green to 0.6, amber to 0.4, red below (it may crack), and a
  red dotted line marks the height where it gets there. A gauge under the
  scene shows the same for the edge on the belt, thickest to thinnest.
- Double-edged blades are turned over (F) to grind the other edge.
- 60 seconds, or 100 for two edges. 60% for the lines, weighted by the
  blade's width so the point counts little (18% of the span off on average
  loses it all), and 40% for the edge (1 mm ± 0.4). Strips under 0.4 mm
  are kept for the quench.

## Harden

- The harden and temper stages draw the sword true to life, as on the
  commission, but with its bare tang: the hilt goes on after heat
  treatment.

- The heat-treat forge levels off at 900°C (time constant 4s), so it can
  take any steel past its critical temperature (770–800°C) but not much
  further. Every steel's critical temperature glows about the same cherry,
  so the magnet is the tool: it sticks below critical. Testing takes the
  blade out of the fire.
- Quench it in water, brine or oil. It cools for 0.6s on the way. Each
  steel's note on the commission says what it wants. Oil steels in water or
  brine take a shock that nearly doubles everything else; W2 in oil comes
  out 7 HRC soft.
- The quench rocks the blade (a few slow waves, different each day; up to about 15°) for 4s
  in oil or 2.5s in water or brine. Drag sideways (or ← →) to keep it
  upright. The average lean (0.25 mm a degree) is the warp.
- Strain adds up the forge's worst section stress, seconds spent burning,
  edge strips ground under 0.4 mm, going in more than 50°C past critical,
  and the quench, scaled by the steel's crack sensitivity. At 100% it
  cracks. No luck involved.
- 35 seconds to get it into the quench, or it cools in the air (30 HRC).
  Score: 0 if cracked, otherwise 55% hardness, 45% warp (4 mm loses it all).

## Temper

- The blade is split into 40 strips, each with a spine and an edge
  temperature. Press and hold to play the torch on the spine (200°C/s at
  its centre, reaching about 7% of the length either way); heat soaks to
  the edge (rate 0.6/s), along the blade, and away into the air, so the
  edge lags the spine and keeps heating after the torch moves on. The
  stage runs on for 8s after it ends to let the colours finish running.
- Each strip keeps the oxide colour of the hottest it got, and that
  temperature sets how much hardness the edge gives up (1.5 HRC by 175°C,
  5.5 by 225°C, 11 by 300°C…). The chart shows the hardness each colour
  leaves this blade, from its as-quenched hardness.
- 45 seconds. 80% for each strip's edge in the commission's band (a
  quarter lost per HRC outside it), 20% for the spine reaching purple
  (265°C).

## Test

No meat. Measurements (the forge score), paper (grind edge and line),
hardwood post (temper, less warp past 1 mm; too hard chips, too soft
rolls, cracked snaps), rope coil (profile and edge), and bend (cracked or
too hard without a tough spine snaps, too soft takes a set). The test
score is their average; the overall score is forge 25%, grind 15%, harden
20%, temper 15%, tests 25%, with a verdict ("It will kill." from 90) and
a line of squares to share.

## How it works

It's a static page with no server.

- `game.js`: the daily commission (seeded by the date; the day moves on at 5am UK time) and scoring.
  The blades come round in a shuffled cycle, once each time round: the
  first 12 for the first 36 days, then all 20 from #37 (20 Nov 2026), so
  earlier days stay as they were. A commission's looks (a pattern-welded
  billet's pattern, a decoration) are drawn apart from its numbers, so
  they can change without moving a day's game.
- `blades.js`: the blade templates (width profile, tip, curve) and drawing
  an outline from section widths. `steels.js`: the steels' temperatures,
  quench and crack sensitivity. `glow.js`: steel's colour by temperature.
- `forge.js`: the forge stage's rules, pure functions of event times: the
  heat model is solved exactly between events, and a blow's quality comes
  from the event's timestamp, not animation frames.
- `grind.js`: the grind stage's rules. The time between two events is
  sampled on a fixed 5ms grid of absolute times, so the result doesn't
  depend on how often the page updates.
- `harden.js`: heating, the magnet, the plunge (the tilt is summed on the
  same kind of fixed grid), hardness, strain and warp.
- `temper.js`: the torch's heat model, oxide colours and tempered
  hardness. `trials.js`: the tests, the overall score and the share text.
- `hilts.js`: the hilt drawn on the commission card for each blade.
  `crack.js`: a quench crack, opening at the edge and running in.
  `belt.js`: the path of the grinder's belt round its wheels.
- `detail.js`: what's drawn on each blade for show, laid out in lanes
  across its outline: the ground bevels (the commission's on the card, the
  player's own once it's been to the grinder; the upper one lit, the lower
  in shade), a fuller, ridge or grooves to suit the kind of blade, and the
  katana's hamon and yokote once it's hardened. They're drawn as light and
  shade, so they work over cold, glowing and tempered steel alike; where
  the steel's colour is being read (hardening, tempering) only the lines
  are drawn.
  - A blade in 1084/15N20 damascus shows its billet's layers, in one of
    four patterns drawn by the day: random, ladder, raindrop or twist.
  - On 60% of its other days, a blade with a decoration carries it: the
    Viking sword's +VLFBERH+T and the arming sword's +INNOMINEDOMINI+
    inlaid in their fullers, runes along the seax's back, seven brass
    stars down the jian, a gilt cartouche on the shamshir and kilij, a
    bo-hi on the Japanese blades. The card names it.
- `app.js` draws it and handles input.

## Running

```sh
python3 -m http.server
npm test
```
