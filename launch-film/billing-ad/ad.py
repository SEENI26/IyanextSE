"""IYANEXT smart billing software ad. Vertical 1080x1920, 60 fps, 35 s, 120 BPM (beat = 0.5 s).

Text and picture only: no voice. Every line of copy comes from the owner's brief (brief.md).
Visual rule: the shop's own counter is the subject. Three problem areas are framed in the photo,
lift out as cards, and the same three card slots later hold the three solutions.

Rebuild:  ~/.local/share/skill-envs/media/bin/python ad.py [picture|still SECONDS...]
"""
import math
import sys
from functools import lru_cache
from pathlib import Path

import numpy as np
import skia

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "intro"))
sys.path.insert(0, str(Path.home() / ".claude/skills/cinetic-studio/scripts"))
import stage as st  # noqa: E402
from film import (  # noqa: E402  shared drawing helpers from the first film
    R, arrive, col, draw_text, fade, lerp, lerp_r, pad, paint, ph, rrect, settle, text_w, tick, travel,
)
from film2 import money  # noqa: E402  (the rupee sign comes from the extended Inter file)

W, H, FPS, SECONDS = 1080, 1920, 60, 35.0

# ---------------------------------------------------------------- brand palette (from the brief)
BLUE = (0, 72, 107)        # Corporate Blue #00486B
TEAL = (5, 167, 176)       # Teal #05A7B0
GREEN = (135, 204, 125)    # Green #87CC7D
GREEN_D = (58, 150, 70)    # darker green for small text on white
CORAL = (255, 107, 92)
WHITE = (255, 255, 255)
GREY = (242, 245, 247)
MUTED = (88, 112, 126)
LINE = (220, 229, 234)
SOFT = (233, 240, 243)
INK = (0, 48, 72)
HEAD = "SpaceGrotesk-700"
LIN = skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kLinear)


# ---------------------------------------------------------------- photographs
@lru_cache(None)
def photo(name):
    img = skia.Image.open(str(HERE / "photos" / "raw" / name))
    if name == "s3-modern.png":
        # The generated monitor carried a maker's mark on its chin. Cover it with the chin beside it.
        s = skia.Surface(img.width(), img.height())
        c = s.getCanvas()
        c.drawImage(img, 0, 0)
        patch = img.makeSubset(skia.IRect.MakeXYWH(252, 874, 36, 36))
        c.drawImage(patch, 297, 874)
        img = s.makeImageSnapshot()
    return img.makeRasterImage()


@lru_cache(None)
def crop(name, x, y, w, h):
    return photo(name).makeSubset(skia.IRect.MakeXYWH(int(x), int(y), int(w), int(h)))


def cover(img):
    s = max(W / img.width(), H / img.height())
    return s, (W - img.width() * s) / 2, (H - img.height() * s) / 2


def draw_photo(c, img, cam, a=1.0, blur=0.0, gain=1.0):
    """cam = (scale, tx, ty): screen = source * scale + (tx, ty)."""
    if a <= 0.003:
        return
    s, tx, ty = cam
    p = skia.Paint(Alphaf=a, AntiAlias=True)
    if blur > 0.3:
        p.setImageFilter(skia.ImageFilters.Blur(blur / s, blur / s))
    if gain != 1.0:
        g = gain
        p.setColorFilter(skia.ColorFilters.Matrix([g, 0, 0, 0, 0, 0, g, 0, 0, 0, 0, 0, g, 0, 0, 0, 0, 0, 1, 0]))
    c.save()
    c.translate(tx, ty)
    c.scale(s, s)
    c.drawImage(img, 0, 0, LIN, p)
    c.restore()


def to_screen(cam, r):
    s, tx, ty = cam
    x, y, w, h = r
    return (x * s + tx, y * s + ty, w * s, h * s)


def image_in(c, img, r, rad, a=1.0, zoom=1.0):
    """Cover-fit an image inside a rounded rectangle."""
    if a <= 0.003:
        return
    x, y, w, h = r
    s = max(w / img.width(), h / img.height()) * zoom
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(x, y, w, h), rad, rad), True)
    c.translate(x + (w - img.width() * s) / 2, y + (h - img.height() * s) / 2)
    c.scale(s, s)
    c.drawImage(img, 0, 0, LIN, skia.Paint(Alphaf=a, AntiAlias=True))
    c.restore()


# ---------------------------------------------------------------- light background
@lru_cache(None)
def light_base():
    s = skia.Surface(W, H)
    c = s.getCanvas()
    sh = skia.GradientShader.MakeLinear([skia.Point(0, 0), skia.Point(0, H)], [col(WHITE), col((236, 242, 245))])
    c.drawRect(R(0, 0, W, H), skia.Paint(Shader=sh))
    dot = paint(BLUE, 0.05)
    for yy in range(40, H, 54):
        for xx in range(27, W, 54):
            c.drawCircle(xx, yy, 1.6, dot)
    return s.makeImageSnapshot()


def bg_light(c, t, a=1.0):
    if a <= 0.003:
        return
    c.drawImage(light_base(), 0, 0, LIN, skia.Paint(Alphaf=a))
    for rgb, cx, cy, rad, sp, k in ((TEAL, 180, 620, 640, 0.21, 0.0), (GREEN, 930, 1380, 700, 0.17, 2.0)):
        x = cx + 60 * math.sin(t * sp + k)
        y = cy + 80 * math.cos(t * sp * 0.8 + k)
        sh = skia.GradientShader.MakeRadial(skia.Point(x, y), rad, [col(rgb, 0.16 * a), col(rgb, 0.0)])
        c.drawRect(R(0, 0, W, H), skia.Paint(Shader=sh))


def scrim_top(c, a, y0=520, y1=860):
    """White wash behind a headline that sits over a photograph."""
    if a <= 0.003:
        return
    sh = skia.GradientShader.MakeLinear([skia.Point(0, y0), skia.Point(0, y1)], [col(WHITE, 0.93 * a), col(WHITE, 0.0)])
    c.drawRect(R(0, 0, W, y1), skia.Paint(Shader=sh))


def soft_shadow(c, r, rad, a=0.2, blur=30, dy=18):
    if a <= 0.003:
        return
    p = paint((0, 40, 60), a)
    p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur))
    x, y, w, h = r
    c.drawRRect(skia.RRect.MakeRectXY(R(x + 8, y + dy, w - 16, h), rad, rad), p)


def glow(c, cx, cy, rad, rgb, a):
    if a <= 0.003:
        return
    sh = skia.GradientShader.MakeRadial(skia.Point(cx, cy), rad, [col(rgb, a), col(rgb, 0.0)])
    c.drawCircle(cx, cy, rad, skia.Paint(Shader=sh, AntiAlias=True))


# ---------------------------------------------------------------- kinetic type
def fit(s, size, maxw=940, name=HEAD):
    w = text_w(s, name, size)
    return size if w <= maxw else size * maxw / w


def reveal(c, s, cx, y, t, t_in, t_out, size, rgb, name=HEAD, pop=False, align="center"):
    """A line rises into its own slot from behind a mask, then lifts away."""
    if t < t_in or (t_out is not None and t >= t_out + 0.2):
        return
    w = text_w(s, name, size)
    x = cx - w / 2 if align == "center" else cx
    p = arrive(t, t_in, t_in + 0.36)
    a = ph(t, t_in, t_in + 0.08)
    dy = (1 - p) * size * 0.95
    if t_out is not None and t >= t_out:
        q = travel(t, t_out, t_out + 0.2)
        a *= 1 - q
        dy -= q * size * 0.6
    c.save()
    c.clipRect(R(x - 30, y - size * 0.98, w + 60, size * 1.3))
    if pop:
        k = 1 + 0.12 * (1 - settle(t, t_in + 0.1, t_in + 0.55))
        c.translate(x + w / 2, y - size * 0.35)
        c.scale(k, k)
        c.translate(-(x + w / 2), -(y - size * 0.35))
    draw_text(c, s, x, y + dy, name, size, rgb, a)
    c.restore()


