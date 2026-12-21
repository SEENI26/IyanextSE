"""IYANEXT company introduction, vertical 9:16 for Reels. 1080x1920, 60 fps, 40 s.

Same script, timing and score as film2.py (landscape), recomposed for a phone screen:
two-line headlines, cards stacked vertically, larger interface type, everything kept inside the area
Instagram leaves clear (roughly y 220-1560; the right edge holds the like/comment buttons).

Rebuild:  ~/.local/share/skill-envs/media/bin/python film3.py [picture|still SECONDS...]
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
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(Path.home() / ".claude/skills/cinetic-studio/scripts"))
import stage as st  # noqa: E402
from film import (  # noqa: E402
    CYAN, CYAN_L, ELECTRIC, GREEN, ICE, NAVY, NAVY_BG, RED, WHITE, R, Selection, arrive, col,
    draw_logo, draw_text, fade, lerp, lerp_r, line_piece, pad, paint, ph, rrect, sel_draw, settle,
    shadow, text_w, tick, travel,
)
from film2 import BILL, ITEM, PRICE, STOCK, PRODUCTS, MSGS, TABS, SITES, AUDIENCE, CHECKS, MOVES, money, bag_icon  # noqa: E402

W, H, FPS, SECONDS = 1080, 1920, 60, 40.0
HEAD_F = "SpaceGrotesk-600"
MUTED = (74, 93, 126)
LINE = (227, 235, 247)
SOFT = (201, 214, 234)
CARD = (60, 500, 960, 1020)  # the shared stage for every product scene


# ---------------------------------------------------------------- background (portrait)
@lru_cache(None)
def background():
    s = skia.Surface(W, H)
    c = s.getCanvas()
    c.clear(col(NAVY_BG))
    glow = skia.GradientShader.MakeRadial(skia.Point(540, 1000), 1200, [col((18, 70, 150), 0.55), col(NAVY_BG, 0.0)])
    c.drawRect(R(0, 0, W, H), skia.Paint(Shader=glow))
    grid = paint(CYAN_L, 0.045, 1)
    for x in range(0, W + 1, 60):
        c.drawLine(x + 0.5, 0, x + 0.5, H, grid)
    for y in range(0, H + 1, 60):
        c.drawLine(0, y + 0.5, W, y + 0.5, grid)
    vign = skia.GradientShader.MakeRadial(skia.Point(540, 960), 1300, [col(NAVY_BG, 0.0), col((0, 8, 22), 0.75)], [0.55, 1.0])
    c.drawRect(R(0, 0, W, H), skia.Paint(Shader=vign))
    return s.makeImageSnapshot()


# ---------------------------------------------------------------- helpers
def headline(c, lines, t, a, b, y=330, size=70, gap=1.14, rgbs=None):
    for k, s in enumerate(lines):
        rgb = rgbs[k] if rgbs else WHITE
        line_piece(c, s, 540 - text_w(s, HEAD_F, size) / 2, y + k * size * gap, t, a + 0.08 * k, b,
                   size=size, name=HEAD_F, rgb=rgb)


def example_pill(c, x_right, y, a):
    ew = text_w("Example", "Inter-600", 22) + 30
    rrect(c, (x_right - ew, y, ew, 40), 20, (245, 248, 254), a)
    rrect(c, (x_right - ew, y, ew, 40), 20, (210, 223, 242), a, 1.4)
    draw_text(c, "Example", x_right - ew / 2, y + 28, "Inter-600", 22, MUTED, a, align="center")


def card(c, r, a, rad=28):
    shadow(c, r, rad, 0.45 * a)
    rrect(c, r, rad, WHITE, a)


def chip(c, x, y, s, a, size=28):
    w = text_w(s, "Inter-600", size) + 40
    h = size + 26
    rrect(c, (x, y, w, h), h / 2, (227, 238, 255), a)
    rrect(c, (x, y, w, h), h / 2, ELECTRIC, a, 1.6)
    draw_text(c, s, x + 20, y + h / 2 + size * 0.36, "Inter-600", size, ELECTRIC, a)
    return w


def enter(c, t, t0):
    """Shared card entrance: a short rise."""
    c.translate(0, (1 - settle(t, t0, t0 + 0.32)) * 60)


# ================================================================= 0–3 s · the question
def question(c, t):
    if t >= 3.2:
        return
    size = 92
    lines = [("Is your business", 0.1, WHITE), ("ready for", 0.45, WHITE), ("digital growth?", 0.8, CYAN_L)]
    for k, (s, tt, rgb) in enumerate(lines):
        line_piece(c, s, 540 - text_w(s, HEAD_F, size) / 2, 860 + k * 112, t, tt, 2.75, size=size, name=HEAD_F, rgb=rgb)
    gw = text_w("digital growth?", HEAD_F, size)
    u = travel(t, 1.25, 1.75) * (1 - ph(t, 2.75, 2.9))
    if u > 0:
        p = paint(CYAN, 1.0, 7)
        p.setStrokeCap(skia.Paint.kRound_Cap)
        c.drawLine(540 - gw / 2, 1112 + 30, 540 - gw / 2 + gw * u, 1112 + 30, p)


# ================================================================= 3–6 s · welcome
LOGO = (540 - 450, 760, 900, 900 * 424 / 1362)
OPEN_SEL = Selection(keys=[(3.2, (538, 900, 4, 4), 0.01, None), (3.2, pad(LOGO, 26), 0.34, None)], visible=[(3.2, 4.4)])


def welcome(c, t):
    if not 2.9 <= t < 6.3:
        return
    a = 1 - ph(t, 5.8, 6.0)
    line_piece(c, "Welcome to", 540 - text_w("Welcome to", "Inter-500", 46) / 2, 700, t, 3.0, 5.8, size=46, name="Inter-500", rgb=ICE, rise=14)
    sel = OPEN_SEL.rect(t)[0]
    if sel is not None:
        c.save()
        c.clipRect(R(*sel), True)
        draw_logo(c, LOGO, a * ph(t, 3.2, 3.3))
        c.restore()
    size = 76
    line_piece(c, "Your Business.", 540 - text_w("Your Business.", HEAD_F, size) / 2, 1180, t, 3.9, 5.8, size=size, name=HEAD_F)
    line_piece(c, "Our Technology.", 540 - text_w("Our Technology.", HEAD_F, size) / 2, 1270, t, 4.25, 5.8, size=size, name=HEAD_F, rgb=CYAN_L)


# ================================================================= 6–10 s · offline billing
def bill_row_rect(k):
    x, y, w, h = CARD
    return (x + 36, y + 170 + k * 118, w - 72, 100)


def audience_rect(k):
    x, y, w, h = CARD
    ax, ay = x + 36, y + 870
    for j, (s, _) in enumerate(AUDIENCE):
        cw = text_w(s, "Inter-600", 28) + 40
        if ax + cw > x + w - 36:
            ax, ay = x + 36, ay + 70
        if j == k:
            return (ax, ay, cw, 54)
        ax += cw + 14


PRINT_BTN = (CARD[0] + CARD[2] - 36 - 40 - 330, CARD[1] + 560 + 60, 330, 86)


def offline(c, t):
    if not 6.0 <= t < 10.0:
        return
    x, y, w, h = CARD
    content = fade(t, 6.12, 6.3, 9.85, 10.0)
    c.save()
    enter(c, t, 6.0)
    card(c, CARD, fade(t, 6.0, 6.18))
    draw_text(c, "Billing", x + 36, y + 76, "Inter-600", 38, NAVY, content)
    ox = x + 200
    rrect(c, (ox, y + 42, 236, 50), 25, (255, 244, 229), content)
    c.drawCircle(ox + 26, y + 67, 7, paint((214, 120, 20), content))
    draw_text(c, "Offline mode", ox + 44, y + 76, "Inter-600", 24, (176, 96, 10), content)
    example_pill(c, x + w - 36, y + 46, content)
    draw_text(c, "ITEM", x + 56, y + 150, "Inter-600", 20, MUTED, content)
    draw_text(c, "AMOUNT", x + w - 56, y + 150, "Inter-600", 20, MUTED, content, align="right")
    total = 0
    for k, (name, qty, price, tt) in enumerate(BILL):
        if t < tt:
            continue
        q = arrive(t, tt, tt + 0.22)
        ra = content * ph(t, tt, tt + 0.1)
        rx, ry, rw, rh = bill_row_rect(k)
        ry += (1 - q) * 18
        rrect(c, (rx, ry, rw, rh), 16, (227, 246, 252) if k == 0 else (247, 249, 253), ra)
        if k == 0:
            bag_icon(c, rx + 18, ry + 22, 56, ra)
        else:
            rrect(c, (rx + 18, ry + 22, 56, 56), 14, ICE, ra * 0.6)
        draw_text(c, name, rx + 94, ry + 48, "Inter-600", 32, NAVY, ra)
        draw_text(c, f"Qty {qty}", rx + 94, ry + 84, "Inter-500", 24, MUTED, ra)
        money(c, price * qty, rx + rw - 22, ry + 62, 32, NAVY, ra, align="right")
        total += price * qty
    px, py = x + 36, y + 560
    rrect(c, (px, py, w - 72, 210), 22, (16, 42, 76), content)
    draw_text(c, "TOTAL", px + 36, py + 62, "Inter-600", 24, ICE, content)
    money(c, total, px + 36, py + 150, 72, WHITE, content)
    bx, by, bw, bh = PRINT_BTN
    rrect(c, (bx, by, bw, bh), 18, GREEN if t >= 9.1 else ELECTRIC, content)
    pr = ph(t, 9.1, 9.25)
    draw_text(c, "Bill printed" if t >= 9.1 else "Print bill", bx + bw / 2 + (18 if pr else 0), by + 56, "Inter-600", 32, WHITE, content, align="center")
    if t >= 9.1:
        tick(c, bx + 52, by + 43, 22, WHITE, content * pr, 3.4)
    draw_text(c, "Made for", x + 36, y + 840, "Inter-500", 28, MUTED, content * ph(t, 7.9, 8.0))
    for k, (s, tt) in enumerate(AUDIENCE):
        q = ph(t, tt, tt + 0.12)
        if q > 0:
            ax, ay, _, _ = audience_rect(k)
            chip(c, ax, ay, s, content * q)
    c.restore()
    headline(c, ["Smart offline", "billing software."], t, 6.05, 9.88)


# ================================================================= 10–14 s · online billing
def tab_rect(k):
    x, y, w, h = CARD
    xs = [x + 36 + sum(text_w(s, "Inter-600", 28) + 72 for s, _ in TABS[:j]) for j in range(len(TABS))]
    return (xs[k], y + 236, text_w(TABS[k][0], "Inter-600", 28) + 52, 58)


def stock_row_rect(k):
    x, y, w, h = CARD
    return (x + 36, y + 370 + k * 140, w - 72, 120)


def site_rect(k):
    x, y, w, h = CARD
    return (x + 36 + k * 330, y + 100, 312 if k == 0 else 250, 56)


def online(c, t):
    if not 10.0 <= t < 14.0:
        return
    x, y, w, h = CARD
    card(c, CARD, 1.0)
    content = fade(t, 10.12, 10.3, 13.85, 14.0)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*CARD), 28, 28), True)
    c.drawRect(R(x, y, w, 200), paint(NAVY, content))
    c.restore()
    draw_text(c, "Online billing", x + 36, y + 70, "Inter-600", 34, WHITE, content)
    for k, (s, tt) in enumerate(SITES):
        q = ph(t, tt, tt + 0.14)
        sx, sy, sw, sh = site_rect(k)
        rrect(c, (sx, sy, sw, sh), 14, (40, 70, 115), content * q)
        c.drawCircle(sx + 26, sy + 28, 7, paint((111, 227, 165), content * q))
        draw_text(c, s, sx + 46, sy + 37, "Inter-500", 25, WHITE, content * q)
    sync = ph(t, 12.9, 13.05)
    draw_text(c, "All locations in sync", x + w - 36, y + 70, "Inter-500", 22, (111, 227, 165), content * sync, align="right")
    active = max((k for k, (_, tt) in enumerate(TABS) if t >= tt), default=-1)
    for k, (s, tt) in enumerate(TABS):
        tx, ty, tw, th = tab_rect(k)
        on = k == active
        rrect(c, (tx, ty, tw, th), 29, (227, 238, 255) if on else (245, 248, 254), content)
        draw_text(c, s, tx + 26, ty + 39, "Inter-600", 28, ELECTRIC if on else MUTED, content)
    example_pill(c, x + w - 36, y + 245, content)
    SWAP = 11.2
    c.save()
    c.clipRect(R(x + 10, y + 320, w - 20, h - 330), True)
    for k, (name, qty, price, _) in enumerate(BILL):
        tt = 10.35 + k * 0.08
        out = travel(t, SWAP + k * 0.03, SWAP + 0.3 + k * 0.03)
        if out >= 1:
            break
        q = arrive(t, tt, tt + 0.22)
        ra = content * ph(t, tt, tt + 0.1) * (1 - out) ** 2
        rx, ry, rw, rh = stock_row_rect(k)
        rx -= out * 300
        ry += (1 - q) * 16
        rrect(c, (rx, ry, rw, rh), 16, (227, 246, 252) if k == 0 else (247, 249, 253), ra)
        if k == 0:
            bag_icon(c, rx + 18, ry + 32, 56, ra)
        else:
            rrect(c, (rx + 18, ry + 32, 56, 56), 14, ICE, ra * 0.6)
        draw_text(c, name, rx + 94, ry + 54, "Inter-600", 30, NAVY, ra)
        rrect(c, (rx + 94, ry + 70, 120, 34), 17, (227, 246, 236), ra)
        draw_text(c, "Synced", rx + 116, ry + 94, "Inter-600", 21, GREEN, ra)
        money(c, price * qty, rx + rw - 22, ry + 72, 30, NAVY, ra, align="right")
    if t < SWAP + 0.3:
        draw_text(c, "TODAY'S BILLS · FROM THE COUNTER", x + 56, y + 352, "Inter-600", 20, MUTED, content * (1 - ph(t, SWAP, SWAP + 0.15)))
    head_a = content * ph(t, SWAP + 0.15, SWAP + 0.3)
    draw_text(c, "ITEM", x + 56, y + 352, "Inter-600", 20, MUTED, head_a)
    draw_text(c, "IN STOCK", x + w - 56, y + 352, "Inter-600", 20, MUTED, head_a, align="right")
    sweep = ph(t, 12.9, 13.45)
    for k, (name, qty) in enumerate(STOCK):
        tt = SWAP + 0.14 + k * 0.04
        if t < tt:
            continue
        q = arrive(t, tt, tt + 0.3)
        ra = content * ph(t, tt, tt + 0.1)
        rx, ry, rw, rh = stock_row_rect(k)
        rx += (1 - q) * 300
        rrect(c, (rx, ry, rw, rh), 16, (227, 246, 252) if k == 0 else (247, 249, 253), ra)
        lit = max(0.0, 1 - abs(sweep * 4.6 - k - 0.3) * 1.4) if 0 < sweep < 1 else 0.0
        if lit > 0:
            rrect(c, (rx, ry, rw, rh), 16, CYAN, 0.22 * lit * ra)
        if k == 0:
            bag_icon(c, rx + 18, ry + 32, 56, ra)
        else:
            rrect(c, (rx + 18, ry + 32, 56, 56), 14, ICE, ra * 0.6)
        draw_text(c, name, rx + 94, ry + 54, "Inter-600", 30, NAVY, ra)
        shown = qty - (1 if (k == 0 and t >= 11.5) else 0)
        rrect(c, (rx + 94, ry + 78, 300, 12), 6, LINE, ra)
        rrect(c, (rx + 94, ry + 78, 300 * shown / 220, 12), 6, CYAN if k else ELECTRIC, ra)
        draw_text(c, str(shown), rx + rw - 22, ry + 72, "Inter-600", 34, NAVY, ra, align="right")
        if k == 0 and 11.5 <= t < 12.3:
            draw_text(c, "−1 sold", rx + rw - 110, ry + 72, "Inter-600", 26, GREEN, ra * (1 - ph(t, 11.5, 12.3)), align="right")
    c.restore()
    headline(c, ["Online billing,", "from anywhere."], t, 10.05, 13.88)


# ================================================================= 14–18 s · websites, web apps, e-commerce
def product_rect(k):
    x, y, w, h = CARD
    return (x + 36 + (k % 2) * 456, y + 400 + (k // 2) * 300, 432, 280)


def cart_button(k):
    px, py, pw, ph_ = product_rect(k)
    return (px + 210, py + 196, 202, 60)


TOAST = (CARD[0] + CARD[2] - 36 - 420, CARD[1] + 300, 420, 80)


def web(c, t):
    if not 14.0 <= t < 18.0:
        return
    x, y, w, h = CARD
    card(c, CARD, 1.0)
    content = fade(t, 14.12, 14.3, 17.85, 18.0)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*CARD), 28, 28), True)
    c.drawRect(R(x, y, w, 70), paint((241, 245, 252), content))
    for k, cc in enumerate([(255, 95, 87), (254, 188, 46), (40, 200, 64)]):
        c.drawCircle(x + 34 + k * 26, y + 35, 8, paint(cc, content))
    draw_text(c, "Your Business · Online store", x + w / 2 + 30, y + 44, "Inter-500", 22, MUTED, content, align="center")
    hb = arrive(t, 14.3, 14.6)
    sh = skia.GradientShader.MakeLinear([skia.Point(x, y + 90), skia.Point(x + w, y + 330)], [col(ELECTRIC, content), col(CYAN, content)])
    c.drawRRect(skia.RRect.MakeRectXY(R(x + 36, y + 96 + (1 - hb) * 20, w - 72, 270), 20, 20), skia.Paint(Shader=sh, AntiAlias=True))
    draw_text(c, "Your Business", x + 76, y + 200 + (1 - hb) * 20, "SpaceGrotesk-600", 62, WHITE, content * hb)
    draw_text(c, "Order online. Delivered to your door.", x + 76, y + 256 + (1 - hb) * 20, "Inter-500", 28, WHITE, 0.9 * content * hb)
    c.restore()
    rrect(c, (x + w - 200, y + 120, 140, 56), 28, WHITE, content * hb)
    draw_text(c, "Cart", x + w - 176, y + 158, "Inter-600", 26, NAVY, content * hb)
    if t >= 16.25:
        pop = settle(t, 16.25, 16.45)
        c.drawCircle(x + w - 92, y + 148, 18 * pop, paint(RED, content))
        draw_text(c, "1", x + w - 92, y + 157, "Inter-600", 23, WHITE, content * pop, align="center")
    for k, (name, price) in enumerate(PRODUCTS):
        tt = 14.5 + k * 0.125
        q = settle(t, tt, tt + 0.28)
        ra = content * ph(t, tt, tt + 0.1)
        px, py, pw, ph2 = product_rect(k)
        dy = (1 - q) * 40
        py += dy
        rrect(c, (px, py, pw, ph2), 20, (247, 249, 253), ra)
        rrect(c, (px, py, pw, ph2), 20, LINE, ra, 1.4)
        if k == 0:
            bag_icon(c, px + 22, py + 24, 96, ra)
        else:
            rrect(c, (px + 22, py + 24, 96, 96), 22, ICE, ra * 0.55)
        draw_text(c, name, px + 136, py + 62, "Inter-600", 27 if len(name) < 16 else 24, NAVY, ra)
        money(c, price, px + 136, py + 104, 30, ELECTRIC, ra)
        bx, by, bw, bh = cart_button(k)
        added = k == 0 and t >= 16.25
        rrect(c, (bx, by + dy, bw, bh), 14, GREEN if added else NAVY, ra)
        draw_text(c, "Added" if added else "Add to cart", bx + bw / 2, by + dy + 40, "Inter-600", 25, WHITE, ra, align="center")
    example_pill(c, x + w - 30, y + 15, content)
    toast_a = content * ph(t, 16.9, 17.02)
    if toast_a > 0:
        q = arrive(t, 16.9, 17.15)
        tx, ty, tw, th = TOAST
        ty += (1 - q) * 24
        shadow(c, (tx, ty, tw, th), 16, 0.3 * toast_a, 14, 8)
        rrect(c, (tx, ty, tw, th), 16, NAVY, toast_a)
        c.drawCircle(tx + 42, ty + 40, 18, paint(GREEN, toast_a))
        tick(c, tx + 42, ty + 40, 16, WHITE, toast_a, 3)
        draw_text(c, "Order placed", tx + 76, ty + 36, "Inter-600", 27, WHITE, toast_a)
        draw_text(c, ITEM, tx + 76, ty + 64, "Inter-500", 21, ICE, toast_a)
    headline(c, ["Websites, web apps", "and e-commerce."], t, 14.05, 17.88)


# ================================================================= 18–22 s · Google Business Profile
MAP = (60, 500, 960, 430)
LISTING = (60, 960, 960, 560)
PIN = (MAP[0] + 600, MAP[1] + 270)


def map_card(c, t, a):
    x, y, w, h = MAP
    card(c, MAP, a)
    route = travel(t, 20.7, 21.5)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*MAP), 28, 28), True)
    c.drawRect(R(*MAP), paint((233, 240, 250), a))
    road = paint(WHITE, a, 26)
    for (x1, y1, x2, y2) in [(x - 20, y + 140, x + w + 20, y + 230), (x + 300, y - 20, x + 380, y + h + 20),
                             (x - 20, y + 360, x + w + 20, y + 330), (x + 700, y - 20, x + 660, y + h + 20)]:
        c.drawLine(x1, y1, x2, y2, road)
    c.drawRect(R(x + 430, y + 250, 140, 70), paint((210, 236, 216), a))
    c.drawRect(R(x + 60, y + 250, 180, 60), paint((222, 230, 244), a))
    if route > 0:
        path = skia.Path()
        path.moveTo(x + 80, y + 400)
        path.lineTo(x + 340, y + 335)
        path.lineTo(x + 360, y + 200)
        path.lineTo(PIN[0], PIN[1])
        pm = skia.PathMeasure(path, False)
        seg = skia.Path()
        pm.getSegment(0, pm.getLength() * route, seg, True)
        rp = paint(ELECTRIC, a, 11)
        rp.setStrokeCap(skia.Paint.kRound_Cap)
        rp.setStrokeJoin(skia.Paint.kRound_Join)
        c.drawPath(seg, rp)
        c.drawCircle(x + 80, y + 400, 13, paint(WHITE, a))
        c.drawCircle(x + 80, y + 400, 13, paint(ELECTRIC, a, 5))
    c.restore()
    drop = settle(t, 18.4, 18.75)
    px, py = PIN[0], PIN[1] - (1 - drop) * 140
    if t >= 18.4:
        s = 1.2
        c.drawOval(R(px - 26, PIN[1] - 7, 52, 14), paint((0, 10, 30), 0.25 * a * drop))
        pin = skia.Path()
        pin.moveTo(px, py)
        pin.cubicTo(px - 30 * s, py - 40 * s, px - 34 * s, py - 64 * s, px - 34 * s, py - 76 * s)
        pin.cubicTo(px - 34 * s, py - 98 * s, px - 18 * s, py - 112 * s, px, py - 112 * s)
        pin.cubicTo(px + 18 * s, py - 112 * s, px + 34 * s, py - 98 * s, px + 34 * s, py - 76 * s)
        pin.cubicTo(px + 34 * s, py - 64 * s, px + 30 * s, py - 40 * s, px, py)
        c.drawPath(pin, paint(RED, a * ph(t, 18.4, 18.45)))
        c.drawCircle(px, py - 76 * s, 14, paint(WHITE, a * ph(t, 18.4, 18.45)))
        if t >= 18.75:
            ring = ph(t, 18.75, 19.5)
            c.drawCircle(px, PIN[1], 24 + 80 * ring, paint(RED, a * (1 - ring) * 0.6, 3))


def directions_btn():
    x, y, w, h = LISTING
    return (x + 36 + 232, y + 190, 300, 66)


def gbp(c, t):
    if not 18.0 <= t < 22.0:
        return
    content = fade(t, 18.1, 18.28, 21.85, 22.0)
    p = travel(t, 18.0, 18.3)  # the website card splits into the map and the profile
    card(c, (60, 500, 960, lerp(445, 430, p)), 1.0)
    card(c, (60, lerp(945, 960, p), 960, lerp(575, 560, p)), 1.0)
    map_card(c, t, content)
    x, y, w, h = LISTING
    card(c, LISTING, content * ph(t, 18.15, 18.3))
    a = content * ph(t, 18.3, 18.45)
    draw_text(c, "GOOGLE BUSINESS PROFILE", x + 36, y + 64, "Inter-600", 22, ELECTRIC, a)
    example_pill(c, x + w - 36, y + 34, a)
    draw_text(c, "Your Business", x + 36, y + 136, "SpaceGrotesk-600", 54, NAVY, a)
    draw_text(c, "Supermarket", x + 520, y + 134, "Inter-500", 30, MUTED, a)
    for k, (s, bw) in enumerate([("Call", 216), ("Directions", 300), ("Website", 236)]):
        bx = x + 36 + [0, 232, 548][k]
        pressed = k == 1 and t >= 20.6
        rrect(c, (bx, y + 190, bw, 66), 33, ELECTRIC if pressed else (227, 238, 255), a)
        draw_text(c, s, bx + bw / 2, y + 233, "Inter-600", 27, WHITE if pressed else ELECTRIC, a, align="center")
    rows = [("Address", "Your street, your city"), ("Hours", "Open today"), ("Phone", "Your number")]
    for k, (lab, val) in enumerate(rows):
        yy = y + 340 + k * 56
        c.drawLine(x + 36, yy - 38, x + w - 36, yy - 38, paint(LINE, a, 1.4))
        draw_text(c, lab, x + 36, yy, "Inter-500", 27, MUTED, a)
        draw_text(c, val, x + w - 36, yy, "Inter-600", 27, NAVY, a, align="right")
    for k, (s, tt) in enumerate(CHECKS):
        cq = ph(t, tt, tt + 0.14)
        if cq <= 0:
            continue
        cx = x + 36 + k * 440
        yy = y + 510 + (1 - arrive(t, tt, tt + 0.2)) * 10
        c.drawCircle(cx + 18, yy - 10, 18, paint(GREEN, a * cq))
        tick(c, cx + 18, yy - 10, 17, WHITE, a * cq, 3)
        draw_text(c, s, cx + 48, yy, "Inter-600", 30, NAVY, a * cq)
    headline(c, ["Google Business Profile,", "set up and managed."], t, 18.05, 21.88, size=64)


# ================================================================= 22–26 s · WhatsApp AI agents
def msg_lines(s):
    """Wrap a message to the bubble width."""
    words, lines, cur = s.split(), [], ""
    for wd in words:
        trial = (cur + " " + wd).strip()
        if text_w(trial, "Inter-500", 32) > 640 and cur:
            lines.append(cur)
            cur = wd
        else:
            cur = trial
    lines.append(cur)
    return lines


def msg_rect(k, t):
    side, s, tt = MSGS[k]
    lines = msg_lines(s)
    w = max(text_w(l_, "Inter-500", 32) for l_ in lines) + 56
    hgt = 40 + 44 * len(lines)
    x0, y0, w0, h0 = CARD
    y = y0 + 190 + sum(40 + 44 * len(msg_lines(MSGS[j][1])) + 70 for j in range(k))
    x = x0 + 36 if side == "in" else x0 + w0 - 36 - w
    return (x, y, w, hgt)


def whatsapp(c, t):
    if not 22.0 <= t < 26.0:
        return
    content = fade(t, 22.1, 22.28, 25.85, 26.0)
    x, y, w, h = CARD
    if t < 22.32:
        p = travel(t, 22.0, 22.3)
        card(c, lerp_r(MAP, CARD, p), 1.0)
        card(c, lerp_r(LISTING, CARD, p), 1.0)
    card(c, CARD, content)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*CARD), 28, 28), True)
    bg_a = content * ph(t, 22.22, 22.55)
    c.drawRect(R(x, y, w, 140), paint((18, 140, 126), bg_a))
    c.drawRect(R(x, y + 140, w, h - 140), paint((240, 244, 241), bg_a))
    c.restore()
    c.drawCircle(x + 76, y + 70, 36, paint(WHITE, 0.9 * content))
    draw_text(c, "YB", x + 76, y + 81, "Inter-600", 28, (18, 140, 126), content, align="center")
    draw_text(c, "Your Business", x + 132, y + 62, "Inter-600", 34, WHITE, content)
    draw_text(c, "WhatsApp AI agent", x + 132, y + 102, "Inter-500", 25, (220, 248, 240), content)
    example_pill(c, x + w - 30, y + 50, content)
    for k, (side, s, tt) in enumerate(MSGS):
        bx, by, bw, bh = msg_rect(k, t)
        if side == "out" and tt - 0.45 <= t < tt:
            rrect(c, (bx + bw - 120, by, 120, 70), 22, (220, 248, 198), content)
            for d in range(3):
                c.drawCircle(bx + bw - 88 + d * 26, by + 35 + math.sin(t * 12 - d * 0.9) * 5, 7, paint((80, 140, 110), content))
        if t < tt:
            continue
        q = arrive(t, tt, tt + 0.22)
        a = content * ph(t, tt, tt + 0.1)
        by += (1 - q) * 16
        rrect(c, (bx, by, bw, bh), 22, WHITE if side == "in" else (220, 248, 198), a)
        for j, l_ in enumerate(msg_lines(s)):
            draw_text(c, l_, bx + 28, by + 56 + j * 44, "Inter-500", 32, NAVY, a)
        if side == "out":
            draw_text(c, "AI agent", bx + bw - 18, by + bh + 30, "Inter-600", 21, (18, 140, 126), a, align="right")
    headline(c, ["WhatsApp AI agents", "answer enquiries."], t, 22.05, 25.88)


# ================================================================= 26–30 s · CRM
LANES = ["Customers", "Sales", "Follow-ups"]


def lane_rect(k):
    x, y, w, h = CARD
    return (x + 36, y + 130 + k * 290, w - 72, 270)


def lead_rect(t):
    def slot(k):
        lx, ly, lw, lh = lane_rect(k)
        return (lx + 20, ly + 66, 560, 186)

    r = slot(0)
    for k in (1, 2):
        r = lerp_r(r, slot(k), travel(t, MOVES[k], MOVES[k] + 0.34))
    return r


def crm(c, t):
    if not 26.0 <= t < 30.0:
        return
    content = fade(t, 26.1, 26.28, 29.85, 30.0)
    x, y, w, h = CARD
    c.save()
    enter(c, t, 26.0)
    card(c, CARD, content)
    draw_text(c, "Customised CRM", x + 36, y + 80, "Inter-600", 38, NAVY, content)
    example_pill(c, x + w - 36, y + 48, content)
    stage = sum(t >= m for m in MOVES)
    for k, name in enumerate(LANES):
        lx, ly, lw, lh = lane_rect(k)
        on = stage - 1 == k
        rrect(c, (lx, ly, lw, lh), 20, (238, 245, 255) if on else (247, 249, 253), content)
        rrect(c, (lx, ly, lw, lh), 20, ELECTRIC if on else LINE, content, 2 if on else 1.4)
        draw_text(c, name.upper(), lx + 22, ly + 46, "Inter-600", 24, ELECTRIC if on else MUTED, content)
        for j in range(2):
            gy = ly + 70 + j * 96
            rrect(c, (lx + 610, gy, lw - 630, 80), 14, WHITE, content)
            rrect(c, (lx + 610, gy, lw - 630, 80), 14, LINE, content, 1.2)
            rrect(c, (lx + 630, gy + 22, 150, 12), 6, SOFT, content)
            rrect(c, (lx + 630, gy + 48, 210, 10), 5, LINE, content)
    if t >= MOVES[0]:
        q = arrive(t, MOVES[0], MOVES[0] + 0.25)
        a = content * ph(t, MOVES[0], MOVES[0] + 0.1)
        lx, ly, lw, lh = lead_rect(t)
        ly += (1 - q) * 20
        shadow(c, (lx, ly, lw, lh), 18, 0.25 * a, 16, 10)
        rrect(c, (lx, ly, lw, lh), 18, WHITE, a)
        rrect(c, (lx, ly, lw, lh), 18, ELECTRIC, a, 2.4)
        draw_text(c, "WhatsApp enquiry", lx + 26, ly + 46, "Inter-600", 23, (18, 140, 126), a)
        bag_icon(c, lx + 26, ly + 66, 56, a)
        draw_text(c, ITEM, lx + 98, ly + 104, "Inter-600", 28, NAVY, a)
        status = ["New customer", "Sale closed", "Follow-up set"][stage - 1]
        sc = [ELECTRIC, GREEN, (214, 120, 20)][stage - 1]
        draw_text(c, status, lx + 26, ly + 162, "Inter-600", 26, sc, a)
        if stage >= 2:
            money(c, PRICE, lx + lw - 26, ly + 162, 28, NAVY, a, align="right")
    c.restore()
    headline(c, ["Manage customers,", "sales and follow-ups."], t, 26.05, 29.88)


# ================================================================= 30–34 s · everything together
TILES = [offline, online, web, gbp, whatsapp, crm]
TILE_T = [9.6, 13.4, 17.4, 21.4, 25.6, 29.4]


@lru_cache(None)
def tile_image(k):
    s = skia.Surface(W, H)
    cc = s.getCanvas()
    cc.clear(skia.Color4f(0, 0, 0, 0))
    cc.save()
    cc.clipRect(R(0, 470, W, H - 470))
    TILES[k](cc, TILE_T[k])
    cc.restore()
    return s.makeImageSnapshot().makeSubset(skia.IRect.MakeXYWH(40, 480, 1000, 1060))


def tile_dest(k):
    col_, row = k % 3, k // 3
    tw, th = 300, 318
    return (540 - 1.5 * tw - 30 + col_ * (tw + 30), 640 + row * (th + 30), tw, th)


def summary(c, t):
    if not 29.9 <= t < 34.3:
        return
    a_out = 1 - ph(t, 33.85, 34.1)
    for k in range(6):
        tt = 30.0 + k * 0.08
        q = settle(t, tt, tt + 0.42)
        a = ph(t, tt, tt + 0.12) * a_out
        if a <= 0:
            continue
        dest = tile_dest(k)
        r = lerp_r((dest[0], dest[1] + 180, dest[2], dest[3]), dest, q)
        v0 = 31.0 + k * 0.45
        lift = ph(t, v0, v0 + 0.12) * (1 - ph(t, v0 + 0.45, v0 + 0.6))
        if lift > 0:
            r = pad(r, 10 * lift)
        c.drawImageRect(tile_image(k), R(*r), skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kLinear),
                        skia.Paint(Alphaf=a, AntiAlias=True))
    headline(c, ["From billing software", "to complete business", "applications."], t, 30.1, 33.85, y=330, size=62,
             rgbs=[ICE, WHITE, WHITE])


# ================================================================= 34–40 s · end
END_LOGO = (540 - 380, 300, 760, 760 * 424 / 1362)
END_SEL = Selection(keys=[(33.9, (538, 418, 4, 4), 0.01, None), (34.0, pad(END_LOGO, 24), 0.34, None)], visible=[(33.9, 35.0)])
CONTACT = (80, 990, 920, 430)
CONTACT_ROWS = [
    ("phone", "Call", "+91 9790380280 / 7540055280", 36.0),
    ("mail", "Email", "hello@iyanext.com", 36.25),
    ("web", "Website", "IYANEXT.com", 36.5),
]


def contact_icon(c, kind, cx, cy, a):
    c.drawCircle(cx, cy, 34, paint(ELECTRIC, a))
    p = paint(WHITE, a, 3.4)
    p.setStrokeJoin(skia.Paint.kRound_Join)
    p.setStrokeCap(skia.Paint.kRound_Cap)
    if kind == "phone":
        path = skia.Path()
        path.moveTo(cx - 11, cy - 15)
        path.cubicTo(cx - 17, cy - 5, cx - 6, cy + 13, cx + 10, cy + 16)
        path.lineTo(cx + 15, cy + 10)
        path.lineTo(cx + 7, cy + 3)
        path.lineTo(cx + 2, cy + 7)
        path.cubicTo(cx - 3, cy + 4, cx - 6, cy, cx - 7, cy - 4)
        path.lineTo(cx - 3, cy - 9)
        path.lineTo(cx - 9, cy - 17)
        path.close()
        c.drawPath(path, paint(WHITE, a))
    elif kind == "mail":
        c.drawRoundRect(R(cx - 17, cy - 12, 34, 24), 4, 4, p)
        path = skia.Path()
        path.moveTo(cx - 16, cy - 10)
        path.lineTo(cx, cy + 2)
        path.lineTo(cx + 16, cy - 10)
        c.drawPath(path, p)
    else:
        c.drawCircle(cx, cy, 16, p)
        c.drawOval(R(cx - 7, cy - 16, 14, 32), p)
        c.drawLine(cx - 16, cy, cx + 16, cy, p)


def ending(c, t):
    if t < 33.9:
        return
    sel = END_SEL.rect(t)[0]
    if sel is not None:
        c.save()
        c.clipRect(R(*sel), True)
        draw_logo(c, END_LOGO, ph(t, 34.0, 34.12))
        c.restore()
    for k, s in enumerate(["We build technology around", "your business needs."]):
        line_piece(c, s, 540 - text_w(s, "Inter-500", 36) / 2, 640 + k * 48, t, 34.4 + 0.08 * k, None, size=36, name="Inter-500", rgb=ICE, rise=14)
    size = 72
    line_piece(c, "Your Business.", 540 - text_w("Your Business.", HEAD_F, size) / 2, 822, t, 35.0, None, size=size, name=HEAD_F)
    line_piece(c, "Our Technology.", 540 - text_w("Our Technology.", HEAD_F, size) / 2, 906, t, 35.35, None, size=size, name=HEAD_F, rgb=CYAN_L)
    # contact panel
    pa = ph(t, 35.85, 36.0)
    if pa > 0:
        q = settle(t, 35.85, 36.2)
        x, y, w, h = CONTACT
        y += (1 - q) * 30
        rrect(c, (x, y, w, h), 28, WHITE, 0.07 * pa)
        rrect(c, (x, y, w, h), 28, ICE, 0.35 * pa, 1.6)
        for k, (kind, label, value, tt) in enumerate(CONTACT_ROWS):
            ra = ph(t, tt, tt + 0.14)
            if ra <= 0:
                continue
            ry = y + 40 + k * 128 + (1 - arrive(t, tt, tt + 0.22)) * 12
            if k:
                c.drawLine(x + 40, ry - 14, x + w - 40, ry - 14, paint(ICE, 0.22 * ra, 1.4))
            contact_icon(c, kind, x + 84, ry + 48, ra)
            draw_text(c, label.upper(), x + 140, ry + 30, "Inter-600", 21, ICE, ra)
            draw_text(c, value, x + 140, ry + 80, "Inter-600", 40 if kind != "phone" else 38, WHITE, ra)
    s2 = "Let's build your digital future together."
    line_piece(c, s2, 540 - text_w(s2, "Inter-500", 34) / 2, 1500, t, 36.8, None, size=34, name="Inter-500", rgb=ICE, rise=12)


# ================================================================= selection frame
SEL = Selection(
    keys=[
        (6.5, lambda t: pad(bill_row_rect(0), 6), 0.14, None), (7.0, lambda t: pad(bill_row_rect(1), 6), 0.12, None),
        (7.5, lambda t: pad(bill_row_rect(2), 6), 0.12, None),
        *[(tt, (lambda k: lambda t: pad(audience_rect(k), 6))(k), 0.12, None) for k, (_, tt) in enumerate(AUDIENCE)],
        (9.1, lambda t: pad(PRINT_BTN, 8), 0.14, None),
        (10.6, lambda t: pad(tab_rect(0), 6), 0.14, None), (11.2, lambda t: pad(tab_rect(1), 6), 0.12, None),
        (11.5, lambda t: pad(stock_row_rect(0), 6), 0.14, None),
        (11.8, lambda t: pad(tab_rect(2), 6), 0.12, None),
        (12.4, lambda t: pad((CARD[0] + 36, CARD[1] + 100, 330 + 250, 56), 8), 0.14, None),
        (14.5, lambda t: pad(product_rect(0), 8), 0.16, None),
        (16.25, lambda t: pad(cart_button(0), 6), 0.14, None),
        (16.9, lambda t: pad(TOAST, 6), 0.14, None),
        (18.75, lambda t: (PIN[0] - 70, PIN[1] - 160, 140, 180), 0.16, None),
        (19.6, lambda t: (LISTING[0] + 26, LISTING[1] + 460, LISTING[2] - 52, 80), 0.16, None),
        (20.6, lambda t: pad(directions_btn(), 6), 0.14, None),
        (21.5, lambda t: (PIN[0] - 70, PIN[1] - 160, 140, 180), 0.16, None),
        (22.5, lambda t: pad(msg_rect(0, t), 6), 0.14, None), (23.4, lambda t: pad(msg_rect(1, t), 6), 0.14, None),
        (24.9, lambda t: pad(msg_rect(3, t), 6), 0.14, None),
        (26.6, lambda t: pad(lead_rect(t), 8), 0.14, None),
        *[(31.0 + k * 0.45, (lambda k: lambda t: pad(tile_dest(k), 14))(k), 0.14, None) for k in range(6)],
    ],
    visible=[(6.5, 9.85), (10.6, 13.85), (14.5, 17.85), (18.75, 21.85), (22.5, 25.85), (26.6, 29.85), (31.0, 33.7)],
)

_buf = np.zeros((H, W, 4), np.uint8)
_surf = skia.Surface(_buf)


def scene(t, frame):
    c = _surf.getCanvas()
    c.drawImage(background(), 0, 0)
    question(c, t)
    welcome(c, t)
    offline(c, t)
    online(c, t)
    web(c, t)
    gbp(c, t)
    whatsapp(c, t)
    crm(c, t)
    summary(c, t)
    ending(c, t)
    SEL.draw(c, t)
    for s_ in (OPEN_SEL, END_SEL):
        r = s_.rect(t)[0]
        if r is not None:
            sel_draw(c, r, s_.alpha(t), t)
    c.flush()
    return _buf[:, :, :3].copy()


def samples(t):
    fast = any(a <= t < a + 0.45 for a in (2.7, 3.2, 6.0, 10.0, 14.0, 18.0, 22.0, 26.0, 30.0, 33.85, 34.0))
    return 3 if fast else 1


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "picture"
    work = HERE / "work-vertical"
    work.mkdir(exist_ok=True)
    if cmd == "still":
        for s_ in sys.argv[2:]:
            t = float(s_)
            img = scene(t, round(t * FPS))
            skia.Image.fromarray(np.dstack([img, np.full(img.shape[:2], 255, np.uint8)])).save(str(work / f"still-{t:05.2f}.png"))
    else:
        out = work / "picture.mp4"
        st.render(scene, str(out), SECONDS, width=W, height=H, fps=FPS, samples=samples, threads=6,
                  cache=str(work / "parts"), chunk=240,
                  inputs=[__file__, str(HERE / "film2.py"), str(ROOT / "film.py")], revision="v3")
        print(out)
