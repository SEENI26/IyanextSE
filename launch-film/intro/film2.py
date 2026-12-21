"""IYANEXT company introduction. 1920x1080, 60 fps, 40 s, 120 BPM (beat = 0.5 s = 30 frames).

Wording comes from the brief the owner supplied (see ../intro/brief.md).
Visual rule: one sample product, "Basmati Rice 5 kg" sold by "Your Business", travels through every
service in the brief: billed offline, synced online, sold on the website, found on Google, asked about on
WhatsApp, followed up in the CRM. All interface content is labelled "Example".

Rebuild:  ~/.local/share/skill-envs/media/bin/python film2.py [picture|still SECONDS...]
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
sys.path.insert(0, str(Path.home() / ".claude/skills/cinetic-studio/scripts"))
import stage as st  # noqa: E402
from film import (  # noqa: E402  shared helpers from the launch film
    CYAN, CYAN_L, ELECTRIC, GREEN, ICE, NAVY, PALE, RED, WHITE, R, Selection, arrive, background, col,
    draw_logo, draw_text, fade, lerp, lerp_r, line_piece, pad, paint, ph, rrect, sel_draw, settle,
    shadow, text_w, tick, travel,
)

W, H, FPS, SECONDS = 1920, 1080, 60, 40.0
HEAD_F, HEAD_S, HEAD_Y = "SpaceGrotesk-600", 76, 178
MUTED = (74, 93, 126)
LINE = (227, 235, 247)
SOFT = (201, 214, 234)


# ---------------------------------------------------------------- text helpers
@lru_cache(None)
def rupee_font(size, weight):
    f = skia.Font(skia.Typeface.MakeFromFile(str(ROOT / "fonts" / f"InterExt-{weight}.ttf")), size)
    f.setSubpixel(True)
    return f


def money(c, amount, x, y, size, rgb, a=1.0, weight=600, align="left"):
    """₹ comes from the extended Inter file; the digits from the regular one."""
    if a <= 0.003:
        return
    rf = rupee_font(size, weight)
    num = f"{amount:,}"
    wr = rf.measureText("₹")
    wn = text_w(num, f"Inter-{weight}", size)
    total = wr + wn + size * 0.06
    if align == "right":
        x -= total
    elif align == "center":
        x -= total / 2
    c.drawString("₹", x, y, rf, paint(rgb, a))
    draw_text(c, num, x + wr + size * 0.06, y, f"Inter-{weight}", size, rgb, a)


def headline(c, s, t, a, b, y=HEAD_Y, size=HEAD_S):
    line_piece(c, s, 960 - text_w(s, HEAD_F, size) / 2, y, t, a, b, size=size, name=HEAD_F)


def example_pill(c, x_right, y, a):
    ew = text_w("Example", "Inter-600", 17) + 24
    rrect(c, (x_right - ew, y, ew, 32), 16, (245, 248, 254), a)
    rrect(c, (x_right - ew, y, ew, 32), 16, (210, 223, 242), a, 1.3)
    draw_text(c, "Example", x_right - ew / 2, y + 22, "Inter-600", 17, MUTED, a, align="center")


def card(c, r, a, rad=22):
    shadow(c, r, rad, 0.45 * a)
    rrect(c, r, rad, WHITE, a)


def chip(c, x, y, s, a, on=False, size=22, dark=False):
    w = text_w(s, "Inter-600", size) + 34
    h = size + 22
    if dark:
        rrect(c, (x, y, w, h), h / 2, WHITE, 0.08 * a)
        rrect(c, (x, y, w, h), h / 2, CYAN_L if on else ICE, (0.9 if on else 0.4) * a, 1.6)
        draw_text(c, s, x + 17, y + h / 2 + size * 0.36, "Inter-600", size, WHITE, a)
    else:
        rrect(c, (x, y, w, h), h / 2, (227, 238, 255) if on else (245, 248, 254), a)
        rrect(c, (x, y, w, h), h / 2, ELECTRIC if on else (210, 223, 242), a, 1.4)
        draw_text(c, s, x + 17, y + h / 2 + size * 0.36, "Inter-600", size, ELECTRIC if on else MUTED, a)
    return w


# ---------------------------------------------------------------- the travelling product
ITEM, PRICE = "Basmati Rice 5 kg", 450


def bag_icon(c, x, y, s, a):
    rrect(c, (x, y, s, s), s * 0.24, (255, 239, 214), a)
    p = skia.Path()
    p.moveTo(x + s * 0.3, y + s * 0.28)
    p.lineTo(x + s * 0.7, y + s * 0.28)
    p.lineTo(x + s * 0.76, y + s * 0.8)
    p.lineTo(x + s * 0.24, y + s * 0.8)
    p.close()
    c.drawPath(p, paint((214, 150, 60), a))
    c.drawRect(R(x + s * 0.3, y + s * 0.42, s * 0.4, s * 0.12), paint(WHITE, 0.85 * a))


# ================================================================= 0–3 s · the question
def question(c, t):
    if t >= 3.2:
        return
    size = 80
    groups = [("Is your business", 0.1), (" ready for", 0.45), (" digital growth?", 0.8)]
    full = "".join(g for g, _ in groups)
    x = 960 - text_w(full, HEAD_F, size) / 2
    y = 560
    for g, tt in groups:
        rgb = CYAN_L if "digital" in g else WHITE
        line_piece(c, g, x, y, t, tt, 2.75, size=size, name=HEAD_F, rgb=rgb)
        x += text_w(g, HEAD_F, size)
    # the underline draws under "digital growth?"
    gx = 960 - text_w(full, HEAD_F, size) / 2 + text_w("Is your business ready for ", HEAD_F, size)
    gw = text_w("digital growth?", HEAD_F, size)
    u = travel(t, 1.25, 1.75) * (1 - ph(t, 2.75, 2.9))
    if u > 0:
        p = paint(CYAN, 1.0, 6)
        p.setStrokeCap(skia.Paint.kRound_Cap)
        c.drawLine(gx, y + 26, gx + gw * u, y + 26, p)


# ================================================================= 3–6 s · welcome
LOGO = (960 - 430, 380, 860, 860 * 424 / 1362)


def welcome(c, t):
    if not 2.9 <= t < 6.3:
        return
    a = 1 - ph(t, 5.8, 6.0)
    line_piece(c, "Welcome to", 960 - text_w("Welcome to", "Inter-500", 38) / 2, 330, t, 3.0, 5.8,
               size=38, name="Inter-500", rgb=ICE, rise=14)
    sel = OPEN_SEL.rect(t)[0]
    if sel is not None:
        c.save()
        c.clipRect(R(*sel), True)
        draw_logo(c, LOGO, a * ph(t, 3.2, 3.3))
        c.restore()
    words = [("Your Business.", 3.9), (" Our Technology.", 4.25)]
    size = 60
    x = 960 - text_w("Your Business. Our Technology.", HEAD_F, size) / 2
    for s, tt in words:
        line_piece(c, s, x, 790, t, tt, 5.8, size=size, name=HEAD_F, rgb=WHITE if tt < 4 else CYAN_L)
        x += text_w(s, HEAD_F, size)


OPEN_SEL = Selection(keys=[(3.2, (958, 520, 4, 4), 0.01, None), (3.2, pad(LOGO, 30), 0.34, None)],
                     visible=[(3.2, 4.4)])


# ================================================================= 6–10 s · offline billing
POS = (330, 262, 1260, 660)
BILL = [(ITEM, 1, 450, 6.5), ("Toothpaste 150 g", 1, 95, 7.0), ("Milk 1 L", 2, 56, 7.5)]
AUDIENCE = [("Small stores", 8.0), ("Supermarkets", 8.25), ("Medical shops", 8.5)]


def bill_row_rect(k):
    x, y, w, h = POS
    return (x + 40, y + 160 + k * 90, 760, 74)


def offline(c, t):
    if not 6.0 <= t < 10.0:
        return
    a = fade(t, 6.0, 6.18)
    x, y, w, h = POS
    k_in = settle(t, 6.0, 6.32)
    c.save()
    c.translate(0, (1 - k_in) * 50)
    card(c, POS, a)
    content = fade(t, 6.12, 6.3, 9.85, 10.0)
    # header
    draw_text(c, "Billing", x + 40, y + 62, "Inter-600", 30, NAVY, content)
    draw_text(c, "Your Business", x + 160, y + 62, "Inter-500", 24, MUTED, content)
    ox = x + 450
    rrect(c, (ox, y + 34, 196, 40), 20, (255, 244, 229), content)
    c.drawCircle(ox + 22, y + 54, 6, paint((214, 120, 20), content))
    draw_text(c, "Offline mode", ox + 38, y + 62, "Inter-600", 19, (176, 96, 10), content)
    example_pill(c, x + w - 40, y + 36, content)
    # column heads
    draw_text(c, "ITEM", x + 56, y + 136, "Inter-600", 16, MUTED, content)
    draw_text(c, "QTY", x + 580, y + 136, "Inter-600", 16, MUTED, content)
    draw_text(c, "AMOUNT", x + 784, y + 136, "Inter-600", 16, MUTED, content, align="right")
    total = 0
    for k, (name, qty, price, tt) in enumerate(BILL):
        if t < tt:
            continue
        q = arrive(t, tt, tt + 0.22)
        ra = content * ph(t, tt, tt + 0.1)
        rx, ry, rw, rh = bill_row_rect(k)
        ry += (1 - q) * 16
        rrect(c, (rx, ry, rw, rh), 12, (227, 246, 252) if k == 0 else (247, 249, 253), ra)
        if k == 0:
            bag_icon(c, rx + 14, ry + 17, 40, ra)
        else:
            rrect(c, (rx + 14, ry + 17, 40, 40), 10, ICE, ra * 0.6)
        draw_text(c, name, rx + 70, ry + 46, "Inter-600", 24, NAVY, ra)
        draw_text(c, str(qty), rx + 548, ry + 46, "Inter-500", 24, NAVY, ra)
        money(c, price * qty, rx + rw - 16, ry + 46, 24, NAVY, ra, align="right")
        total += price * qty
    # total panel
    px, py = x + 840, y + 150
    rrect(c, (px, py, 380, 300), 18, (16, 42, 76), content)
    draw_text(c, "TOTAL", px + 30, py + 54, "Inter-600", 18, ICE, content)
    money(c, total, px + 30, py + 124, 56, WHITE, content)
    pr = ph(t, 9.1, 9.25)
    btn = (px + 30, py + 190, 320, 70)
    rrect(c, btn, 14, GREEN if t >= 9.1 else ELECTRIC, content)
    label = "Bill printed" if t >= 9.1 else "Print bill"
    draw_text(c, label, btn[0] + btn[2] / 2 + (14 if pr else 0), btn[1] + 45, "Inter-600", 26, WHITE, content, align="center")
    if t >= 9.1:
        tick(c, btn[0] + 70, btn[1] + 35, 18, WHITE, content * pr, 3)
    # audience
    ax = x + 40
    draw_text(c, "Made for", ax, y + h - 52, "Inter-500", 22, MUTED, content * ph(t, 7.9, 8.0))
    ax += text_w("Made for", "Inter-500", 22) + 18
    for s, tt in AUDIENCE:
        q = ph(t, tt, tt + 0.12)
        if q > 0:
            ax += chip(c, ax, y + h - 84, s, content * q, on=True) + 12
    c.restore()
    headline(c, "Smart offline billing software.", t, 6.05, 9.88)


# ================================================================= 10–14 s · online billing
TABS = [("Billing", 10.6), ("Inventory", 11.2), ("Operations", 11.8)]
STOCK = [(ITEM, 120), ("Sunflower Oil 1 L", 64), ("Sugar 1 kg", 210), ("Toothpaste 150 g", 88)]
SITES = [("Wholesale centre", 12.4), ("Warehouse", 12.65)]


def tab_rect(k):
    x, y, w, h = POS
    xs = [x + 300 + sum(text_w(s, "Inter-600", 22) + 60 for s, _ in TABS[:j]) for j in range(len(TABS))]
    return (xs[k], y + 32, text_w(TABS[k][0], "Inter-600", 22) + 40, 46)


def stock_row_rect(k):
    x, y, w, h = POS
    return (x + 300, y + 168 + k * 84, 920, 70)


def online(c, t):
    if not 10.0 <= t < 14.0:
        return
    x, y, w, h = POS
    card(c, POS, 1.0)
    content = fade(t, 10.12, 10.3, 13.85, 14.0)
    # sidebar: locations that stay in sync
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*POS), 22, 22), True)
    c.drawRect(R(x, y, 260, h), paint(NAVY, content))
    c.restore()
    draw_text(c, "Online billing", x + 30, y + 64, "Inter-600", 24, WHITE, content)
    draw_text(c, "LOCATIONS", x + 30, y + 140, "Inter-600", 15, ICE, content)
    for k, (s, tt) in enumerate(SITES):
        q = ph(t, tt, tt + 0.14)
        yy = y + 190 + k * 60
        rrect(c, (x + 22, yy - 30, 216, 46), 10, (40, 70, 115), content * q)
        c.drawCircle(x + 44, yy - 7, 6, paint((111, 227, 165), content * q))
        draw_text(c, s, x + 60, yy, "Inter-500", 19, WHITE, content * q)
    sync = ph(t, 12.9, 13.05)
    draw_text(c, "All locations in sync", x + 30, y + h - 40, "Inter-500", 17, (111, 227, 165), content * sync)
    # tabs
    active = max((k for k, (_, tt) in enumerate(TABS) if t >= tt), default=-1)
    for k, (s, tt) in enumerate(TABS):
        tx, ty, tw, th = tab_rect(k)
        on = k == active
        rrect(c, (tx, ty, tw, th), 23, (227, 238, 255) if on else (245, 248, 254), content)
        draw_text(c, s, tx + 20, ty + 31, "Inter-600", 22, ELECTRIC if on else MUTED, content)
    example_pill(c, x + w - 40, y + 38, content)
    # Billing tab: the bill rung up at the shop counter, already synced
    SWAP = 11.2
    c.save()
    c.clipRect(R(x + 272, y + 110, w - 284, h - 120), True)
    for k, (name, qty, price, _) in enumerate(BILL):
        tt = 10.35 + k * 0.08
        out = travel(t, SWAP + k * 0.03, SWAP + 0.3 + k * 0.03)
        if out >= 1:
            break
        q = arrive(t, tt, tt + 0.22)
        ra = content * ph(t, tt, tt + 0.1) * (1 - out) ** 2
        rx, ry, rw, rh = stock_row_rect(k)
        rx -= out * 260
        ry += (1 - q) * 14
        rrect(c, (rx, ry, rw, rh), 12, (227, 246, 252) if k == 0 else (247, 249, 253), ra)
        if k == 0:
            bag_icon(c, rx + 14, ry + 15, 40, ra)
        else:
            rrect(c, (rx + 14, ry + 15, 40, 40), 10, ICE, ra * 0.6)
        draw_text(c, name, rx + 70, ry + 44, "Inter-600", 24, NAVY, ra)
        draw_text(c, f"× {qty}", rx + 470, ry + 44, "Inter-500", 22, MUTED, ra)
        rrect(c, (rx + 600, ry + 20, 170, 32), 16, (227, 246, 236), ra)
        draw_text(c, "Synced", rx + 640, ry + 42, "Inter-600", 18, GREEN, ra)
        money(c, price * qty, rx + rw - 30, ry + 44, 24, NAVY, ra, align="right")
    if t < SWAP + 0.3:
        draw_text(c, "TODAY'S BILLS · FROM THE COUNTER", x + 320, y + 152, "Inter-600", 15, MUTED, content * (1 - ph(t, SWAP, SWAP + 0.15)))
    # Inventory tab: the same sale takes one bag off the stock
    head_a = content * ph(t, SWAP + 0.15, SWAP + 0.3)
    draw_text(c, "ITEM", x + 320, y + 152, "Inter-600", 15, MUTED, head_a)
    draw_text(c, "IN STOCK", x + 1190, y + 152, "Inter-600", 15, MUTED, head_a, align="right")
    sweep = ph(t, 12.9, 13.45)
    for k, (name, qty) in enumerate(STOCK):
        tt = SWAP + 0.14 + k * 0.04
        if t < tt:
            continue
        q = arrive(t, tt, tt + 0.3)
        ra = content * ph(t, tt, tt + 0.1)
        rx, ry, rw, rh = stock_row_rect(k)
        rx += (1 - q) * 260
        rrect(c, (rx, ry, rw, rh), 12, (227, 246, 252) if k == 0 else (247, 249, 253), ra)
        if k == 0:
            bag_icon(c, rx + 14, ry + 15, 40, ra)
        else:
            rrect(c, (rx + 14, ry + 15, 40, 40), 10, ICE, ra * 0.6)
        draw_text(c, name, rx + 70, ry + 44, "Inter-600", 24, NAVY, ra)
        lit = max(0.0, 1 - abs(sweep * 4.6 - k - 0.3) * 1.4) if 0 < sweep < 1 else 0.0
        if lit > 0:
            rrect(c, (rx, ry, rw, rh), 12, CYAN, 0.22 * lit * ra)
        shown = qty - (1 if (k == 0 and t >= 11.5) else 0)
        bar = shown / 220
        rrect(c, (rx + 470, ry + 30, 220, 10), 5, LINE, ra)
        rrect(c, (rx + 470, ry + 30, 220 * bar, 10), 5, CYAN if k else ELECTRIC, ra)
        draw_text(c, str(shown), rx + rw - 30, ry + 44, "Inter-600", 24, NAVY, ra, align="right")
        if k == 0 and 11.5 <= t < 12.3:
            f = 1 - ph(t, 11.5, 12.3)
            draw_text(c, "−1 sold", rx + rw - 90, ry + 44, "Inter-600", 20, GREEN, ra * f, align="right")
    c.restore()
    headline(c, "Online billing, from anywhere.", t, 10.05, 13.88)


# ================================================================= 14–18 s · websites, web apps, e-commerce
SHOP = (330, 262, 1260, 660)
PRODUCTS = [(ITEM, 450), ("Sunflower Oil 1 L", 165), ("Sugar 1 kg", 48), ("Green Tea 100 g", 140)]


def product_rect(k):
    x, y, w, h = SHOP
    return (x + 40 + k * 300, y + 330, 280, 300)


def cart_button(k):
    px, py, pw, ph_ = product_rect(k)
    return (px + 18, py + 236, pw - 36, 46)


def web(c, t):
    if not 14.0 <= t < 18.0:
        return
    x, y, w, h = SHOP
    card(c, SHOP, 1.0)
    content = fade(t, 14.12, 14.3, 17.85, 18.0)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*SHOP), 22, 22), True)
    c.drawRect(R(x, y, w, 56), paint((241, 245, 252), content))
    for k, cc in enumerate([(255, 95, 87), (254, 188, 46), (40, 200, 64)]):
        c.drawCircle(x + 28 + k * 22, y + 28, 7, paint(cc, content))
    rrect(c, (x + w / 2 - 190, y + 15, 380, 26), 13, WHITE, content)
    draw_text(c, "Your Business · Online store", x + w / 2, y + 34, "Inter-500", 15, MUTED, content, align="center")
    # hero banner
    hb = arrive(t, 14.3, 14.6)
    sh = skia.GradientShader.MakeLinear([skia.Point(x, y + 80), skia.Point(x + w, y + 300)], [col(ELECTRIC, content), col(CYAN, content)])
    c.drawRRect(skia.RRect.MakeRectXY(R(x + 40, y + 84 + (1 - hb) * 20, w - 80, 210), 16, 16), skia.Paint(Shader=sh, AntiAlias=True))
    draw_text(c, "Your Business", x + 80, y + 168 + (1 - hb) * 20, "SpaceGrotesk-600", 50, WHITE, content * hb)
    draw_text(c, "Order online. Delivered to your door.", x + 80, y + 216 + (1 - hb) * 20, "Inter-500", 24, WHITE, 0.9 * content * hb)
    c.restore()
    cart_n = 1 if t >= 16.25 else 0
    rrect(c, (x + w - 170, y + 112, 110, 46), 23, WHITE, content * hb)
    draw_text(c, "Cart", x + w - 150, y + 143, "Inter-600", 21, NAVY, content * hb)
    if cart_n:
        pop = settle(t, 16.25, 16.45)
        c.drawCircle(x + w - 80, y + 135, 15 * pop, paint(RED, content))
        draw_text(c, "1", x + w - 80, y + 142, "Inter-600", 19, WHITE, content * pop, align="center")
    for k, (name, price) in enumerate(PRODUCTS):
        tt = 14.5 + k * 0.125
        q = settle(t, tt, tt + 0.28)
        ra = content * ph(t, tt, tt + 0.1)
        px, py, pw, ph2 = product_rect(k)
        dy = (1 - q) * 40
        py += dy
        rrect(c, (px, py, pw, ph2), 16, (247, 249, 253), ra)
        rrect(c, (px, py, pw, ph2), 16, LINE, ra, 1.4)
        if k == 0:
            bag_icon(c, px + pw / 2 - 45, py + 22, 90, ra)
        else:
            rrect(c, (px + pw / 2 - 45, py + 22, 90, 90), 20, ICE, ra * 0.55)
        draw_text(c, name, px + 18, py + 150, "Inter-600", 21, NAVY, ra)
        money(c, price, px + 18, py + 190, 24, ELECTRIC, ra)
        bx, by, bw, bh = cart_button(k)
        added = k == 0 and t >= 16.25
        rrect(c, (bx, by + dy, bw, bh), 12, GREEN if added else NAVY, ra)
        draw_text(c, "Added" if added else "Add to cart", bx + bw / 2, by + dy + 31, "Inter-600", 20, WHITE, ra, align="center")
    example_pill(c, x + w - 24, y + 12, content)
    toast_a = content * ph(t, 16.9, 17.02)
    if toast_a > 0:
        q = arrive(t, 16.9, 17.15)
        tx, ty = x + w - 40 - 330, y + 250 + (1 - q) * 24
        shadow(c, (tx, ty, 330, 64), 14, 0.3 * toast_a, 14, 8)
        rrect(c, (tx, ty, 330, 64), 14, NAVY, toast_a)
        c.drawCircle(tx + 34, ty + 32, 14, paint(GREEN, toast_a))
        tick(c, tx + 34, ty + 32, 13, WHITE, toast_a, 2.6)
        draw_text(c, "Order placed", tx + 62, ty + 30, "Inter-600", 21, WHITE, toast_a)
        draw_text(c, ITEM, tx + 62, ty + 52, "Inter-500", 16, ICE, toast_a)
    headline(c, "Websites, web apps and e-commerce.", t, 14.05, 17.88)


# ================================================================= 18–22 s · Google Business Profile
MAP = (330, 262, 640, 660)
LISTING = (1000, 262, 590, 660)


def map_card(c, t, a):
    x, y, w, h = MAP
    card(c, MAP, a)
    route = travel(t, 20.7, 21.5)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*MAP), 22, 22), True)
    c.drawRect(R(*MAP), paint((233, 240, 250), a))
    road = paint(WHITE, a, 22)
    for (x1, y1, x2, y2) in [(x - 20, y + 200, x + w + 20, y + 320), (x + 220, y - 20, x + 300, y + h + 20),
                             (x - 20, y + 520, x + w + 20, y + 480), (x + 470, y - 20, x + 430, y + h + 20)]:
        c.drawLine(x1, y1, x2, y2, road)
    c.drawRect(R(x + 320, y + 340, 100, 120), paint((210, 236, 216), a))
    c.drawRect(R(x + 40, y + 360, 150, 100), paint((222, 230, 244), a))
    if route > 0:
        path = skia.Path()
        path.moveTo(x + 40, y + 600)
        path.lineTo(x + 250, y + 540)
        path.lineTo(x + 280, y + 330)
        path.lineTo(x + 360, y + 300)
        pm = skia.PathMeasure(path, False)
        seg = skia.Path()
        pm.getSegment(0, pm.getLength() * route, seg, True)
        rp = paint(ELECTRIC, a, 9)
        rp.setStrokeCap(skia.Paint.kRound_Cap)
        rp.setStrokeJoin(skia.Paint.kRound_Join)
        c.drawPath(seg, rp)
        c.drawCircle(x + 40, y + 600, 11, paint(WHITE, a))
        c.drawCircle(x + 40, y + 600, 11, paint(ELECTRIC, a, 4))
    c.restore()
    drop = settle(t, 18.4, 18.75)
    px, py = x + 360, y + 300 - (1 - drop) * 120
    if t >= 18.4:
        c.drawOval(R(px - 22, y + 300 - 6, 44, 12), paint((0, 10, 30), 0.25 * a * drop))
        pin = skia.Path()
        pin.moveTo(px, py)
        pin.cubicTo(px - 30, py - 40, px - 34, py - 64, px - 34, py - 76)
        pin.cubicTo(px - 34, py - 98, px - 18, py - 112, px, py - 112)
        pin.cubicTo(px + 18, py - 112, px + 34, py - 98, px + 34, py - 76)
        pin.cubicTo(px + 34, py - 64, px + 30, py - 40, px, py)
        c.drawPath(pin, paint(RED, a * ph(t, 18.4, 18.45)))
        c.drawCircle(px, py - 76, 12, paint(WHITE, a * ph(t, 18.4, 18.45)))
        if t >= 18.75:
            ring = ph(t, 18.75, 19.5)
            c.drawCircle(px, y + 300, 20 + 70 * ring, paint(RED, a * (1 - ring) * 0.6, 3))
    return px, y + 300


CHECKS = [("Profile set up", 19.6), ("Managed for you", 20.1)]


def gbp(c, t):
    if not 18.0 <= t < 22.0:
        return
    content = fade(t, 18.1, 18.28, 21.85, 22.0)
    # The website card splits along a seam into the map and the profile.
    p = travel(t, 18.0, 18.3)
    card(c, (330, 262, lerp(660, 640, p), 660), 1.0)
    card(c, (lerp(970, 1000, p), 262, lerp(620, 590, p), 660), 1.0)
    map_card(c, t, content)
    x, y, w, h = LISTING
    c.save()
    card(c, LISTING, content * ph(t, 18.15, 18.3))
    a = content * ph(t, 18.3, 18.45)
    draw_text(c, "GOOGLE BUSINESS PROFILE", x + 40, y + 62, "Inter-600", 17, ELECTRIC, a)
    example_pill(c, x + w - 40, y + 38, a)
    draw_text(c, "Your Business", x + 40, y + 128, "SpaceGrotesk-600", 44, NAVY, a)
    draw_text(c, "Supermarket", x + 40, y + 172, "Inter-500", 24, MUTED, a)
    for k, s in enumerate(["Call", "Directions", "Website"]):
        bx = x + 40 + k * 172
        pressed = k == 1 and t >= 20.6
        rrect(c, (bx, y + 210, 158, 54), 27, ELECTRIC if pressed else (227, 238, 255), a)
        draw_text(c, s, bx + 79, y + 245, "Inter-600", 21, WHITE if pressed else ELECTRIC, a, align="center")
    rows = [("Address", "Your street, your city"), ("Hours", "Open today"), ("Phone", "Your number")]
    for k, (lab, val) in enumerate(rows):
        yy = y + 330 + k * 58
        c.drawLine(x + 40, yy - 38, x + w - 40, yy - 38, paint(LINE, a, 1.4))
        draw_text(c, lab, x + 40, yy, "Inter-500", 22, MUTED, a)
        draw_text(c, val, x + w - 40, yy, "Inter-600", 22, NAVY, a, align="right")
    for k, (s, tt) in enumerate(CHECKS):
        cq = ph(t, tt, tt + 0.14)
        if cq <= 0:
            continue
        yy = y + 540 + k * 56 + (1 - arrive(t, tt, tt + 0.2)) * 10
        c.drawCircle(x + 56, yy - 8, 15, paint(GREEN, a * cq))
        tick(c, x + 56, yy - 8, 14, WHITE, a * cq, 2.8)
        draw_text(c, s, x + 84, yy, "Inter-600", 24, NAVY, a * cq)
    c.restore()
    headline(c, "Google Business Profile, set up and managed.", t, 18.05, 21.88, size=68)


# ================================================================= 22–26 s · WhatsApp AI agents
CHAT = (610, 262, 700, 660)
MSGS = [
    ("in", "Do you have Basmati Rice 5 kg?", 22.5),
    ("out", "Yes, it's in stock. Shall I keep one for you?", 23.4),
    ("in", "Yes please.", 24.2),
    ("out", "Done. It's ready for pick-up today.", 24.9),
]


def msg_rect(k, t):
    side, s, tt = MSGS[k]
    w = min(520, text_w(s, "Inter-500", 25) + 44)
    x0, y0, w0, h0 = CHAT
    y = y0 + 130 + k * 108
    x = x0 + 34 if side == "in" else x0 + w0 - 34 - w
    return (x, y, w, 78)


def whatsapp(c, t):
    if not 22.0 <= t < 26.0:
        return
    content = fade(t, 22.1, 22.28, 25.85, 26.0)
    x, y, w, h = CHAT
    if t < 22.32:
        p = travel(t, 22.0, 22.3)
        card(c, lerp_r(MAP, CHAT, p), 1.0)
        card(c, lerp_r(LISTING, CHAT, p), 1.0)
    c.save()
    card(c, CHAT, content)
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*CHAT), 22, 22), True)
    c.drawRect(R(x, y, w, 96), paint((18, 140, 126), content))
    c.drawRect(R(x, y + 96, w, h - 96), paint((240, 244, 241), content))
    c.restore()
    c.drawCircle(x + 56, y + 48, 26, paint(WHITE, 0.9 * content))
    draw_text(c, "YB", x + 56, y + 56, "Inter-600", 20, (18, 140, 126), content, align="center")
    draw_text(c, "Your Business", x + 98, y + 42, "Inter-600", 25, WHITE, content)
    draw_text(c, "WhatsApp AI agent · replies instantly", x + 98, y + 72, "Inter-500", 18, (220, 248, 240), content)
    example_pill(c, x + w - 30, y + 32, content)
    for k, (side, s, tt) in enumerate(MSGS):
        if side == "out":
            typing = 0.45
            if tt - typing <= t < tt:
                bx, by, bw, bh = msg_rect(k, t)
                rrect(c, (bx + bw - 96, by, 96, 56), 18, (220, 248, 198), content)
                for d in range(3):
                    bounce = math.sin(t * 12 - d * 0.9) * 4
                    c.drawCircle(bx + bw - 70 + d * 20, by + 28 + bounce, 5, paint((80, 140, 110), content))
        if t < tt:
            continue
        q = arrive(t, tt, tt + 0.22)
        a = content * ph(t, tt, tt + 0.1)
        bx, by, bw, bh = msg_rect(k, t)
        by += (1 - q) * 14
        rrect(c, (bx, by, bw, bh), 18, WHITE if side == "in" else (220, 248, 198), a)
        draw_text(c, s, bx + 22, by + 48, "Inter-500", 25, NAVY, a)
        if side == "out":
            draw_text(c, "AI agent", bx + bw - 16, by + bh + 22, "Inter-600", 15, (18, 140, 126), a, align="right")
    c.restore()
    headline(c, "WhatsApp AI agents answer enquiries.", t, 22.05, 25.88)


# ================================================================= 26–30 s · CRM
BOARD = (290, 262, 1340, 660)
COLS = ["Customers", "Sales", "Follow-ups"]
MOVES = [26.6, 27.6, 28.6]  # the enquiry arrives, becomes a sale, gets a follow-up


def col_rect(k):
    x, y, w, h = BOARD
    cw = (w - 80 - 40) / 3
    return (x + 40 + k * (cw + 20), y + 120, cw, h - 160)


def lead_rect(t):
    def slot(k):
        cx, cy, cw, ch = col_rect(k)
        return (cx + 18, cy + 70, cw - 36, 150)

    r = slot(0)
    for k in (1, 2):
        r = lerp_r(r, slot(k), travel(t, MOVES[k], MOVES[k] + 0.34))
    return r


def crm(c, t):
    if not 26.0 <= t < 30.0:
        return
    content = fade(t, 26.1, 26.28, 29.85, 30.0)
    x, y, w, h = BOARD
    k_in = settle(t, 26.0, 26.32)
    c.save()
    c.translate(0, (1 - k_in) * 50)
    card(c, BOARD, content)
    draw_text(c, "Customised CRM", x + 40, y + 70, "Inter-600", 30, NAVY, content)
    draw_text(c, "Your Business", x + 300, y + 70, "Inter-500", 24, MUTED, content)
    example_pill(c, x + w - 40, y + 42, content)
    stage = sum(t >= m for m in MOVES)
    for k, name in enumerate(COLS):
        cx, cy, cw, ch = col_rect(k)
        on = stage - 1 == k
        rrect(c, (cx, cy, cw, ch), 16, (238, 245, 255) if on else (247, 249, 253), content)
        rrect(c, (cx, cy, cw, ch), 16, ELECTRIC if on else LINE, content, 1.6 if on else 1.2)
        draw_text(c, name.upper(), cx + 20, cy + 42, "Inter-600", 18, ELECTRIC if on else MUTED, content)
        for j in range(2):
            gy = cy + 250 + j * 96
            rrect(c, (cx + 18, gy, cw - 36, 80), 12, WHITE, content)
            rrect(c, (cx + 18, gy, cw - 36, 80), 12, LINE, content, 1.2)
            rrect(c, (cx + 36, gy + 22, cw * 0.4, 12), 6, SOFT, content)
            rrect(c, (cx + 36, gy + 46, cw * 0.6, 10), 5, LINE, content)
    if t >= MOVES[0]:
        q = arrive(t, MOVES[0], MOVES[0] + 0.25)
        a = content * ph(t, MOVES[0], MOVES[0] + 0.1)
        lx, ly, lw, lh = lead_rect(t)
        ly += (1 - q) * 20
        shadow(c, (lx, ly, lw, lh), 14, 0.25 * a, 16, 10)
        rrect(c, (lx, ly, lw, lh), 14, WHITE, a)
        rrect(c, (lx, ly, lw, lh), 14, ELECTRIC, a, 2)
        draw_text(c, "WhatsApp enquiry", lx + 20, ly + 38, "Inter-600", 17, (18, 140, 126), a)
        bag_icon(c, lx + 20, ly + 56, 44, a)
        draw_text(c, ITEM, lx + 76, ly + 86, "Inter-600", 21, NAVY, a)
        status = ["New customer", "Sale closed", "Follow-up set"][stage - 1]
        sc = [ELECTRIC, GREEN, (214, 120, 20)][stage - 1]
        draw_text(c, status, lx + 20, ly + 130, "Inter-600", 19, sc, a)
        if stage >= 2:
            money(c, PRICE, lx + lw - 20, ly + 130, 21, NAVY, a, align="right")
    c.restore()
    headline(c, "Manage customers, sales and follow-ups.", t, 26.05, 29.88, size=72)


# ================================================================= 30–34 s · everything, built around the business
TILES = [offline, online, web, gbp, whatsapp, crm]
TILE_T = [9.6, 13.4, 17.4, 21.4, 25.6, 29.4]


@lru_cache(None)
def tile_image(k):
    """A finished state of each earlier scene, rendered once, headline removed."""
    s = skia.Surface(W, H)
    cc = s.getCanvas()
    cc.clear(skia.Color4f(0, 0, 0, 0))
    cc.save()
    cc.clipRect(R(0, 240, W, H - 240))
    TILES[k](cc, TILE_T[k])
    cc.restore()
    return s.makeImageSnapshot().makeSubset(skia.IRect.MakeXYWH(270, 240, 1380, 700))


def tile_dest(k):
    col_, row = k % 3, k // 3
    tw, th = 460, 233
    return (960 - 1.5 * tw - 30 + col_ * (tw + 30), 380 + row * (th + 30), tw, th)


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
        src = (dest[0] + 120 * (k % 3 - 1), dest[1] + 160, dest[2], dest[3])
        r = lerp_r(src, dest, q)
        v0 = 31.0 + k * 0.45
        lift = ph(t, v0, v0 + 0.12) * (1 - ph(t, v0 + 0.45, v0 + 0.6))
        if lift > 0:
            r = pad(r, 10 * lift)
        rrect(c, pad(r, 6), 16, WHITE, 0.06 * a)
        c.drawImageRect(tile_image(k), R(*r), skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kNone),
                        skia.Paint(Alphaf=a, AntiAlias=True))
    line_piece(c, "From billing software", 960 - text_w("From billing software", HEAD_F, 66) / 2, 200, t, 30.1, 33.85, size=66, name=HEAD_F, rgb=ICE)
    s = "to complete business applications."
    line_piece(c, s, 960 - text_w(s, HEAD_F, 66) / 2, 290, t, 30.75, 33.85, size=66, name=HEAD_F)


# ================================================================= 34–40 s · end
END_LOGO = (960 - 420, 250, 840, 840 * 424 / 1362)


def ending(c, t):
    if t < 33.9:
        return
    sel = END_SEL.rect(t)[0]
    if sel is not None:
        c.save()
        c.clipRect(R(*sel), True)
        draw_logo(c, END_LOGO, ph(t, 34.0, 34.12))
        c.restore()
    s = "We build technology around your business needs."
    line_piece(c, s, 960 - text_w(s, "Inter-500", 34) / 2, 590, t, 34.4, None, size=34, name="Inter-500", rgb=ICE, rise=14)
    words = [("Your Business.", 35.0), (" Our Technology.", 35.35)]
    size = 64
    x = 960 - text_w("Your Business. Our Technology.", HEAD_F, size) / 2
    for s, tt in words:
        line_piece(c, s, x, 690, t, tt, None, size=size, name=HEAD_F, rgb=WHITE if tt < 35.2 else CYAN_L)
        x += text_w(s, HEAD_F, size)
    # call to action
    q = settle(t, 36.0, 36.3)
    a = ph(t, 36.0, 36.12)
    label = "Visit iyanext.com"
    bw = text_w(label, "Inter-600", 32) + 72
    bx, by = 960 - bw / 2, 760 + (1 - q) * 16
    rrect(c, (bx, by, bw, 72), 36, ELECTRIC, a)
    draw_text(c, label, 960, by + 47, "Inter-600", 32, WHITE, a, align="center")
    s2 = "Let's build your digital future together."
    line_piece(c, s2, 960 - text_w(s2, "Inter-500", 30) / 2, 900, t, 36.6, None, size=30, name="Inter-500", rgb=ICE, rise=12)


END_SEL = Selection(keys=[(33.9, (958, 380, 4, 4), 0.01, None), (34.0, pad(END_LOGO, 30), 0.34, None)],
                    visible=[(33.9, 35.0)])


# ================================================================= the selection frame through the middle scenes
def bill_row(k):
    return lambda t: pad(bill_row_rect(k), 6)


SEL = Selection(
    keys=[
        (6.5, bill_row(0), 0.14, None), (7.0, bill_row(1), 0.12, None), (7.5, bill_row(2), 0.12, None),
        (9.1, lambda t: pad((POS[0] + 870, POS[1] + 340, 320, 70), 8), 0.14, None),
        (10.6, lambda t: pad(tab_rect(0), 6), 0.14, None), (11.2, lambda t: pad(tab_rect(1), 6), 0.12, None),
        (11.5, lambda t: pad(stock_row_rect(0), 6), 0.14, None),
        (11.8, lambda t: pad(tab_rect(2), 6), 0.12, None),
        (12.4, lambda t: (POS[0] + 14, POS[1] + 150, 232, 120), 0.14, None),
        (14.5, lambda t: pad(product_rect(0), 8), 0.16, None),
        (16.25, lambda t: pad(cart_button(0), 6), 0.14, None),
        (16.9, lambda t: pad((SHOP[0] + SHOP[2] - 370, SHOP[1] + 250, 330, 64), 6), 0.14, None),
        (18.75, lambda t: (MAP[0] + 300, MAP[1] + 170, 120, 150), 0.16, None),
        (19.6, lambda t: (LISTING[0] + 26, LISTING[1] + 500, LISTING[2] - 52, 120), 0.16, None),
        (20.6, lambda t: pad((LISTING[0] + 40 + 172, LISTING[1] + 210, 158, 54), 6), 0.14, None),
        (21.5, lambda t: (MAP[0] + 300, MAP[1] + 170, 120, 150), 0.16, None),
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
    work = HERE / "work"
    work.mkdir(exist_ok=True)
    if cmd == "still":
        for s_ in sys.argv[2:]:
            t = float(s_)
            img = scene(t, round(t * FPS))
            skia.Image.fromarray(np.dstack([img, np.full(img.shape[:2], 255, np.uint8)])).save(str(work / f"still-{t:05.2f}.png"))
    else:
        out = work / "picture.mp4"
        st.render(scene, str(out), SECONDS, fps=FPS, samples=samples, threads=6,
                  cache=str(work / "parts"), chunk=240, inputs=[__file__, str(ROOT / "film.py")], revision="r5")
        print(out)