def reveal_parts(c, parts, cx, y, t, t_in, t_out, size, name=HEAD):
    """One line in several colours. parts = [(text, rgb), ...]."""
    total = sum(text_w(s, name, size) for s, _ in parts)
    x = cx - total / 2
    for s, rgb in parts:
        reveal(c, s, x, y, t, t_in, t_out, size, rgb, name=name, align="left")
        x += text_w(s, name, size)


def swipe(c, x0, x1, y, t, t_in, t_out, rgb, width=10):
    """An underline drawn from left to right."""
    u = travel(t, t_in, t_in + 0.35)
    a = 1.0 if t_out is None else 1 - ph(t, t_out, t_out + 0.15)
    if u <= 0 or a <= 0:
        return
    p = paint(rgb, a, width)
    p.setStrokeCap(skia.Paint.kRound_Cap)
    c.drawLine(x0, y, x0 + (x1 - x0) * u, y, p)


# ---------------------------------------------------------------- icons (stroked, one weight)
def stroke(rgb, a, w=4.0):
    p = paint(rgb, a, w)
    p.setStrokeCap(skia.Paint.kRound_Cap)
    p.setStrokeJoin(skia.Paint.kRound_Join)
    return p


def icon(c, kind, cx, cy, s, rgb, a=1.0, w=None):
    """s is the half size."""
    if a <= 0.003:
        return
    p = stroke(rgb, a, w or max(2.6, s * 0.14))
    if kind == "clock":
        c.drawCircle(cx, cy, s * 0.82, p)
        c.drawLine(cx, cy, cx, cy - s * 0.46, p)
        c.drawLine(cx, cy, cx + s * 0.36, cy + s * 0.2, p)
    elif kind == "boxes":
        c.drawRoundRect(R(cx - s * 0.85, cy - s * 0.05, s * 0.8, s * 0.8), 3, 3, p)
        c.drawRoundRect(R(cx + s * 0.05, cy - s * 0.05, s * 0.8, s * 0.8), 3, 3, p)
        c.drawRoundRect(R(cx - s * 0.4, cy - s * 0.85, s * 0.8, s * 0.8), 3, 3, p)
    elif kind == "ledger":
        c.drawRoundRect(R(cx - s * 0.65, cy - s * 0.82, s * 1.3, s * 1.64), 4, 4, p)
        for k in range(3):
            c.drawLine(cx - s * 0.32, cy - s * 0.36 + k * s * 0.36, cx + s * 0.32, cy - s * 0.36 + k * s * 0.36, p)
    elif kind == "store":
        path = skia.Path()
        path.moveTo(cx - s * 0.85, cy - s * 0.2)
        path.lineTo(cx - s * 0.65, cy - s * 0.8)
        path.lineTo(cx + s * 0.65, cy - s * 0.8)
        path.lineTo(cx + s * 0.85, cy - s * 0.2)
        path.close()
        c.drawPath(path, p)
        c.drawRect(R(cx - s * 0.68, cy - s * 0.2, s * 1.36, s * 1.0), p)
        c.drawRect(R(cx - s * 0.2, cy + s * 0.25, s * 0.4, s * 0.55), p)
    elif kind == "cart":
        path = skia.Path()
        path.moveTo(cx - s * 0.95, cy - s * 0.7)
        path.lineTo(cx - s * 0.6, cy - s * 0.7)
        path.lineTo(cx - s * 0.3, cy + s * 0.3)
        path.lineTo(cx + s * 0.65, cy + s * 0.3)
        path.lineTo(cx + s * 0.85, cy - s * 0.35)
        path.lineTo(cx - s * 0.5, cy - s * 0.35)
        c.drawPath(path, p)
        c.drawCircle(cx - s * 0.2, cy + s * 0.68, s * 0.12, p)
        c.drawCircle(cx + s * 0.52, cy + s * 0.68, s * 0.12, p)
    elif kind == "plus":
        path = skia.Path()
        k = s * 0.3
        for px, py in ((-k, -s * 0.85), (k, -s * 0.85), (k, -k), (s * 0.85, -k), (s * 0.85, k), (k, k), (k, s * 0.85),
                       (-k, s * 0.85), (-k, k), (-s * 0.85, k), (-s * 0.85, -k), (-k, -k)):
            (path.moveTo if path.countPoints() == 0 else path.lineTo)(cx + px, cy + py)
        path.close()
        c.drawPath(path, p)
    elif kind == "phone":
        path = skia.Path()
        path.moveTo(cx - s * 0.5, cy - s * 0.75)
        path.cubicTo(cx - s * 0.85, cy - s * 0.25, cx - s * 0.3, cy + s * 0.65, cx + s * 0.5, cy + s * 0.8)
        path.lineTo(cx + s * 0.75, cy + s * 0.5)
        path.lineTo(cx + s * 0.35, cy + s * 0.15)
        path.lineTo(cx + s * 0.1, cy + s * 0.35)
        path.cubicTo(cx - s * 0.15, cy + s * 0.2, cx - s * 0.3, cy, cx - s * 0.35, cy - s * 0.2)
        path.lineTo(cx - s * 0.15, cy - s * 0.45)
        path.lineTo(cx - s * 0.45, cy - s * 0.85)
        path.close()
        c.drawPath(path, paint(rgb, a))
    elif kind == "mail":
        c.drawRoundRect(R(cx - s * 0.85, cy - s * 0.6, s * 1.7, s * 1.2), 4, 4, p)
        path = skia.Path()
        path.moveTo(cx - s * 0.8, cy - s * 0.5)
        path.lineTo(cx, cy + s * 0.1)
        path.lineTo(cx + s * 0.8, cy - s * 0.5)
        c.drawPath(path, p)
    elif kind == "globe":
        c.drawCircle(cx, cy, s * 0.8, p)
        c.drawOval(R(cx - s * 0.35, cy - s * 0.8, s * 0.7, s * 1.6), p)
        c.drawLine(cx - s * 0.8, cy, cx + s * 0.8, cy, p)
    elif kind == "barcode":
        for k, ww in enumerate((3, 1.5, 3, 1.5, 1.5, 3, 1.5, 3)):
            xx = cx - s * 0.8 + k * s * 0.23
            c.drawLine(xx, cy - s * 0.6, xx, cy + s * 0.6, stroke(rgb, a, ww))


# ================================================================= software screens (logical 900 x 514)
UW, UH = 900, 514
ITEMS = [  # name, qty, price. All packaged groceries: GST 5 %.
    ("Basmati Rice 5 kg", 1, 460), ("Sunflower Oil 1 L", 2, 140), ("Toor Dal 1 kg", 1, 160),
    ("Tea 250 g", 1, 120), ("Sugar 1 kg", 2, 40),
]
ROW_T = [9.5, 10.0, 10.5, 13.5, 13.75]   # barcode scans
PAY_T, PAID_T = 14.2, 14.5
STOCK = [24, 12, 18, 6, 40]              # units before this bill
STOCK_MAX = 40
INV_T0, REORDER_T = 15.55, 16.35


def ui_begin(c, r):
    x, y, w, h = r
    c.save()
    c.clipRect(R(x, y, w, h), True)
    c.translate(x, y)
    c.scale(w / UW, h / UH)
    c.drawRect(R(0, 0, UW, UH), paint((247, 250, 251)))


