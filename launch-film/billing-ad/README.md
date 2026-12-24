# IYANEXT smart billing software ad

35 seconds, vertical 1080 × 1920, 60 fps, H.264 + AAC stereo, about −14.3 LUFS. Text, pictures and music only:
no voice. Made with the cinetic-studio skill from the owner's brief (`brief.md`, verbatim).

## Files

| File | What it is |
| --- | --- |
| `IYANEXT-billing-ad.mp4` | The finished film |
| `IYANEXT-billing-ad-teaser.anicraft` | AniCraft document: the software passage (13–17 s) as 120 frames at 540 × 960, 30 fps |
| `IYANEXT-billing-ad-teaser.webp` | Silent looping teaser exported from that document by AniCraft (lossless, 13 MB) |
| `ad.py` | The picture: every scene, the type, the interface mockups and the timing |
| `score.py` | The original score and sound effects, synthesized in code; also writes the music and effects stems |
| `finish.py` | Mixes the score onto the picture at web loudness |
| `edit.json` | Script map: each on-screen line with the frames where it reads |
| `photos/raw/` | The six photographs (see "Photographs" below) |
| `brief.md` | The brief, verbatim |

Fonts (Space Grotesk, Inter) and the logo SVG come from the parent `launch-film/` folder.

## Rebuild

```sh
PY=~/.local/share/skill-envs/media/bin/python
$PY score.py                 # audio/score.wav
$PY ad.py picture            # work/picture.mp4 (delete the old one first; parts are cached in work/parts)
$PY finish.py NEW-NAME.mp4   # the finished film (refuses to overwrite: use a new name)
$PY ad.py still 3.3 14.8     # still frames into work/ for checking
```

## Script (all wording from the brief)

| Time | On screen |
| --- | --- |
| 0–4 s | Grocery counter photo · "STILL MANAGING YOUR SHOP MANUALLY?" (MANUALLY in coral); three problem areas are framed |
| 4–8 s | The framed areas lift out as cards: Slow Billing, Stock Confusion, Manual Accounts · "YOUR BUSINESS DESERVES SOMETHING BETTER." |
| 8–13 s | Modern shop counter photo; the screen wakes and three items are scanned · "INTRODUCING SMART BILLING SOFTWARE BY IYANEXT" |
| 13–19 s | The screen becomes a monitor mockup · "FAST BILLING" (bill, GST, UPI, paid) · "EASY INVENTORY" (stock drops, reorder) · "SMART BUSINESS MANAGEMENT" (dashboard, three monitors) |
| 19–25 s | Three product cards: Small Stores / Offline Billing Software, Supermarkets / Advanced POS Billing, Medical Shops / Pharmacy Billing Solutions · "ONE SMART SOLUTION. MULTIPLE BUSINESS NEEDS." |
| 25–30 s | Laptop dashboard · "MANAGE YOUR BUSINESS" · "TRACK YOUR SALES" · "CONTROL YOUR STOCK" |
| 30–35 s | Logo · "YOUR BUSINESS. OUR TECHNOLOGY." · "Customised Software Solutions" · call, email, website · "LET'S GROW YOUR BUSINESS TOGETHER." |

## Content notes

- The interfaces are illustrations drawn for the film, not screenshots of the real product. Each carries a
  small "Sample data" label. Shop items, prices, stock counts and the sales figures are invented sample data.
- The sample bill charges GST at 5 % on every item so the arithmetic is exact (subtotal ₹1,100, GST ₹55,
  total ₹1,155). The rate is a sample value and was not checked against the current GST schedule.
- Brand colours are the ones in the brief. Coral (#FF6B5C) is used only for the problem scenes.
- The logo is `../assets/iyanext-logo.svg`, cropped like the site's logo component (mark and wordmark).
- Text is kept inside the area Instagram and YouTube Shorts leave clear (roughly y 220–1560).

## Photographs

All six photographs were generated with ImagineArt (owner's account) on 2026-12-22; none is a photo of a real
shop. No people appear in them.

| File | Model | Used in |
| --- | --- | --- |
| `s1-counter.png` | Nano Banana | Scene 1, and the "Slow Billing" card |
| `p-stock.jpg` | Nano Banana Lite | "Stock Confusion" card |
| `p-accounts.jpg` | ImagineArt 2.0 | "Manual Accounts" card |
| `s3-modern.png` | Nano Banana | Scene 3, and the "Small Stores" card |
| `c-supermarket.png` | Nano Banana | "Supermarkets" card |
| `c-pharmacy.png` | Nano Banana | "Medical Shops" card |

Edits: in `s3-modern.png` the generated monitor showed a computer maker's mark on its chin; `ad.py` covers it
with the plain chin beside it, and draws the billing screen onto the blank monitor. Shelf labels in the
photographs are generated shapes, not real brands.

## Music and sound

Original, made for this film in `score.py` (synthesized, no samples, no third-party recordings, no voice).
No licence or credit is required.

- Music: 120 BPM, D minor for the problem and F major from the reveal at 8 s.
- Sound effects, each timed to its picture: calculator keys and paper bills (0 s), camera clicks on the three
  framed problems, warning tones on the problem cards, a power-on chime when the screen wakes, barcode scanner
  beeps for each scanned item, a receipt printer, a till bell when the bill is paid, counting ticks for stock
  and sales figures, chimes as each shop type is ticked, whooshes on every scene change, and a shimmer on the logo.
- `FX_LEVEL` near the top of `score.py` raises or lowers all effects against the music (2.7 now).
- `audio/stem-music.wav` and `audio/stem-effects.wav` are the two layers on their own, for checking the balance.
- `work/IYANEXT-billing-ad-first-mix.mp4` and `-second-mix.mp4` are the two earlier mixes, with quieter effects.
