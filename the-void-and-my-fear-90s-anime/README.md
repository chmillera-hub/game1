# The Void and My Fear: a 45-second 90s-style anime short

**Watch it:** [the-void-and-my-fear-45s.mp4](the-void-and-my-fear-45s.mp4) (45 seconds, 4:3, with narration, music, sound effects and subtitles)

There are a few quick flashes, mostly in the first three seconds.

An AI chatbot (Claude) made the pictures, voices, music and sounds on 21 December 2026, from the 45-second script of the author's own story.

## The look

- Gritty and realistic, never cute: heavy black ink, hard shadows, rust, dirty steel, red alarm light, film grain.
- **Fear:** a gaunt, worn-out adult with messy white hair, a torn grey coat and a mustard scarf.
- **The narrator:** messy brown hair, navy suit, red tie.
- **The void:** a giant hooded figure. The hood is black at first and full of galaxies later.
- **The other emotions:** four tired, kind adults in worn coats.

## The shots

| Shot | Starts at (seconds) | Picture | Words |
|---|---|---|---|
| s01 | 0.0 | Two hands yank the alarm lever | My fear kept pulling the fire alarm. |
| s02 | 1.1 | Fear pulls again and again, screaming | |
| s03 | 3.0 | Fear freezes and looks sideways | Because in the back of my mind stood the void. |
| s04 | 4.5 | The camera climbs from a tiny figure to the giant void | Huge. |
| s05 | 7.0 | The void does not move | Unmoving. |
| s06 | 8.4 | Into the black hood | Pure darkness. |
| s07 | 10.1 | The narrator holds out a hand | "Fear, we need to put you in a time-out." |
| s08 | 12.9 | Iron bars slam shut, Fear cries behind them | So I put my fear into a cage. |
| s09 | 16.0 | The narrator looks away, a black hand turns the lock | Then, when I wasn't looking, the void unlocked it. |
| s10 | 20.0 | Fear screams in tears | "Why are you doing this?" my fear cried. |
| s11 | 22.7 | Fear alone in front of the void, which leans down | "You're supposed to hurt me." |
| s12 | 26.0 | The giant hand settles on Fear and the shaking stops | Then it felt a hand on its shoulder. |
| s13 | 29.0 | Fear lifts its head | It looked up. |
| s14 | 30.7 | The dark hood fills with stars, then galaxies | And instead of pure darkness, it saw galaxies. |
| s15 | 34.2 | A galaxy turns in Fear's eye | |
| s16 | 36.0 | A push on the back, into warm light | Then a gentle push, back to my other emotions. |
| s17 | 38.1 | The other emotions turn round and smile | |
| s18 | 40.1 | All of them together, the void watching over them | After that I may have shed a tear or two myself. |
| s19 | 42.2 | The narrator, one tear, おわり ("the end") | |

## Change something and build it again

Needs Node with Playwright and Chromium, plus ffmpeg.

1. Look at single moments: `node tools/still.js all 3.9,12.2 out/x.jpg 3 640` (seconds of the film, output file, columns, width)
2. Draw every frame: `node tools/render.js 4 all`, or only some shots: `node tools/render.js 4 s07,s09`
3. Make the video: `bash tools/finish.sh`

- `src/shots/` holds one file per shot. `src/pick.json` lists the shots whose newer version in `src/shots/alt/` is used.
- `src/subs.json` holds the subtitle words, `audio/lines.json` their times.
- `audio/stems/` holds the voice, music, effects and final mix as separate tracks. The `.py` files in `audio/` made them (they need Kokoro, FluidSynth and the FluidR3 sound font).

## Free tools used

- Voices: Kokoro text to speech
- Music instruments: FluidR3 sound font. The effects are computer-made from scratch.
- Painted backgrounds and the last portrait: Animagine XL 4.0 with SDXL-Lightning. Everything else is drawn by the code here.
- Lettering for おわり and the alarm: Shippori Mincho B1 and Dela Gothic One (SIL Open Font License 1.1), cut down to the letters used