def ui_bar(c, title):
    c.drawRect(R(0, 0, UW, 48), paint(BLUE))
    draw_text(c, title, 20, 33, "Inter-600", 23, WHITE)
    pw = text_w("Sample data", "Inter-500", 15) + 22
    rrect(c, (UW - 16 - pw, 11, pw, 26), 13, WHITE, 0.16)
    draw_text(c, "Sample data", UW - 16 - pw / 2, 30, "Inter-500", 15, WHITE, 0.9, align="center")


def ui_billing(c, r, t):
    ui_begin(c, r)
    ui_bar(c, "Billing")
    # product list
    rrect(c, (14, 58, 572, 444), 10, WHITE)
    rrect(c, (14, 58, 572, 444), 10, LINE, 1, 1.2)
    for s, x, al in (("ITEM", 28, "left"), ("QTY", 330, "right"), ("PRICE", 428, "right"), ("GST", 490, "right"), ("AMOUNT", 574, "right")):
        draw_text(c, s, x, 84, "Inter-600", 14, MUTED, align=al)
    c.drawLine(24, 94, 576, 94, paint(LINE, 1, 1.2))
    sub = 0
    for k, (name, qty, price) in enumerate(ITEMS):
        tt = ROW_T[k]
        if t < tt:
            continue
        a = ph(t, tt, tt + 0.08)
        yy = 98 + k * 54
        flash = 1 - ph(t, tt, tt + 0.5)
        if flash > 0:
            rrect(c, (20, yy + 3, 560, 48), 8, TEAL, 0.2 * flash)
        draw_text(c, name, 28, yy + 35, "Inter-600", 21, INK, a)
        draw_text(c, str(qty), 330, yy + 35, "Inter-500", 21, INK, a, align="right")
        money(c, price, 428, yy + 35, 21, INK, a, weight=500, align="right")
        draw_text(c, "5%", 490, yy + 35, "Inter-500", 21, MUTED, a, align="right")
        money(c, qty * price, 574, yy + 35, 21, INK, a, align="right")
        c.drawLine(24, yy + 54, 576, yy + 54, paint(SOFT, a, 1.2))
        sub += qty * price
    # scan field
    rrect(c, (24, 436, 552, 52), 10, (240, 248, 249))
    rrect(c, (24, 436, 552, 52), 10, TEAL, 0.55, 1.4)
    icon(c, "barcode", 54, 462, 16, TEAL)
    draw_text(c, "Scan barcode or type item", 82, 469, "Inter-500", 18, MUTED)
    # summary
    rrect(c, (598, 58, 288, 444), 10, WHITE)
    rrect(c, (598, 58, 288, 444), 10, LINE, 1, 1.2)
    gst = sub * 5 // 100
    draw_text(c, "Subtotal", 614, 96, "Inter-500", 18, MUTED)
    money(c, sub, 870, 96, 18, INK, align="right")
    draw_text(c, "GST 5%", 614, 128, "Inter-500", 18, MUTED)
    money(c, gst, 870, 128, 18, INK, align="right")
    c.drawLine(612, 146, 872, 146, paint(LINE, 1, 1.2))
    draw_text(c, "TOTAL", 614, 178, "Inter-600", 15, MUTED)
    money(c, sub + gst, 614, 232, 48, BLUE)
    draw_text(c, "PAYMENT", 614, 282, "Inter-600", 14, MUTED)
    for k, s in enumerate(("Cash", "UPI", "Card")):
        bx = 612 + k * 88
        on = k == 1 and t >= PAY_T
        rrect(c, (bx, 294, 80, 44), 10, TEAL if on else (240, 245, 247))
        draw_text(c, s, bx + 40, 323, "Inter-600", 18, WHITE if on else INK, align="center")
    paid = t >= PAID_T
    press = 1 - ph(t, PAID_T, PAID_T + 0.25) if paid else 0
    rrect(c, pad((612, 366, 260, 60), 3 * press), 12, GREEN_D if paid else BLUE)
    if paid:
        tick(c, 668, 396, 22, WHITE, 1.0, 3.4)
        draw_text(c, "Paid", 760, 405, "Inter-600", 24, WHITE, align="center")
    else:
        draw_text(c, "Print bill", 742, 405, "Inter-600", 23, WHITE, align="center")
    if paid:
        draw_text(c, "Bill printed", 742, 462, "Inter-500", 17, GREEN_D, ph(t, PAID_T + 0.15, PAID_T + 0.3), align="center")
    c.restore()


def ui_inventory(c, r, t):
    ui_begin(c, r)
    ui_bar(c, "Inventory")
    rrect(c, (14, 58, 872, 444), 10, WHITE)
    rrect(c, (14, 58, 872, 444), 10, LINE, 1, 1.2)
    for s, x, al in (("ITEM", 30, "left"), ("STOCK LEVEL", 330, "left"), ("IN STOCK", 870, "right")):
        draw_text(c, s, x, 86, "Inter-600", 14, MUTED, align=al)
    c.drawLine(24, 96, 876, 96, paint(LINE, 1, 1.2))
    for k, (name, qty, price) in enumerate(ITEMS):
        yy = 102 + k * 78
        tt = INV_T0 + k * 0.12
        sold = qty if t >= tt else 0
        now = STOCK[k] - sold
        low = k == 3
        ordered = low and t >= REORDER_T
        draw_text(c, name, 30, yy + 45, "Inter-600", 23, INK)
        rrect(c, (330, yy + 28, 300, 16), 8, SOFT)
        frac = lerp(STOCK[k], now, arrive(t, tt, tt + 0.3)) / STOCK_MAX
        rrect(c, (330, yy + 28, 300 * frac, 16), 8, CORAL if low and not ordered else TEAL)
        draw_text(c, str(now), 870, yy + 47, "Inter-600", 27, INK, align="right")
        note = 1 - ph(t, tt + 0.5, tt + 0.9) if t >= tt else 0
        if note > 0:
            draw_text(c, f"−{qty} sold", 790, yy + 45, "Inter-600", 18, TEAL, note, align="right")
        if low:
            lab = "Reorder placed" if ordered else "Low stock"
            lx = 30 + text_w(name, "Inter-600", 23) + 16
            lw = text_w(lab, "Inter-600", 16) + (44 if ordered else 24)
            rrect(c, (lx, yy + 22, lw, 32), 16, (228, 244, 228) if ordered else (255, 232, 228))
            if ordered:
                tick(c, lx + 18, yy + 38, 13, GREEN_D, 1.0, 2.6)
            draw_text(c, lab, lx + (32 if ordered else 12), yy + 44, "Inter-600", 16, GREEN_D if ordered else CORAL)
        if k < 4:
            c.drawLine(24, yy + 78, 876, yy + 78, paint(SOFT, 1, 1.2))
    c.restore()


SALES = [0.42, 0.5, 0.46, 0.6, 0.66, 0.82, 0.94]
DAYS = "MTWTFSS"
SALES_PANEL = (14, 156, 544, 346)
STOCK_PANEL = (572, 156, 314, 346)


