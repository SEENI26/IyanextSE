# IYANEXT restaurant film

20.5 seconds, 1920 × 1080, 30 fps, H.264 + AAC stereo. Pictures, four lines of text and music: no voice.
Made with the cinetic-studio skill. The picture is the restaurant model (`../restaurant.blend`, built by
`../build_restaurant.py`) rendered in Blender with Cycles.

## Files

| File | What it is |
| --- | --- |
| `IYANEXT-restaurant-film.mp4` | The finished film |
| `shots.py` | The picture: six camera moves, the doors, the two screens, the lighting and the render settings |
| `screens.py` | The artwork on the POS and the kitchen board, before and after a new order arrives |
| `score.py` | The original score and sound effects, synthesized in code |
| `finish.py` | Enlarges the frames, sets the lines and the end card, and mixes the score at web loudness |

Fonts (Space Grotesk, Inter) and the logo SVG come from `../../launch-film/`.

## Rebuild

```sh
PY=~/.local/share/skill-envs/media/bin/python
BLENDER=/Applications/Blender.app/Contents/MacOS/Blender
$PY screens.py                                             # work/tex/*.png
$BLENDER -b --factory-startup -P shots.py -- stills        # three small frames per shot, for checking
$BLENDER -b --factory-startup -P shots.py -- final         # work/frames/f0001.png … f0525.png (about 40 minutes)
$PY score.py                                               # audio/score.wav
$PY finish.py NEW-NAME.mp4                                 # the finished film (refuses to overwrite)
```

`final` skips frames that already exist, so an interrupted render can be started again.

## Script

| Time | Picture | On screen |
| --- | --- | --- |
| 0–3.5 s | Outside; the doors open and the camera goes in | Restaurant Ordering System |
| 3.5–6.5 s | The dining hall | Table orders. |
| 6.5–9 s | Along a set table | Table orders. |
| 9–12 s | The POS on the counter; an online order appears on it | Online orders on the same screen. |
| 12–15.5 s | The kitchen; the same order appears on the kitchen board | Straight to the kitchen board. |
| 15.5–17.5 s | The whole restaurant from above | |
| 17.5–20.5 s | End card: logo, Restaurant Ordering System, iyanext.com | |

## Content notes

- The lines restate the product page's one-line description: table orders and online orders on one screen,
  each sent straight to the kitchen board. Nothing else is claimed.
- The restaurant is an illustrative model, not a real customer's premises. Its sign reads "RESTAURANT".
- The two screens are drawn for the film: order cards with grey bars in place of text. They are not
  screenshots of the product.
- The frames are rendered at 1280 × 720 and enlarged to 1920 × 1080; rendering at full size would take about
  three hours on this machine.
- Music and effects are original and synthesized in `score.py`: no samples and no third-party recordings.
- The logo is the site's own SVG, placed unchanged.
