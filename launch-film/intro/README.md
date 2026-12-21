# IYANEXT company introduction

40 seconds, 1920 × 1080, 60 fps, H.264 + AAC stereo, about −14.7 LUFS. Made with the cinetic-studio skill
from the owner's brief (`brief.md`).

| File | What it is |
| --- | --- |
| `IYANEXT-intro.mp4` | The finished film |
| `film2.py` | The picture (uses helpers, fonts and logo from the parent `launch-film/` folder) |
| `score2.py` | Original score and sound effects, synthesized in code (A major, 120 BPM) |
| `finish2.py` | Mixes the score onto the picture at web loudness |
| `edit.json` | Script map: each on-screen line and the frames where it reads |
| `brief.md` | The brief, verbatim |

Rebuild:

```sh
PY=~/.local/share/skill-envs/media/bin/python
$PY score2.py && $PY film2.py picture && $PY finish2.py NEW-NAME.mp4
```

## Script

| Time | On screen |
| --- | --- |
| 0–3 s | "Is your business ready for digital growth?" |
| 3–6 s | "Welcome to" · logo · "Your Business. Our Technology." |
| 6–10 s | "Smart offline billing software." Items scanned, total, bill printed; made for small stores, supermarkets, medical shops |
| 10–14 s | "Online billing, from anywhere." The same bill synced; stock drops by one; wholesale centre and warehouse in sync |
| 14–18 s | "Websites, web apps and e-commerce." The product is added to cart; order placed |
| 18–22 s | "Google Business Profile, set up and managed." Pin, profile, checks, directions route |
| 22–26 s | "WhatsApp AI agents answer enquiries." A customer asks about the product; the AI agent replies |
| 26–30 s | "Manage customers, sales and follow-ups." The enquiry moves through the CRM |
| 30–34 s | "From billing software to complete business applications." All six scenes as tiles |
| 34–40 s | Logo · "We build technology around your business needs." · "Your Business. Our Technology." · "Visit iyanext.com" · "Let's build your digital future together." |

## Content notes

- One sample business ("Your Business", a supermarket) and one sample product ("Basmati Rice 5 kg", ₹450) run
  through every scene. Every interface carries an "Example" label. Prices, stock counts, chat messages,
  address and hours are placeholders, not real data.
- The interfaces are illustrations, not screen recordings of IYANEXT products.
- No Google or WhatsApp logos are used; only the service names from the brief appear as text.
- Music is original (no licence or credit needed).