def ui_dash(c, r, t, t0, t_sales=None, t_stock=None):
    """Tiles and panels fill from t0. t_sales draws the trend; t_stock refills the low item."""
    ui_begin(c, r)
    ui_bar(c, "Dashboard")
    grow = arrive(t, t0, t0 + 0.6)
    tiles = (("Today's sales", 18450, True, BLUE), ("Bills today", 86, False, BLUE), ("Low stock items", 1, False, CORAL))
    restocked = t_stock is not None and t >= t_stock + 0.5
    for k, (lab, val, rupee, rgb) in enumerate(tiles):
        x = 14 + k * 294
        rrect(c, (x, 58, 284, 88), 10, WHITE)
        rrect(c, (x, 58, 284, 88), 10, LINE, 1, 1.2)
        draw_text(c, lab, x + 16, 86, "Inter-500", 16, MUTED)
        v = int(round(val * grow))
        if k == 2 and restocked:
            v, rgb = 0, GREEN_D
        if rupee:
            money(c, v, x + 16, 130, 34, rgb)
        else:
            draw_text(c, f"{v:,}", x + 16, 130, "Inter-600", 34, rgb)
    # sales
    x, y, w, h = SALES_PANEL
    rrect(c, SALES_PANEL, 10, WHITE)
    rrect(c, SALES_PANEL, 10, LINE, 1, 1.2)
    draw_text(c, "Sales this week", x + 18, y + 34, "Inter-600", 20, INK)
    base = y + h - 44
    pts = []
    for k, v in enumerate(SALES):
        bx = x + 44 + k * 68
        g = arrive(t, t0 + 0.1 + k * 0.05, t0 + 0.55 + k * 0.05)
        bh = 230 * v * g
        last = k == 6
        rrect(c, (bx, base - bh, 44, bh), 7, TEAL if last else (186, 224, 228))
        draw_text(c, DAYS[k], bx + 22, base + 26, "Inter-500", 15, MUTED, align="center")
        pts.append((bx + 22, base - 230 * v - 16))
    if t_sales is not None and t >= t_sales:
        u = travel(t, t_sales, t_sales + 0.7)
        path = skia.Path()
        path.moveTo(*pts[0])
        for p_ in pts[1:]:
            path.lineTo(*p_)
        seg = skia.Path()
        pm = skia.PathMeasure(path, False)
        pm.getSegment(0, pm.getLength() * u, seg, True)
        c.drawPath(seg, stroke(BLUE, 1.0, 4))
        n = int(u * 6.001)
        for k in range(n + 1):
            c.drawCircle(pts[k][0], pts[k][1], 6, paint(WHITE))
            c.drawCircle(pts[k][0], pts[k][1], 6, paint(BLUE, 1, 3))
        tag = ph(t, t_sales + 0.7, t_sales + 0.85)
        if tag > 0:
            tx, ty = pts[6]
            rrect(c, (tx - 104, ty - 20, 86, 34), 8, BLUE, tag)
            money(c, 18450, tx - 61, ty + 4, 17, WHITE, tag, align="center")
    # stock
    x, y, w, h = STOCK_PANEL
    rrect(c, STOCK_PANEL, 10, WHITE)
    rrect(c, STOCK_PANEL, 10, LINE, 1, 1.2)
    draw_text(c, "Stock", x + 18, y + 34, "Inter-600", 20, INK)
    for k, (name, qty, price) in enumerate(ITEMS):
        yy = y + 52 + k * 57
        now = STOCK[k] - qty
        low = k == 3
        fill = now
        if low and t_stock is not None:
            fill = lerp(now, 30, arrive(t, t_stock, t_stock + 0.6))
        ok = not low or restocked
        draw_text(c, name, x + 18, yy + 22, "Inter-600", 16, INK)
        g = arrive(t, t0 + 0.2 + k * 0.05, t0 + 0.6 + k * 0.05)
        rrect(c, (x + 18, yy + 32, 220, 12), 6, SOFT)
        rrect(c, (x + 18, yy + 32, 220 * fill / STOCK_MAX * g, 12), 6, TEAL if not low else (GREEN_D if restocked else CORAL))
        draw_text(c, str(int(round(fill))), x + w - 16, yy + 44, "Inter-600", 19, INK if ok else CORAL, align="right")
    c.restore()


# ---------------------------------------------------------------- devices
def monitor(c, scr, a=1.0, lit=0.0):
    """A desktop monitor around the screen rectangle scr. Returns nothing; draw the screen afterwards."""
    if a <= 0.003:
        return
    x, y, w, h = scr
    k = w / 900
    bz, chin = 28 * k, 96 * k
    body = (x - bz, y - bz, w + 2 * bz, h + 2 * bz + chin)
    # stand
    neck = skia.Path()
    nx, ny = x + w / 2, body[1] + body[3]
    neck.moveTo(nx - 120 * k, ny - 4)
    neck.lineTo(nx + 120 * k, ny - 4)
    neck.lineTo(nx + 140 * k, ny + 120 * k)
    neck.lineTo(nx - 140 * k, ny + 120 * k)
    neck.close()
    soft_shadow(c, (nx - 260 * k, ny + 112 * k, 520 * k, 26 * k), 12 * k, 0.22 * a, 22 * k, 10 * k)
    sh = skia.GradientShader.MakeLinear([skia.Point(0, ny), skia.Point(0, ny + 120 * k)], [col((176, 180, 184), a), col((214, 217, 220), a)])
    c.drawPath(neck, skia.Paint(Shader=sh, AntiAlias=True))
    rrect(c, (nx - 230 * k, ny + 112 * k, 460 * k, 18 * k), 9 * k, (206, 209, 212), a)
    soft_shadow(c, body, 22 * k, 0.24 * a, 34 * k, 22 * k)
    if lit > 0:
        glow(c, x + w / 2, y + h / 2, w * 0.95, TEAL, 0.30 * lit * a)
    rrect(c, body, 20 * k, (206, 208, 210), a)
    rrect(c, (x - bz, y - bz, w + 2 * bz, h + 2 * bz), 18 * k, (26, 28, 32), a)


def laptop(c, scr, a=1.0):
    if a <= 0.003:
        return
    x, y, w, h = scr
    k = w / 860
    bz = 20 * k
    lid = (x - bz, y - bz, w + 2 * bz, h + 2 * bz)
    base = skia.Path()
    by = lid[1] + lid[3]
    base.moveTo(lid[0] - 70 * k, by)
    base.lineTo(lid[0] + lid[2] + 70 * k, by)
    base.lineTo(lid[0] + lid[2] + 52 * k, by + 30 * k)
    base.lineTo(lid[0] - 52 * k, by + 30 * k)
    base.close()
    soft_shadow(c, (lid[0] - 60 * k, by + 8 * k, lid[2] + 120 * k, 30 * k), 14 * k, 0.26 * a, 30 * k, 16 * k)
    soft_shadow(c, lid, 22 * k, 0.2 * a, 34 * k, 16 * k)
    rrect(c, lid, 22 * k, (28, 30, 34), a)
    sh = skia.GradientShader.MakeLinear([skia.Point(0, by), skia.Point(0, by + 30 * k)], [col((222, 225, 228), a), col((178, 182, 186), a)])
    c.drawPath(base, skia.Paint(Shader=sh, AntiAlias=True))
    rrect(c, (x + w / 2 - 80 * k, by, 160 * k, 9 * k), 4 * k, (160, 164, 168), a)


# ================================================================= SCENE 1 · 0–4 s · the manual counter
S1 = "s1-counter.png"
REG = [(5, 760, 300, 300), (322, 464, 200, 200), (440, 690, 328, 328)]   # source squares: bills, shelves, registers
REG_T = [2.0, 2.5, 3.0]
T1A, T1B = 3.6, 4.1                                                     # lift-out


def cam1(t):
    img = photo(S1)
    s0, ox, oy = cover(img)
    fx, fy = 150, 950
    p = arrive(t, 0.0, 0.95)
    zoom = math.exp(lerp(math.log(2.3), 0.0, p)) * (1 + 0.045 * ph(t, 0.6, 4.2))
    ax = lerp(430, fx * s0 + ox, p)
    ay = lerp(1150, fy * s0 + oy, p)
    s = s0 * zoom
    tx, ty = ax - fx * s, ay - fy * s
    # never show past the photo's edges
    tx = min(0.0, max(W - img.width() * s, tx))
    ty = min(0.0, max(H - img.height() * s, ty))
    return s, tx, ty


CARD_X, CARD_W, CARD_H = 70, 940, 300
CARD_Y = [600, 925, 1250]


def card_rect(k):
    return (CARD_X, CARD_Y[k], CARD_W, CARD_H)


