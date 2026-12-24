"""Screen artwork for the film: the POS and the kitchen board, each before and after a new order arrives.
Run: ~/.local/share/skill-envs/media/bin/python screens.py"""
from pathlib import Path
import skia

HERE = Path(__file__).resolve().parent
FONTS = HERE.parents[1] / "launch-film/fonts"
OUT = HERE / "work/tex"
OUT.mkdir(parents=True, exist_ok=True)
bold = skia.Typeface.MakeFromFile(str(FONTS / "SpaceGrotesk-700.ttf"))


def paint(color, a=255):
    p = skia.Paint(AntiAlias=True)
    p.setColor(skia.Color(*[int(color[i:i + 2], 16) for i in (0, 2, 4)], a))
    return p


def screen(name, title, tickets, w, h):
    s = skia.Surface(w, h)
    c = s.getCanvas()
    c.clear(skia.Color(7, 24, 44))
    c.drawRect(skia.Rect.MakeWH(w, h * 0.17), paint("0f2a4a"))
    c.drawString(title, w * 0.035, h * 0.122, skia.Font(bold, h * 0.085), paint("eaf6ff"))
    gap = w * 0.025
    n = 4 if "BOARD" in title else 3
    cw = (w - gap * (n + 1)) / n
    for i, (kind, lines) in enumerate(tickets):
        x, y = gap + i * (cw + gap), h * 0.23
        ch = h * (0.42 + lines * 0.075)
        c.drawRoundRect(skia.Rect.MakeXYWH(x, y, cw, ch), 10, 10, paint("f4f8fb"))
        c.drawRoundRect(skia.Rect.MakeXYWH(x, y, cw, h * 0.13), 10, 10, paint("af23de" if kind == "ONLINE" else "00b89d"))
        c.drawString(kind, x + cw * 0.08, y + h * 0.093, skia.Font(bold, h * 0.062), paint("ffffff"))
        for l in range(lines):
            c.drawRect(skia.Rect.MakeXYWH(x + cw * 0.08, y + h * (0.19 + l * 0.085), cw * (0.5 + ((l * 37 + i * 17) % 30) / 100), h * 0.035), paint("9fb1c2"))
    s.makeImageSnapshot().save(str(OUT / f"{name}.png"), skia.kPNG)


screen("pos_a", "ORDERS", [("TABLE", 3), ("TABLE", 2)], 1024, 640)
screen("pos_b", "ORDERS", [("TABLE", 3), ("TABLE", 2), ("ONLINE", 3)], 1024, 640)
screen("board_a", "KITCHEN BOARD", [("TABLE", 3), ("TABLE", 2), ("TABLE", 4)], 1280, 768)
screen("board_b", "KITCHEN BOARD", [("TABLE", 3), ("TABLE", 2), ("TABLE", 4), ("ONLINE", 3)], 1280, 768)
print(sorted(p.name for p in OUT.iterdir()))
