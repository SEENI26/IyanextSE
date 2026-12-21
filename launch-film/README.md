# IYANEXT launch film

26 seconds, 1920 × 1080, 60 fps, H.264 + AAC stereo. Made with the cinetic-studio skill.

## Files

| File | What it is |
| --- | --- |
| `IYANEXT-launch.mp4` | The finished film |
| `IYANEXT-launch-teaser.anicraft` | AniCraft document: the Build passage (2–6 s) as 120 frames at 960 × 540, 30 fps |
| `IYANEXT-launch-teaser.webp` | Silent looping teaser exported from that document by AniCraft (lossless, 10 MB) |
| `film.py` | The picture: every scene, the type, the selection frame and the timing |
| `score.py` | The original score and sound effects, synthesized in code |
| `finish.py` | Mixes the score onto the picture at web loudness |
| `edit.json` | Script map: each on-screen line with the frames where it reads |
| `fonts/` | Space Grotesk and Inter from the website, as fixed-weight TTFs (SIL Open Font License, licences included) |
| `assets/` | The site's logo SVGs; `iyanext-logo-white.svg` has a white wordmark for the dark background |

## Rebuild

```sh
PY=~/.local/share/skill-envs/media/bin/python
$PY score.py                      # audio/score.wav
$PY film.py picture               # work/picture.mp4 (resumable; parts cached in work/parts)
$PY finish.py IYANEXT-launch.mp4  # the finished film (refuses to overwrite: use a new name)
$PY film.py still 3.7 15.6        # still frames into work/ for checking
# teaser: anicraft-cli run <empty.anicraft> work/teaser-script.json --save IYANEXT-launch-teaser.anicraft
#         anicraft-cli webp IYANEXT-launch-teaser.anicraft --out IYANEXT-launch-teaser.webp --loop forever --background yes
```

## Script (all wording from iyanext.com)

| Time | On screen |
| --- | --- |
| 0–2 s | Logo · "Websites, custom software and AI agents." |
| 2–6 s | "Build the website." → "Build the app." → "Build custom software." |
| 6–10 s | "Automate the repetitive work." (Invoice created → Stock updated → Customer notified) |
| 10–12 s | "Grow." (Revenue view) |
| 12–18 s | "AI that reads drawings." → "AI that answers calls." → "AI that checks plates." |
| 18–22 s | "One team, from first design to support." with the twelve services |
| 22–26 s | Logo · "Build. Automate. Grow." · hello@iyanext.com |

## Content notes

- The interfaces are illustrations built for the film, not screen recordings of a real product.
- The AI scenes reuse the site's own examples (floor plan areas, the restaurant booking call, plate TN 00 AB 1234) and carry the same "Example" label.
- The revenue chart has no numbers on purpose: there is no real revenue figure to show.
- The logo is cropped like the site's logo component, so the old tagline in the SVG ("Innovate Today. Lead Tomorrow.") is not shown.

## Music and sound

Original, composed for this film in `score.py` (synthesized, no samples or third-party recordings). No licence or credit is required.