def slot_rect(k):
    return (CARD_X + 20, CARD_Y[k] + 20, 260, 260)


PROBLEMS = [("SLOW BILLING", "clock"), ("STOCK CONFUSION", "boxes"), ("MANUAL ACCOUNTS", "ledger")]


@lru_cache(None)
def problem_image(k):
    if k == 0:
        return crop(S1, *REG[0])
    name = "p-stock.jpg" if k == 1 else "p-accounts.jpg"
    img = photo(name)
    side = img.height()
    off = (img.width() - side) * (0.5 if k == 1 else 0.62)
    return crop(name, off, 0, side, side)


def frame_trace(c, r, u, a, rgb=CORAL, width=6, rad=20):
    if u <= 0 or a <= 0.003:
        return
    path = skia.Path()
    path.addRRect(skia.RRect.MakeRectXY(R(*r), rad, rad))
    seg = skia.Path()
    pm = skia.PathMeasure(path, True)
    pm.getSegment(0, pm.getLength() * min(1.0, u), seg, True)
    c.drawPath(seg, stroke(rgb, a, width))


def scene1(c, t):
    if t >= T1B + 0.2:
        return
    cam = cam1(t)
    out = ph(t, T1A, T1A + 0.32)
    draw_photo(c, photo(S1), cam, 1.0, blur=18 * out, gain=1.1)
    scrim_top(c, ph(t, 0.15, 0.5) * (1 - out), 560, 860)
    reveal(c, "STILL MANAGING", 540, 318, t, 0.4, 3.45, 104, BLUE)
    reveal(c, "YOUR SHOP", 540, 432, t, 0.7, 3.5, 104, BLUE)
    reveal(c, "MANUALLY?", 540, 578, t, 1.05, 3.55, 136, CORAL, pop=True)
    mw = text_w("MANUALLY?", HEAD, 136)
    swipe(c, 540 - mw / 2 + 6, 540 + mw / 2 - 6, 610, t, 1.45, 3.5, CORAL, 10)
    for k in range(3):
        if t < REG_T[k] or t >= T1A:
            continue
        r = to_screen(cam, REG[k])
        r = (max(14, r[0]), r[1], min(W - 14, r[0] + r[2]) - max(14, r[0]), r[3])
        u = travel(t, REG_T[k], REG_T[k] + 0.32)
        c.drawRRect(skia.RRect.MakeRectXY(R(*r), 20, 20), paint(CORAL, 0.16 * (1 - ph(t, REG_T[k], REG_T[k] + 0.45))))
        frame_trace(c, r, u, 1.0)


# ================================================================= SCENE 2 · 4–8 s · three problems
T2A = 7.72   # bands begin
WARN_T = [4.85, 5.0, 5.15]


def scene2(c, t):
    """Light stage, three cards. Called inside band clips during the hand-off to scene 3."""
    if not T1A <= t < T2A + 0.55:
        return
    bg_light(c, t, ph(t, T1A + 0.02, T1A + 0.34))
    cam = cam1(min(t, T1B))
    move = travel(t, T1A, T1B)
    for k in range(3):
        cr, sr = card_rect(k), slot_rect(k)
        tb = WARN_T[k]
        c.save()
        if t >= tb:
            c.translate(7 * math.sin(46 * (t - tb)) * math.exp(-(t - tb) * 7), 0)
        body = ph(t, 3.92, 4.08)
        if body > 0:
            wgrow = arrive(t, 3.92, 4.3)
            r = (cr[0], cr[1], lerp(300, cr[2], wgrow), cr[3])
            soft_shadow(c, r, 28, 0.16 * body)
            rrect(c, r, 28, WHITE, body)
        src = to_screen(cam, REG[k])
        r = lerp_r(src, sr, move)
        img = crop(S1, *REG[k]) if (k == 0 or t < 3.86) else problem_image(k)
        image_in(c, img, r, lerp(20, 22, move), 1.0, zoom=1.0 + 0.05 * ph(t, T1B, 8.0))
        fa = 1 - ph(t, 4.25, 4.6)
        frame_trace(c, r, 1.0, fa, width=lerp(6, 5, move))
        # label
        label, kind = PROBLEMS[k]
        tt = 4.12 + k * 0.14
        la = ph(t, tt, tt + 0.1)
        if la > 0:
            x0 = cr[0] + 320
            q = arrive(t, tt, tt + 0.3)
            c.drawCircle(x0 + 50, cr[1] + 92, 50 * (0.6 + 0.4 * q), paint((255, 233, 229), la))
            icon(c, kind, x0 + 50, cr[1] + 92, 27, CORAL, la, 4.6)
            size = min(fit(lab_, 64, 580) for lab_, _ in PROBLEMS)
            reveal(c, label, x0, cr[1] + 218, t, tt, None, size, BLUE, align="left")
            swipe(c, x0 + 3, x0 + 120, cr[1] + 252, t, tt + 0.2, None, CORAL, 7)
        if t >= tb:
            q = settle(t, tb, tb + 0.4)
            bx, by = cr[0] + cr[2] - 74, cr[1] + 74
            c.drawCircle(bx, by, 34 * q, paint(CORAL))
            c.drawLine(bx, by - 16 * q, bx, by + 4 * q, stroke(WHITE, 1.0, 6.5))
            c.drawCircle(bx, by + 17 * q, 4.2 * q, paint(WHITE))
        c.restore()
    reveal(c, "YOUR BUSINESS", 540, 310, t, 5.0, None, 84, BLUE)
    reveal(c, "DESERVES", 540, 404, t, 5.25, None, 84, BLUE)
    reveal(c, "SOMETHING BETTER.", 540, 504, t, 5.6, None, 88, TEAL, pop=True)
    bw = text_w("SOMETHING BETTER.", HEAD, 88)
    if t >= 6.2:
        u = travel(t, 6.2, 6.6)
        sh = skia.GradientShader.MakeLinear([skia.Point(540 - bw / 2, 0), skia.Point(540 + bw / 2, 0)], [col(TEAL), col(GREEN)])
        p = skia.Paint(Shader=sh, AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=9)
        p.setStrokeCap(skia.Paint.kRound_Cap)
        c.drawLine(540 - bw / 2 + 4, 534, 540 - bw / 2 + 4 + (bw - 8) * u, 534, p)
    # the problems dim, one after another, as the promise lands
    for k in range(3):
        d = ph(t, 6.5 + k * 0.25, 6.75 + k * 0.25)
        if d > 0:
            rrect(c, card_rect(k), 28, GREY, 0.62 * d)


BANDS = [(0, 590, -1, 0.0), (590, 325, 1, 0.05), (915, 325, -1, 0.1), (1240, 680, 1, 0.15)]


def scene2_layer(c, t):
    if t < T2A:
        scene2(c, t)
        return
    for y0, hh, d, lag in BANDS:
        p = ph(t, T2A + lag, T2A + lag + 0.36)
        if p >= 1:
            continue
        c.save()
        c.clipRect(R(0, y0, W, hh))
        c.translate(d * W * 1.04 * p ** 2.2, 0)
        scene2(c, t)
        c.restore()


# ================================================================= SCENE 3 · 8–13 s · the modern counter
S3 = "s3-modern.png"
SCREEN_SRC = (121, 639, 387, 221)        # the monitor's screen inside the photograph
SCR4 = (90, 700, 900, 514)               # where the screen is once the film is inside scene 4
WAKE_T, PUSH_A, PUSH_B = 9.0, 11.2, 13.0
PRINT_T = 11.0
SCANNER_SRC = (458, 872)


