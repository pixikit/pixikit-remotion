# PixiKit video for Remotion

Free scenes, effects, transitions and templates for short videos, built on [Remotion](https://www.remotion.dev). Every item is one file with typed props, a zod schema for the Remotion Studio panel, and defaults you can render as they are.

Browse and preview them at [pixikit.com/docs/video](https://pixikit.com/docs/video).

## Install an item

In a Remotion project:

```bash
npx shadcn@latest add @pixikit/video-price-strike
```

The file lands in `src/pixikit/`, with the shared helpers in `src/pixikit/lib/`. Register it like any composition:

```tsx
import { Composition, staticFile } from 'remotion';
import { PriceStrike, priceStrikeDefaults, priceStrikeSchema } from './pixikit/price-strike';

<Composition
  id="PriceStrike"
  component={PriceStrike}
  schema={priceStrikeSchema}
  defaultProps={{ ...priceStrikeDefaults, screen: staticFile('screen.jpg'), speaker: staticFile('speaker.mp4') }}
  durationInFrames={60}
  fps={30}
  width={1080}
  height={1920}
/>
```

## Run this repository

```bash
npm install
npm run studio
```

Remotion Studio opens with every item here, grouped by kind.

## Items

### Scenes

| Item | What it does | Install name |
| :-- | :-- | :-- |
| [Typed headline](https://pixikit.com/docs/video/scenes/typed-headline) | A headline that types itself into a colour bar that grows with it. | `video-typed-headline` |
| [Chapter dial](https://pixikit.com/docs/video/scenes/chapter-dial) | A wheel turns one step to the next chapter while the number in its hub rolls over. | `video-chapter-dial` |
| [Quote pull](https://pixikit.com/docs/video/scenes/quote-pull) | A large quote rises line by line, a marker sweeps over the key phrase and the author row follows. | `video-quote-pull` |
| [Price strike](https://pixikit.com/docs/video/scenes/price-strike) | A price counts up beside the speaker, then a red line strikes it out. | `video-price-strike` |
| [Milestone counter](https://pixikit.com/docs/video/scenes/milestone-counter) | A count runs up, and the moment it passes the milestone a badge pops on. | `video-milestone-counter` |
| [Bar ladder](https://pixikit.com/docs/video/scenes/bar-ladder) | Labelled bars grow from the left while their values count up, and one bar is picked out. | `video-bar-ladder` |
| [Share ring](https://pixikit.com/docs/video/scenes/share-ring) | Slices sweep round a ring or a pie one after another while the total counts up in the middle. | `video-share-ring` |
| [Badge list](https://pixikit.com/docs/video/scenes/badge-list) | Rows slide in one after another, then each row gets its badge. | `video-badge-list` |
| [Tick list](https://pixikit.com/docs/video/scenes/tick-list) | A checklist appears row by row, then each tick draws itself and its row dims to done. | `video-tick-list` |
| [Step rail](https://pixikit.com/docs/video/scenes/step-rail) | A rail draws from one numbered node to the next while each step slides in beside it. | `video-step-rail` |
| [Fit check](https://pixikit.com/docs/video/scenes/fit-check) | A bar grows past the edge of its box and the part that does not fit turns red. | `video-fit-check` |
| [Block sort](https://pixikit.com/docs/video/scenes/block-sort) | Blocks leave one pile and fly into labelled rows, then a badge confirms the result. | `video-block-sort` |
| [Chat thread](https://pixikit.com/docs/video/scenes/chat-thread) | A chat fills in bubble by bubble, with typing dots before each incoming message and the thread moving up. | `video-chat-thread` |
| [Panel zoom](https://pixikit.com/docs/video/scenes/panel-zoom) | A screenshot panel grows from a corner into place, then pushes in slowly. | `video-panel-zoom` |
| [Laptop open](https://pixikit.com/docs/video/scenes/laptop-open) | A drawn laptop opens its lid, the screen lights with the screenshot, then the stat lands under it. | `video-laptop-open` |
| [Terminal run](https://pixikit.com/docs/video/scenes/terminal-run) | A terminal types a command, prints each step with a spinner that turns into a check, then a summary. | `video-terminal-run` |
| [Split stage](https://pixikit.com/docs/video/scenes/split-stage) | B-roll on top, the speaker below, and phrase captions in a pill on the seam. | `video-split-stage` |
| [Face push-in](https://pixikit.com/docs/video/scenes/face-push-in) | A slow push on the speaker with a line and a larger punch line that pops under it. | `video-face-push-in` |

### Effects

| Item | What it does | Install name |
| :-- | :-- | :-- |
| [Seam pill](https://pixikit.com/docs/video/effects/seam-pill) | A phrase by phrase caption in a grey pill, with the keyword in its own blue pill. | `video-seam-pill` |
| [Karaoke line](https://pixikit.com/docs/video/effects/karaoke-line) | A caption line whose words light up one by one as they are spoken, with the keyword in its own pill. | `video-karaoke-line` |
| [Word slam](https://pixikit.com/docs/video/effects/word-slam) | One big word at a time, each one slamming in with a pop. Every few words take the accent color. | `video-word-slam` |
| [Letter cascade](https://pixikit.com/docs/video/effects/letter-cascade) | A headline that arrives piece by piece: letters, words or lines rise, fade, blur, flip, pop, skew or wave into place. | `video-letter-cascade` |
| [Sheen text](https://pixikit.com/docs/video/effects/sheen-text) | A band of light sweeps across a headline, once or on a loop, with a soft glow that follows it. | `video-sheen-text` |
| [Gradient text](https://pixikit.com/docs/video/effects/gradient-text) | A headline filled with a moving gradient: the colors pan across without a seam, or pass once as a shine. | `video-gradient-text` |
| [Typed line](https://pixikit.com/docs/video/effects/typed-line) | A line typed out with a cursor: it writes a sentence, pauses, deletes it and writes the next one, with optional typos and uneven pace. | `video-typed-line` |
| [Scramble decode](https://pixikit.com/docs/video/effects/scramble-decode) | A headline that starts as scrambled characters and decodes into the real words, letter by letter or all at once. | `video-scramble-decode` |
| [Focus in text](https://pixikit.com/docs/video/effects/focus-in-text) | Words or letters come into focus one after another, from a blur, a zoom, a tilt or a sideways drift. | `video-focus-in-text` |
| [Outline draw](https://pixikit.com/docs/video/effects/outline-draw) | A headline whose letters are drawn as outlines, stroke by stroke, and then fill in with a wipe or a fade. | `video-outline-draw` |
| [Origami text](https://pixikit.com/docs/video/effects/origami-text) | A headline that unfolds like paper: each letter, word or line swings open on a hinge, with the crease shaded while it turns. | `video-origami-text` |
| [Signal glitch](https://pixikit.com/docs/video/effects/signal-glitch) | A headline with a broken signal: slices slide apart, color channels split, a scan line passes or letters turn to noise. | `video-signal-glitch` |
| [Mask lines](https://pixikit.com/docs/video/effects/mask-lines) | Lines of a headline slide up out of nothing, one after another, and leave the same way. | `video-mask-lines` |
| [Rolling number](https://pixikit.com/docs/video/effects/rolling-number) | A number that rolls like an odometer: only the digits that change move, up or down, in any language. | `video-rolling-number` |
| [Countdown](https://pixikit.com/docs/video/effects/countdown) | Days, hours, minutes and seconds in tiles, each digit rolling like an odometer as it changes. | `video-countdown` |
| [Trend line](https://pixikit.com/docs/video/effects/trend-line) | A smooth line graph that draws itself, with optional grid, dots and a soft fill. | `video-trend-line` |
| [Fill bar](https://pixikit.com/docs/video/effects/fill-bar) | A progress bar that fills to a value with a big number counting along, as one bar or in segments. | `video-fill-bar` |
| [Aurora](https://pixikit.com/docs/video/effects/aurora) | Soft, blurred colour that drifts behind a title, a logo or a whole scene. | `video-aurora` |
| [Color swells](https://pixikit.com/docs/video/effects/color-swells) | Smooth, flowing swells of colour: two hues folded into liquid bands that drift and curl. | `video-color-swells` |
| [Grain gradient](https://pixikit.com/docs/video/effects/grain-gradient) | A grainy gradient that bends into slow waves, from a few palette colours and a preset look. | `video-grain-gradient` |
| [Silk flow](https://pixikit.com/docs/video/effects/silk-flow) | Flowing silk with glossy folds that sway across the frame. | `video-silk-flow` |
| [Galaxy field](https://pixikit.com/docs/video/effects/galaxy-field) | A starfield you fly through: layered stars with glow, cross flares and twinkle. | `video-galaxy-field` |
| [Jump streaks](https://pixikit.com/docs/video/effects/jump-streaks) | A hyperspace jump: glowing streaks of stars rush out from the centre in three colours. | `video-jump-streaks` |
| [Plasma field](https://pixikit.com/docs/video/effects/plasma-field) | Veils of plasma light that twist and fold like satin. | `video-plasma-field` |
| [Wave lines](https://pixikit.com/docs/video/effects/wave-lines) | A field of fine lines that sway on slow noise waves and gather into bright folds. | `video-wave-lines` |
| [Topo lines](https://pixikit.com/docs/video/effects/topo-lines) | A flight over a map made of glowing contour lines: mountains rise out of a dark plain and fade into fog. | `video-topo-lines` |
| [Dot wave](https://pixikit.com/docs/video/effects/dot-wave) | A field of dots with a wave travelling through it: each dot lifts, grows and brightens as the wave passes. | `video-dot-wave` |
| [Sun shafts](https://pixikit.com/docs/video/effects/sun-shafts) | Shafts of light fanning out from an edge or corner, with haze and a glow at the source. | `video-sun-shafts` |
| [Paint swirl](https://pixikit.com/docs/video/effects/paint-swirl) | Two paints swirled into each other around a centre, with glossy highlights, chunky pixels and an optional CRT finish. | `video-paint-swirl` |
| [Grid paper](https://pixikit.com/docs/video/effects/grid-paper) | A sheet of ruled paper with grain that shifts every few frames, like stop motion. | `video-grid-paper` |
| [Rise in](https://pixikit.com/docs/video/effects/rise-in) | Whatever it wraps rises into place from below, with an optional fade. | `video-rise-in` |
| [Blur in](https://pixikit.com/docs/video/effects/blur-in) | Whatever it wraps comes into focus from a blur while it fades up and settles to full size. | `video-blur-in` |
| [Noise overlay](https://pixikit.com/docs/video/effects/noise-overlay) | Animated film grain laid over a shot, with optional dust, scratches, scanlines and projector flicker. | `video-noise-overlay` |
| [Scanline](https://pixikit.com/docs/video/effects/scanline) | Sweeps a glowing band of light across a shot, like a scanner passing over it. | `video-scanline` |
| [Border beam](https://pixikit.com/docs/video/effects/border-beam) | A card whose border has a light running around it, for a callout, a badge or a quote. | `video-border-beam` |
| [Scan beam](https://pixikit.com/docs/video/effects/scan-beam) | Stacked wavy lines swept by a travelling scan that lights them one after another, leaving an afterglow behind it. | `video-scan-beam` |
| [Name strap](https://pixikit.com/docs/video/effects/name-strap) | A lower third: a name bar over a role bar, wiped in from the side and wiped out again at the end. | `video-name-strap` |
| [Safe guides](https://pixikit.com/docs/video/effects/safe-guides) | Guides for the parts of a vertical frame that app buttons and captions cover. A preview aid: it stays out of the render unless you turn it on. | `video-safe-guides` |
| [Gloss pass](https://pixikit.com/docs/video/effects/gloss-pass) | A diagonal shine that sweeps across whatever it wraps, pauses, then sweeps again. | `video-gloss-pass` |
| [Jolt](https://pixikit.com/docs/video/effects/jolt) | A shake that hits hard and dies away. Wrap anything in it to land an impact, an error or a beat. | `video-jolt` |

### Transitions

| Item | What it does | Install name |
| :-- | :-- | :-- |
| [Zoom blur](https://pixikit.com/docs/video/transitions/zoom-blur) | The last shot pushes in, and the next one lands from a larger scale through a blur that peaks at the cut. | `video-zoom-blur` |
| [Rise cut](https://pixikit.com/docs/video/transitions/rise-cut) | The next shot rises over the last one and settles, a cut with a little lift. | `video-rise-cut` |
| [Snap pan](https://pixikit.com/docs/video/transitions/snap-pan) | A fast whip from one shot to the next, with motion blur along the way it moves. | `video-snap-pan` |
| [Soft wipe](https://pixikit.com/docs/video/transitions/soft-wipe) | A wipe with a feathered edge, and a little depth as the next shot settles in. | `video-soft-wipe` |

### Templates

| Item | What it does | Install name |
| :-- | :-- | :-- |
| [Tool explainer](https://pixikit.com/docs/video/templates/tool-explainer) | A five scene short that sells one tool: a typed hook, the old price struck out, what is included, the product screen and a closing call. | `video-tool-explainer` |

## Layout

- `registry/<kind>/<name>/<name>.tsx`: the item
- `registry/<kind>/<name>/meta.ts`: its title, props and controls
- `registry/<kind>/<name>/demo.tsx`: how it is shown in Studio
- `registry/lib/`: the shared helpers every item is built on

## License

MIT for the code here (see `LICENSE`). Remotion has its own license: see [remotion.dev/license](https://www.remotion.dev/license).

This repository is generated from PixiKit's source, so accepted changes are made there and appear here with the next release.

© 2026 Porter Bridge, LLC. [pixikit.com](https://pixikit.com)