def cam3(t):
    img = photo(S3)
    s0, ox, oy = cover(img)
    fx, fy = SCREEN_SRC[0] + SCREEN_SRC[2] / 2, SCREEN_SRC[1] + SCREEN_SRC[3] / 2
    z1 = 1.0 + 0.07 * ph(t, 7.7, PUSH_A)
    z2 = SCR4[2] / (SCREEN_SRC[2] * s0)
    p = travel(t, PUSH_A, PUSH_B)
    zoom = math.exp(lerp(math.log(z1), math.log(z2), p))
    ax = lerp(fx * s0 + ox, SCR4[0] + SCR4[2] / 2, p)
    ay = lerp(fy * s0 + oy + 30, SCR4[1] + SCR4[3] / 2, p)
    s = s0 * zoom
    return s, ax - fx * s, ay - fy * s


def screen_rect(t):
    return SCR4 if t >= PUSH_B else to_screen(cam3(t), SCREEN_SRC)


def scene3(c, t):
    if not T2A <= t < PUSH_B + 0.02:
        return
    cam = cam3(t)
    leave = ph(t, PUSH_B - 0.3, PUSH_B)
    draw_photo(c, photo(S3), cam, 1.0, blur=14 * leave)
    scr = to_screen(cam, SCREEN_SRC)
    wake = ph(t, WAKE_T, WAKE_T + 0.25)
    if wake > 0:
        g = (1 - ph(t, WAKE_T, WAKE_T + 1.2)) * 0.5 + 0.12
        glow(c, scr[0] + scr[2] / 2, scr[1] + scr[3] / 2, scr[2] * 1.05, TEAL, g * wake * (1 - leave))
        c.saveLayerAlpha(R(*scr), int(255 * wake))
        ui_billing(c, scr, t)
        c.restore()
        fl = 1 - ph(t, WAKE_T, WAKE_T + 0.3)
        if fl > 0:
            c.drawRect(R(*scr), paint(WHITE, 0.55 * fl))
    for tt in ROW_T[:3]:   # the scanner reads
        f = 1 - ph(t, tt - 0.03, tt + 0.32)
        if 0 < f < 1:
            sx, sy = to_screen(cam, (SCANNER_SRC[0], SCANNER_SRC[1], 0, 0))[:2]
            glow(c, sx, sy, 90, CORAL, 0.7 * f)
            c.drawLine(sx - 70, sy + 4, sx + 20, sy + 4, stroke((255, 80, 70), 0.9 * f, 3))
    if t >= PRINT_T:   # the receipt printer answers the last scan
        f = 1 - ph(t, PRINT_T, PRINT_T + 0.6)
        if f > 0:
            px, py = to_screen(cam, (648, 940, 0, 0))[:2]
            glow(c, px, py, 150, TEAL, 0.55 * f)
    scrim_top(c, 0.9 * ph(t, 8.1, 8.5) * (1 - ph(t, 11.75, 12.1)), 420, 700)
    reveal(c, "INTRODUCING", 540, 262, t, 8.3, 11.75, 44, TEAL, name="Inter-600")
    reveal(c, "SMART BILLING", 540, 372, t, 8.5, 11.8, 100, BLUE)
    reveal(c, "SOFTWARE", 540, 482, t, 8.75, 11.85, 100, BLUE)
    reveal_parts(c, [("BY ", MUTED), ("IYANEXT", TEAL)], 540, 576, t, 10.0, 11.9, 60)


# ================================================================= SCENE 4 · 13–19 s · the software
T4A, T4B = 18.8, 19.22     # monitors become cards
INV_SLIDE, DASH_T = 15.0, 17.0
MAIN_B = (190, 640, 700, 400)
SIDE_L = (62, 1250, 452, 258)
SIDE_R = (566, 1250, 452, 258)


def main_rect(t):
    r = screen_rect(t)
    if t >= DASH_T:
        r = lerp_r(SCR4, MAIN_B, travel(t, DASH_T, DASH_T + 0.5))
    if t >= PUSH_B:
        bob = 6 * math.sin((t - PUSH_B) * 1.6)
        r = (r[0], r[1] + bob, r[2], r[3])
    return r


def scene4(c, t):
    if not PUSH_B - 0.3 <= t < T4B + 0.05:
        return
    a_in = ph(t, PUSH_B - 0.3, PUSH_B)
    bg_light(c, t, a_in)
    gone = ph(t, T4A, T4A + 0.2)        # devices dissolve as the cards take over
    a = ph(t, PUSH_B - 0.3, PUSH_B - 0.22) * (1 - gone)
    r = main_rect(t)
    glow(c, r[0] + r[2] / 2, r[1] + r[3] / 2, r[2] * 0.9, TEAL, 0.16 * a)
    # side monitors arrive for "smart business management"
    for k, (side, tt) in enumerate(((SIDE_L, DASH_T + 0.12), (SIDE_R, DASH_T + 0.26))):
        if t < tt:
            continue
        q = settle(t, tt, tt + 0.5)
        sa = ph(t, tt, tt + 0.12) * (1 - gone)
        sr = (side[0], side[1] + (1 - q) * 260 + 5 * math.sin(t * 1.5 + k * 2), side[2], side[3])
        monitor(c, sr, sa)
        c.saveLayerAlpha(R(*sr), int(255 * sa))
        (ui_billing if k == 0 else ui_inventory)(c, sr, 16.9)
        c.restore()
    monitor(c, r, a, lit=1 - ph(t, 13.0, 14.0))
    if a > 0:
        c.saveLayerAlpha(R(*r), int(255 * a))
        c.clipRect(R(*r), True)
        if t < INV_SLIDE:
            ui_billing(c, r, t)
        elif t < DASH_T:
            p = travel(t, INV_SLIDE, INV_SLIDE + 0.34)
            if p < 1:
                ui_billing(c, (r[0] - r[2] * p, r[1], r[2], r[3]), t)
            ui_inventory(c, (r[0] + r[2] * (1 - p), r[1], r[2], r[3]), t)
        else:
            p = travel(t, DASH_T, DASH_T + 0.34)
            if p < 1:
                ui_inventory(c, (r[0] - r[2] * p, r[1], r[2], r[3]), t)
            ui_dash(c, (r[0] + r[2] * (1 - p), r[1], r[2], r[3]), t, DASH_T + 0.3, t_sales=DASH_T + 0.9)
        c.restore()
    # payment lands: a soft green pulse on the screen
    pulse = 1 - ph(t, PAID_T, PAID_T + 0.7)
    if 0 < pulse < 1:
        glow(c, r[0] + r[2] * 0.82, r[1] + r[3] * 0.77, 260, GREEN, 0.5 * pulse)
    reveal_parts(c, [("FAST ", TEAL), ("BILLING", BLUE)], 540, 400, t, 13.12, 14.86, fit("FAST BILLING", 112, 900))
    reveal_parts(c, [("EASY ", TEAL), ("INVENTORY", BLUE)], 540, 400, t, 15.06, 16.86, fit("EASY INVENTORY", 112, 900))
    reveal(c, "SMART BUSINESS", 540, 340, t, 17.06, 18.62, fit("SMART BUSINESS", 104, 900), BLUE)
    reveal(c, "MANAGEMENT", 540, 448, t, 17.24, 18.66, fit("SMART BUSINESS", 104, 900), TEAL)


# ================================================================= SCENE 5 · 19–25 s · one solution, three kinds of shop
T5A = 24.72
SOLUTIONS = [
    ("Small Stores", "Offline Billing Software", "store"),
    ("Supermarkets", "Advanced POS Billing", "cart"),
    ("Medical Shops", "Pharmacy Billing Solutions", "plus"),
]
PICK_T = [20.5, 21.25, 22.0]
JOIN_T = 22.65


@lru_cache(None)
def solution_image(k):
    if k == 0:
        s = skia.Surface(620, 490)   # the modern counter with the billing screen on
        c = s.getCanvas()
        c.translate(-110, -560)
        c.drawImage(photo(S3), 0, 0)
        ui_billing(c, SCREEN_SRC, 16.9)
        return s.makeImageSnapshot()
    if k == 1:
        return crop("c-supermarket.png", 150, 60, 900, 712)
    return crop("c-pharmacy.png", 420, 300, 700, 553)


def scene5(c, t):
    if not T4A <= t < T5A + 0.6:
        return
    move = travel(t, T4A, T4B)
    starts = [main_rect(T4A), SIDE_L, SIDE_R]
    for k in range(3):
        cr = card_rect(k)
        out = ph(t, T5A + k * 0.07, T5A + k * 0.07 + 0.34)
        if out >= 1:
            continue
        r = lerp_r(pad(starts[k], 20), cr, move)
        r = (r[0] + (-1 if k % 2 == 0 else 1) * W * 1.05 * out ** 2.2, r[1], r[2], r[3])
        a = ph(t, T4A + 0.05, T4A + 0.22)
        pick = ph(t, PICK_T[k], PICK_T[k] + 0.14) * (1 - ph(t, PICK_T[k] + 0.6, PICK_T[k] + 0.8))
        r = pad(r, 9 * pick)
        soft_shadow(c, r, 28, (0.16 + 0.1 * pick) * a)
        rrect(c, r, 28, WHITE, a)
        ia = ph(t, T4A + 0.08, T4A + 0.25)
        ir = (r[0], r[1], 380 * r[2] / CARD_W, r[3])
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(R(*r), 28, 28), True)
        image_in(c, solution_image(k), ir, 0, ia, zoom=1.0 + 0.07 * ph(t, T4B, T5A))
        c.restore()
        if pick > 0:
            c.drawRRect(skia.RRect.MakeRectXY(R(*r), 28, 28), stroke(TEAL, pick, 6))
        title, sub, kind = SOLUTIONS[k]
        tt = T4B + 0.02 + k * 0.16
        x0 = r[0] + 380 + 40
        la = ph(t, tt, tt + 0.1) * (1 - out)
        if la > 0:
            c.drawCircle(x0 + 34, r[1] + 70, 34, paint((225, 244, 245), la))
            icon(c, kind, x0 + 34, r[1] + 70, 19, TEAL, la, 3.6)
            reveal(c, title, x0, r[1] + 182, t, tt, None, fit(title, 64, 480), BLUE, align="left")
            reveal(c, sub, x0, r[1] + 240, t, tt + 0.1, None, fit(sub, 36, 480, "Inter-600"), TEAL, name="Inter-600", align="left")
            done = ph(t, PICK_T[k] + 0.05, PICK_T[k] + 0.2)
            if done > 0:
                q = settle(t, PICK_T[k] + 0.05, PICK_T[k] + 0.4)
                c.drawCircle(r[0] + r[2] - 58, r[1] + 70, 26 * q, paint(GREEN, done))
                tick(c, r[0] + r[2] - 58, r[1] + 70, 24 * q, WHITE, done, 4)
    if JOIN_T <= t < T5A:
        u = travel(t, JOIN_T, JOIN_T + 0.5)
        x = CARD_X + CARD_W - 58
        y0, y1 = CARD_Y[0] + 70, CARD_Y[2] + 70
        sh = skia.GradientShader.MakeLinear([skia.Point(x, y0), skia.Point(x, y1)], [col(GREEN), col(TEAL)])
        p = skia.Paint(Shader=sh, AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=7)
        p.setStrokeCap(skia.Paint.kRound_Cap)
        c.drawLine(x, y0, x, y0 + (y1 - y0) * u, p)
        for k in range(3):
            cy = CARD_Y[k] + 70
            if y0 + (y1 - y0) * u >= cy - 1:
                c.drawCircle(x, cy, 26, paint(GREEN))
                tick(c, x, cy, 24, WHITE, 1.0, 4)
            g = ph(t, JOIN_T + 0.65 + k * 0.12, JOIN_T + 1.3 + k * 0.12)
            if 0 < g < 1:
                cr = card_rect(k)
                c.save()
                c.clipRRect(skia.RRect.MakeRectXY(R(*cr), 28, 28), True)
                gx = cr[0] - 260 + (cr[2] + 520) * g
                sh = skia.GradientShader.MakeLinear([skia.Point(gx - 130, 0), skia.Point(gx + 130, 0)],
                                                    [col(WHITE, 0.0), col(WHITE, 0.75), col(WHITE, 0.0)])
                c.save()
                c.skew(-0.35, 0)
                c.drawRect(R(gx - 130 + 0.35 * cr[1], cr[1], 260, cr[3] + 60), skia.Paint(Shader=sh))
                c.restore()
                c.restore()
                c.drawRRect(skia.RRect.MakeRectXY(R(*cr), 28, 28), stroke(TEAL, math.sin(math.pi * g) * 0.9, 5))
    reveal(c, "ONE SMART SOLUTION.", 540, 330, t, 19.5, 24.5, fit("ONE SMART SOLUTION.", 86, 940), BLUE)
    reveal(c, "MULTIPLE", 540, 432, t, 20.3, 24.55, 86, TEAL)
    reveal(c, "BUSINESS NEEDS.", 540, 528, t, 20.5, 24.6, 86, TEAL)


# ================================================================= SCENE 6 · 25–30 s · the dashboard on a laptop
LAP = (110, 760, 860, 491)
SALES_T, STOCK_T, T6A = 26.75, 28.3, 29.7


def lap_cam(t):
    """(zoom, focus in laptop-screen logical px, where that focus sits on the frame)."""
    whole = (1.0, (UW / 2, UH / 2), (540, LAP[1] + LAP[3] / 2))
    sx, sy, sw, sh = SALES_PANEL
    sales = (1.86, (sx + sw / 2, sy + sh / 2), (540, 1110))
    kx, ky, kw, kh = STOCK_PANEL
    stock = (2.55, (kx + kw / 2 - 10, ky + kh / 2), (540, 1110))
    keys = [(SALES_T - 0.05, whole), (SALES_T + 0.5, sales), (STOCK_T - 0.05, sales), (STOCK_T + 0.5, stock),
            (T6A - 0.12, stock), (T6A + 0.3, whole)]
    cur = whole
    for (ta, a_), (tb, b_) in zip(keys[::2], keys[1::2]):
        if t >= tb:
            cur = b_
        elif t > ta:
            p = travel(t, ta, tb)
            return (math.exp(lerp(math.log(a_[0]), math.log(b_[0]), p)),
                    (lerp(a_[1][0], b_[1][0], p), lerp(a_[1][1], b_[1][1], p)),
                    (lerp(a_[2][0], b_[2][0], p), lerp(a_[2][1], b_[2][1], p)))
    return cur


def scene6(c, t):
    if not T5A <= t < 30.3:
        return
    rise = settle(t, T5A + 0.42, T5A + 1.0)
    a = ph(t, T5A + 0.44, T5A + 0.56)
    zoom, (fx, fy), (ax, ay) = lap_cam(t)
    k = LAP[2] / UW
    c.save()
    c.translate(0, (1 - rise) * 420)
    # camera: the focus point (in screen-logical px) lands on (ax, ay)
    px, py = LAP[0] + fx * k, LAP[1] + fy * k
    c.translate(ax, ay)
    c.scale(zoom, zoom)
    c.translate(-px, -py)
    glow(c, 540, LAP[1] + LAP[3] / 2, 640, TEAL, 0.17 * a)
    laptop(c, LAP, a)
    c.saveLayerAlpha(R(*LAP), int(255 * a))
    ui_dash(c, LAP, t, T5A + 0.72, t_sales=SALES_T + 0.35, t_stock=STOCK_T + 0.45)
    c.restore()
    c.restore()
    scrim_top(c, ph(t, SALES_T, SALES_T + 0.3) * (1 - ph(t, T6A, T6A + 0.2)), 560, 660)
    scrim_top(c, ph(t, STOCK_T, STOCK_T + 0.3) * (1 - ph(t, T6A, T6A + 0.2)), 640, 730)
    size = fit("MANAGE YOUR BUSINESS", 92, 940)
    for (verb, rest, a_, b_) in (("MANAGE ", "YOUR BUSINESS", 25.2, SALES_T - 0.12),
                                 ("TRACK ", "YOUR SALES", SALES_T + 0.08, STOCK_T - 0.12),
                                 ("CONTROL ", "YOUR STOCK", STOCK_T + 0.08, T6A - 0.05)):
        reveal_parts(c, [(verb, TEAL), (rest, BLUE)], 540, 400, t, a_, b_, size)


# ================================================================= SCENE 7 · 30–35 s · the name
PANEL_Y = 930
LOGO_SRC = (94, 202, 1362, 424)   # the site's crop of the logo file (mark and wordmark)
LOGO = (540 - 430, 214, 860, 860 * 424 / 1362)
CONTACTS = [("phone", "CALL", "+91 9790380280 / 7540055280", 32.0), ("mail", "EMAIL", "hello@iyanext.com", 32.18),
            ("globe", "WEBSITE", "iyanext.com", 32.36)]


@lru_cache(None)
def logo_image():
    d = skia.SVGDOM.MakeFromStream(skia.Stream.MakeFromFile(str(ROOT / "assets/iyanext-logo.svg")))
    k = 2.0
    d.setContainerSize(skia.Size(1536, 1024))
    s = skia.Surface(int(1536 * k), int(1024 * k))
    c = s.getCanvas()
    c.clear(skia.Color4f(0, 0, 0, 0))
    c.scale(k, k)
    d.render(c)
    x, y, w, h = LOGO_SRC
    return s.makeImageSnapshot().makeSubset(skia.IRect.MakeXYWH(int(x * k), int(y * k), int(w * k), int(h * k)))


def panel_top(t):
    """The blue curtain rises over the laptop, then settles into the lower panel."""
    if t < 30.0:
        return lerp(H + 80, -80, travel(t, T6A, 30.0))
    return lerp(-80, PANEL_Y, arrive(t, 30.0, 30.55))


def scene7(c, t):
    if t < T6A:
        return
    top = panel_top(t)
    if t >= 30.0:
        c.drawRect(R(0, 0, W, H), paint(WHITE))
        sh = skia.GradientShader.MakeRadial(skia.Point(540, 420), 900, [col((232, 244, 246), 1.0), col(WHITE, 0.0)])
        c.drawRect(R(0, 0, W, PANEL_Y + 80), skia.Paint(Shader=sh))
        # logo: a wipe with a small settle
        la = ph(t, 30.12, 30.24)
        if la > 0:
            u = arrive(t, 30.12, 30.7)
            q = 1 + 0.05 * (1 - arrive(t, 30.12, 30.8))
            x, y, w, h = LOGO
            c.save()
            c.translate(x + w / 2, y + h / 2)
            c.scale(q, q)
            c.translate(-(x + w / 2), -(y + h / 2))
            c.clipRect(R(x - 20, y - 20, (w + 40) * u, h + 40))
            g = ph(t, 31.55, 32.25)
            if 0 < g < 1:
                c.saveLayer(R(x - 20, y - 20, w + 40, h + 40))
            c.drawImageRect(logo_image(), R(*LOGO), LIN, skia.Paint(Alphaf=la, AntiAlias=True))
            if 0 < g < 1:
                gx = x - 200 + (w + 400) * g
                sh = skia.GradientShader.MakeLinear([skia.Point(gx - 90, y), skia.Point(gx + 90, y + 60)],
                                                    [col(WHITE, 0.0), col(WHITE, 0.85), col(WHITE, 0.0)])
                c.drawRect(R(x - 20, y - 20, w + 40, h + 40), skia.Paint(Shader=sh, BlendMode=skia.BlendMode.kSrcATop))
                c.restore()
            c.restore()
        reveal(c, "YOUR BUSINESS.", 540, 610, t, 30.85, None, 82, BLUE)
        reveal(c, "OUR TECHNOLOGY.", 540, 706, t, 31.1, None, 82, TEAL)
        s = "Customised Software Solutions"
        sa = ph(t, 31.55, 31.7)
        if sa > 0:
            sw = text_w(s, "Inter-600", 38)
            q = arrive(t, 31.55, 31.85)
            c.drawLine(540 - 60 * q, 770, 540 + 60 * q, 770, stroke(GREEN, sa, 6))
            draw_text(c, s, 540 - sw / 2, 836 + (1 - q) * 14, "Inter-600", 38, MUTED, sa)
    # the blue panel
    path = skia.Path()
    path.addRRect(skia.RRect.MakeRectXY(R(0, top, W, H - top + 120), 64, 64))
    sh = skia.GradientShader.MakeLinear([skia.Point(0, top), skia.Point(W, H)], [col(BLUE), col((0, 58, 88))])
    c.drawPath(path, skia.Paint(Shader=sh, AntiAlias=True))
    if t < 30.0:
        return
    for k, (kind, label, value, tt) in enumerate(CONTACTS):
        ra = ph(t, tt, tt + 0.12)
        if ra <= 0:
            continue
        q = arrive(t, tt, tt + 0.3)
        y = PANEL_Y + 66 + k * 138 + (1 - q) * 22
        c.drawCircle(124, y + 40, 44, paint(TEAL, ra))
        icon(c, kind, 124, y + 40, 23, WHITE, ra, 3.8)
        draw_text(c, label, 198, y + 14, "Inter-600", 24, GREEN, ra)
        draw_text(c, value, 198, y + 70, "Inter-600", 48 if kind != "phone" else 45, WHITE, ra)
    reveal(c, "LET'S GROW YOUR", 540, PANEL_Y + 524, t, 33.0, None, 78, WHITE)
    reveal(c, "BUSINESS TOGETHER.", 540, PANEL_Y + 616, t, 33.18, None, 78, GREEN)


# ================================================================= the film
_buf = np.zeros((H, W, 4), np.uint8)
_surf = skia.Surface(_buf)


def scene(t, frame=None):
    c = _surf.getCanvas()
    c.clear(col(WHITE))
    if PUSH_B <= t < 30.05:
        bg_light(c, t)        # one light stage under scenes 4, 5 and 6
    scene3(c, t)
    scene1(c, t)
    scene2_layer(c, t)
    scene4(c, t)
    scene5(c, t)
    scene6(c, t)
    scene7(c, t)
    c.flush()
    return _buf[:, :, :3].copy()


FAST = [(0.0, 1.0), (T1A, 0.6), (T2A, 0.6), (PUSH_A + 0.6, 1.25), (INV_SLIDE, 0.4), (DASH_T, 0.6), (T4A, 0.5),
        (T5A, 0.7), (SALES_T - 0.05, 0.6), (STOCK_T - 0.05, 0.6), (T6A - 0.12, 0.95)]


def samples(t):
    return 3 if any(a <= t < a + d for a, d in FAST) else 1


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "picture"
    work = HERE / "work"
    work.mkdir(exist_ok=True)
    if cmd == "still":
        for s_ in sys.argv[2:]:
            t = float(s_)
            img = scene(t, round(t * FPS))
            skia.Image.fromarray(np.dstack([img, np.full(img.shape[:2], 255, np.uint8)])).save(str(work / f"still-{t:05.2f}.png"))
    else:
        out = work / "picture.mp4"
        st.render(scene, str(out), SECONDS, width=W, height=H, fps=FPS, samples=samples, threads=6,
                  cache=str(work / "parts"), chunk=240, inputs=[__file__], revision="v1")
        print(out)
