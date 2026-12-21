"""IYANEXT launch film. 1920x1080, 60 fps, 26 s, 120 BPM (one beat = 0.5 s = 30 frames).

Visual rule: one cyan selection frame finds the thing, then the work happens inside it.
Every line on screen comes from iyanext.com (tagline, services, the hero's automation and revenue
cards, the AI examples). Example data in the AI scenes is labelled "Example", as on the site.

Rebuild:  ~/.local/share/skill-envs/media/bin/python film.py [picture|still SECONDS|proof A B]
"""
import math
import sys
from functools import lru_cache
from pathlib import Path

import numpy as np
import skia

HERE = Path(__file__).resolve().parent
SKILL = Path.home() / ".claude/skills/cinetic-studio/scripts"
sys.path.insert(0, str(SKILL))
import stage as st  # noqa: E402

W, H, FPS, SECONDS = 1920, 1080, 60, 26.0

# ---------------------------------------------------------------- palette (site tokens)
NAVY_BG = (2, 20, 44)
NAVY = (16, 42, 76)          # #102A4C text on white
ELECTRIC = (22, 119, 232)    # #1677E8
CYAN = (53, 198, 232)        # #35C6E8
CYAN_L = (98, 217, 245)      # #62D9F5
ICE = (169, 201, 255)        # #A9C9FF
PALE = (237, 244, 255)       # #EDF4FF
WHITE = (255, 255, 255)
GREEN = (31, 170, 91)
RED = (229, 52, 60)


def col(rgb, a=1.0):
    return skia.Color4f(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255, max(0.0, min(1.0, a)))


def paint(rgb, a=1.0, stroke=0.0, **kw):
    p = skia.Paint(AntiAlias=True, Color4f=col(rgb, a), **kw)
    if stroke:
        p.setStyle(skia.Paint.kStroke_Style)
        p.setStrokeWidth(stroke)
    return p


# ---------------------------------------------------------------- easing
def ph(t, a, b):
    return 0.0 if t <= a else 1.0 if t >= b else (t - a) / (b - a)


def arrive(t, a, b):
    return 1 - (1 - ph(t, a, b)) ** 4


def travel(t, a, b):
    x = ph(t, a, b)
    return x ** 2.15 / (x ** 2.15 + (1 - x) ** 2.15) if 0 < x < 1 else x


def settle(t, a, b):
    x = ph(t, a, b)
    return 1 - (1 - x) ** 3 * math.cos(5.1 * x)


def lerp(a, b, p):
    return a + (b - a) * p


def lerp_r(r0, r1, p):
    return tuple(lerp(x, y, p) for x, y in zip(r0, r1))


def fade(t, a_in, b_in, a_out=None, b_out=None):
    v = ph(t, a_in, b_in)
    if a_out is not None:
        v *= 1 - ph(t, a_out, b_out)
    return v


# ---------------------------------------------------------------- fonts
@lru_cache(None)
def face(name):
    return skia.Typeface.MakeFromFile(str(HERE / "fonts" / f"{name}.ttf"))


@lru_cache(None)
def font(name, size):
    f = skia.Font(face(name), size)
    f.setSubpixel(True)
    f.setEdging(skia.Font.Edging.kAntiAlias)
    return f


def text_w(s, name, size):
    return font(name, size).measureText(s)


def draw_text(c, s, x, y, name, size, rgb, a=1.0, blur=0.0, align="left"):
    if a <= 0.003 or not s:
        return
    f = font(name, size)
    w = f.measureText(s)
    if align == "center":
        x -= w / 2
    elif align == "right":
        x -= w
    p = paint(rgb, a)
    if blur > 0.05:
        p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur))
    c.drawString(s, x, y, f, p)


# ---------------------------------------------------------------- shapes
def R(x, y, w, h):
    return skia.Rect.MakeXYWH(x, y, w, h)


def rrect(c, r, rad, rgb, a=1.0, stroke=0.0):
    if a <= 0.003:
        return
    c.drawRRect(skia.RRect.MakeRectXY(R(*r), rad, rad), paint(rgb, a, stroke))


def shadow(c, r, rad, a=0.35, blur=26, dy=18):
    if a <= 0.003:
        return
    p = paint((0, 6, 20), a)
    p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, blur))
    x, y, w, h = r
    c.drawRRect(skia.RRect.MakeRectXY(R(x + 6, y + dy, w - 12, h), rad, rad), p)


def pad(r, p):
    x, y, w, h = r
    return (x - p, y - p, w + 2 * p, h + 2 * p)


def tick(c, cx, cy, s, rgb, a=1.0, width=3.2):
    p = skia.Path()
    p.moveTo(cx - 0.45 * s, cy + 0.02 * s)
    p.lineTo(cx - 0.12 * s, cy + 0.32 * s)
    p.lineTo(cx + 0.48 * s, cy - 0.3 * s)
    pt = paint(rgb, a, width)
    pt.setStrokeCap(skia.Paint.kRound_Cap)
    pt.setStrokeJoin(skia.Paint.kRound_Join)
    c.drawPath(p, pt)


# ---------------------------------------------------------------- background (static)
@lru_cache(None)
def background():
    s = skia.Surface(W, H)
    c = s.getCanvas()
    c.clear(col(NAVY_BG))
    glow = skia.GradientShader.MakeRadial(
        skia.Point(960, 560), 1150, [col((18, 70, 150), 0.55), col(NAVY_BG, 0.0)]
    )
    c.drawRect(R(0, 0, W, H), skia.Paint(Shader=glow))
    grid = paint(CYAN_L, 0.045, 1)
    for x in range(0, W + 1, 60):
        c.drawLine(x + 0.5, 0, x + 0.5, H, grid)
    for y in range(0, H + 1, 60):
        c.drawLine(0, y + 0.5, W, y + 0.5, grid)
    vign = skia.GradientShader.MakeRadial(
        skia.Point(960, 540), 1250, [col(NAVY_BG, 0.0), col((0, 8, 22), 0.75)], [0.55, 1.0]
    )
    c.drawRect(R(0, 0, W, H), skia.Paint(Shader=vign))
    return s.makeImageSnapshot()


# ---------------------------------------------------------------- logo (eagle + wordmark)
LOGO_SRC = (94, 202, 1362, 424)  # same crop as the site's Logo component (no old tagline)


@lru_cache(None)
def logo_image():
    d = skia.SVGDOM.MakeFromStream(skia.Stream.MakeFromFile(str(HERE / "assets/iyanext-logo-white.svg")))
    k = 2.0
    d.setContainerSize(skia.Size(1536, 1024))
    s = skia.Surface(int(1536 * k), int(1024 * k))
    c = s.getCanvas()
    c.clear(skia.Color4f(0, 0, 0, 0))
    c.scale(k, k)
    d.render(c)
    x, y, w, h = LOGO_SRC
    return s.makeImageSnapshot().makeSubset(skia.IRect.MakeXYWH(int(x * k), int(y * k), int(w * k), int(h * k)))


def draw_logo(c, r, a=1.0):
    if a <= 0.003:
        return
    c.drawImageRect(
        logo_image(), R(*r), skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kNone),
        skia.Paint(Alphaf=a, AntiAlias=True),
    )


# ---------------------------------------------------------------- the editorial line
LINE_FONT, LINE_SIZE, LINE_Y = "SpaceGrotesk-600", 84, 196


def line_piece(c, s, x, y, t, t_in, t_out=None, size=LINE_SIZE, rgb=WHITE, name=LINE_FONT, rise=26):
    """A word group that racks into focus on its own slot, then lifts away."""
    if t < t_in or (t_out is not None and t >= t_out + 0.14):
        return
    p_in = arrive(t, t_in, t_in + 0.22)
    a = ph(t, t_in, t_in + 0.12)
    dy = (1 - p_in) * rise
    blur = (1 - ph(t, t_in, t_in + 0.18)) * 7
    if t_out is not None and t >= t_out:
        q = travel(t, t_out, t_out + 0.14)
        a *= 1 - q
        dy -= q * 18
        blur = q * 5
    draw_text(c, s, x, y + dy, name, size, rgb, a, blur)


def prefix_line(c, t, prefix, parts, y=LINE_Y):
    """Stable prefix, swapping endings. The prefix keeps its x so the read never jumps."""
    longest = max(text_w(prefix + s, LINE_FONT, LINE_SIZE) for s, _, _ in parts)
    x0 = 960 - longest / 2
    first, last = parts[0][1], parts[-1][2]
    line_piece(c, prefix, x0, y, t, first, last)
    xs = x0 + text_w(prefix, LINE_FONT, LINE_SIZE)
    for s, a, b in parts:
        line_piece(c, s, xs, y, t, a + 0.08 if a > first else a, b)


def center_line(c, s, t, a, b, y=LINE_Y, size=LINE_SIZE):
    line_piece(c, s, 960 - text_w(s, LINE_FONT, size) / 2, y, t, a, b, size=size)


# ---------------------------------------------------------------- the selection frame
def sel_draw(c, r, a, t, label=None):
    if a <= 0.003:
        return
    x, y, w, h = r
    c.drawRect(R(x, y, w, h), paint(CYAN, 0.10 * a))
    p = paint(CYAN_L, a, 2.6)
    p.setPathEffect(skia.DashPathEffect.Make([13, 8], (-t * 70) % 21))
    c.drawRect(R(x, y, w, h), p)
    s = 11
    for cx, cy in ((x, y), (x + w, y), (x, y + h), (x + w, y + h)):
        c.drawRect(R(cx - s / 2, cy - s / 2, s, s), paint(WHITE, a))
        c.drawRect(R(cx - s / 2, cy - s / 2, s, s), paint(ELECTRIC, a, 2))
    if label:
        f = 20
        lw = text_w(label, "Inter-600", f) + 22
        rrect(c, (x, y - 40, lw, 32), 6, ELECTRIC, a)
        draw_text(c, label, x + 11, y - 17, "Inter-600", f, WHITE, a)


class Selection:
    """Keys: (time, target, duration, label). target is a rect or a function of t."""

    def __init__(self, keys, visible):
        self.keys = sorted(keys, key=lambda k: k[0])
        self.visible = visible

    @staticmethod
    def _eval(target, t):
        return target(t) if callable(target) else target

    def rect(self, t):
        prev = None
        for i, (k_t, target, dur, label) in enumerate(self.keys):
            if k_t > t:
                break
            prev = i
        if prev is None:
            return None, None
        k_t, target, dur, label = self.keys[prev]
        now = self._eval(target, t)
        if prev == 0:
            return now, label
        before = self._eval(self.keys[prev - 1][1], t)
        p = arrive(t, k_t, k_t + dur)
        return lerp_r(before, now, p), label

    def alpha(self, t):
        return max((fade(t, a, a + 0.12, b, b + 0.16) for a, b in self.visible), default=0.0)

    def draw(self, c, t):
        a = self.alpha(t)
        r, label = self.rect(t)
        if r is not None and a > 0:
            sel_draw(c, r, a, t, label)


# ================================================================= SCENE 1 · name (0–2 s)
LOGO_OPEN = (960 - 470, 330, 940, 940 * 424 / 1362)


def open_scene(c, t):
    if t >= 2.1:
        return
    a = 1 - ph(t, 1.82, 2.02)
    x, y, w, h = LOGO_OPEN
    # The frame opens from the eagle and wipes the wordmark into view.
    reveal = arrive(t, 0.0, 0.55)
    c.save()
    c.clipRect(R(x - 30, y - 30, (w + 60) * max(0.12, reveal), h + 60), True)
    scale = lerp(1.06, 1.0, arrive(t, 0, 0.9))
    c.translate(960, y + h / 2)
    c.scale(scale, scale)
    c.translate(-960, -(y + h / 2))
    c.saveLayer(None, None)
    draw_logo(c, LOGO_OPEN, a)
    sweep = travel(t, 0.55, 1.45)
    if 0 < sweep < 1:
        bx = lerp(x - 300, x + w + 300, sweep)
        band = skia.GradientShader.MakeLinear(
            [skia.Point(bx - 160, y), skia.Point(bx + 160, y + h)],
            [col(WHITE, 0.0), col(WHITE, 0.75 * a), col(WHITE, 0.0)])
        c.drawRect(R(x, y, w, h), skia.Paint(Shader=band, BlendMode=skia.BlendMode.kSrcATop))
    c.restore()
    c.restore()
    s = "Websites, custom software and AI agents."
    line_piece(c, s, 960 - text_w(s, "Inter-500", 46) / 2, 760, t, 0.35, 1.8, size=46, name="Inter-500", rgb=ICE)


# ================================================================= SCENE 2 · build (2–6 s)
MODES = {
    "web": (410, 290, 1100, 640),
    "phone": (780, 262, 360, 690),
    "dash": (340, 290, 1240, 640),
}
MODE_TIMES = [("web", 2.0), ("phone", 3.4), ("dash", 4.6)]
BLOCKS = ["nav", "title", "text", "button", "image", "card1", "card2", "card3"]
LAYOUT = {
    "web": {
        "nav": (40, 74, 1020, 34), "title": (60, 150, 500, 50), "text": (60, 220, 420, 18),
        "button": (60, 262, 160, 46), "image": (620, 140, 420, 210),
        "card1": (60, 390, 300, 210), "card2": (400, 390, 300, 210), "card3": (740, 390, 300, 210),
    },
    "phone": {
        "nav": (22, 62, 316, 30), "title": (22, 112, 250, 38), "text": (22, 162, 290, 16),
        "button": (22, 194, 140, 40), "image": (22, 252, 316, 150),
        "card1": (22, 420, 316, 70), "card2": (22, 502, 316, 70), "card3": (22, 584, 316, 70),
    },
    "dash": {
        "nav": (224, 22, 994, 38), "title": (244, 86, 320, 34), "text": (244, 132, 420, 14),
        "button": (1060, 82, 140, 40), "image": (244, 170, 600, 230),
        "card1": (864, 170, 336, 108), "card2": (864, 292, 336, 108), "card3": (244, 420, 956, 196),
    },
}
ARRIVE = {"nav": 2.0, "title": 2.25, "text": 2.375, "button": 2.5, "image": 2.625,
          "card1": 2.75, "card2": 2.875, "card3": 3.0}
MORPH = 0.3


def mode_state(t):
    """(previous mode, mode, morph progress)."""
    prev, cur, t0 = "web", "web", 2.0
    for m, mt in MODE_TIMES:
        if t >= mt:
            prev, cur, t0 = cur, m, mt
    return prev, cur, t0


def container(t):
    prev, cur, t0 = mode_state(t)
    p = settle(t, t0, t0 + MORPH) if prev != cur else 1.0
    return lerp_r(MODES[prev], MODES[cur], p)


def block_rect(name, t):
    prev, cur, t0 = mode_state(t)
    i = BLOCKS.index(name)
    p = settle(t, t0 + i * 0.022, t0 + MORPH + i * 0.022) if prev != cur else 1.0
    lx, ly, lw, lh = lerp_r(LAYOUT[prev][name], LAYOUT[cur][name], p)
    cx, cy, _, _ = container(t)
    return (cx + lx, cy + ly, lw, lh)


def block_in(name, t):
    a = ARRIVE[name]
    return settle(t, a, a + 0.26), ph(t, a, a + 0.08)


def mode_weight(t, m):
    prev, cur, t0 = mode_state(t)
    if prev == cur:
        return 1.0 if m == cur else 0.0
    p = ph(t, t0, t0 + MORPH * 0.8)
    return p if m == cur else (1 - p) if m == prev else 0.0


def draw_block(c, name, r, t, a):
    x, y, w, h = r
    dash = mode_weight(t, "dash")
    if name == "nav":
        rrect(c, r, 8, (227, 236, 249), a)
        rrect(c, (x + 12, y + h / 2 - 6, 70, 12), 6, ELECTRIC, a)
        for k in range(3):
            rrect(c, (x + w - 70 - k * 80, y + h / 2 - 5, 56, 10), 5, (176, 194, 222), a * (1 - mode_weight(t, "phone")))
    elif name == "title":
        rrect(c, r, 8, NAVY, a)
    elif name == "text":
        rrect(c, r, 6, (201, 214, 234), a)
    elif name == "button":
        rrect(c, r, 10, ELECTRIC, a)
        rrect(c, (x + w * 0.22, y + h / 2 - 4, w * 0.56, 8), 4, WHITE, a * 0.9)
    elif name == "image":
        sh = skia.GradientShader.MakeLinear(
            [skia.Point(x, y), skia.Point(x + w, y + h)], [col(CYAN, a), col(ELECTRIC, a)])
        c.drawRRect(skia.RRect.MakeRectXY(R(*r), 14, 14), skia.Paint(Shader=sh, AntiAlias=True))
        # In the dashboard the picture becomes a chart: same block, new job.
        if dash > 0.01:
            pts = [0.78, 0.66, 0.70, 0.52, 0.56, 0.38, 0.30, 0.18]
            path = skia.Path()
            for k, v in enumerate(pts):
                px, py = x + 24 + k * (w - 48) / (len(pts) - 1), y + 20 + v * (h - 40)
                path.moveTo(px, py) if k == 0 else path.lineTo(px, py)
            c.drawPath(path, paint(WHITE, a * dash, 5))
        else:
            c.drawCircle(x + w * 0.3, y + h * 0.38, min(w, h) * 0.12, paint(WHITE, a * 0.55))
            tri = skia.Path()
            tri.moveTo(x + w * 0.15, y + h * 0.86)
            tri.lineTo(x + w * 0.52, y + h * 0.42)
            tri.lineTo(x + w * 0.86, y + h * 0.86)
            tri.close()
            c.drawPath(tri, paint(WHITE, a * 0.35))
    else:
        rrect(c, r, 12, PALE, a)
        rrect(c, r, 12, (210, 223, 242), a, 1.5)
        rows = max(1, min(5, int((h - 24) // 34)))
        if name == "card3" and dash > 0.01 and rows >= 3:
            for k in range(rows):
                yy = y + 30 + k * (h - 48) / rows
                rrect(c, (x + 22, yy, w * 0.22, 10), 5, (176, 194, 222), a)
                rrect(c, (x + w * 0.34, yy, w * 0.3, 10), 5, (201, 214, 234), a)
                rrect(c, (x + w - 120, yy, 90, 10), 5, CYAN if k == 1 else (201, 214, 234), a)
        else:
            rrect(c, (x + 18, y + 18, min(46, h - 36), min(46, h - 36)), 10, ICE, a)
            lx = x + 18 + min(46, h - 36) + 16
            rrect(c, (lx, y + 22, max(20, w * 0.42), 10), 5, NAVY, a * 0.85)
            if h > 90:
                rrect(c, (x + 18, y + 86, w - 36, 9), 4, (201, 214, 234), a)
                rrect(c, (x + 18, y + 106, (w - 36) * 0.7, 9), 4, (201, 214, 234), a)


def draw_container(c, r, t, a):
    x, y, w, h = r
    rad = lerp(18, 46, mode_weight(t, "phone"))
    shadow(c, r, rad, 0.45 * a)
    rrect(c, r, rad, WHITE, a)
    web, phone, dash = (mode_weight(t, m) for m in ("web", "phone", "dash"))
    if web > 0.01:
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(R(*r), rad, rad), True)
        c.drawRect(R(x, y, w, 54), paint((241, 245, 252), a * web))
        for k, cc in enumerate([(255, 95, 87), (254, 188, 46), (40, 200, 64)]):
            c.drawCircle(x + 28 + k * 22, y + 27, 7, paint(cc, a * web))
        rrect(c, (x + w / 2 - 170, y + 15, 340, 24), 12, WHITE, a * web)
        draw_text(c, "iyanext.com", x + w / 2, y + 33, "Inter-500", 15, (112, 131, 163), a * web, align="center")
        c.restore()
    if phone > 0.01:
        rrect(c, (x + w / 2 - 52, y + 16, 104, 24), 12, NAVY, a * phone)
    if dash > 0.01:
        c.save()
        c.clipRRect(skia.RRect.MakeRectXY(R(*r), rad, rad), True)
        c.drawRect(R(x, y, 200, h), paint(NAVY, a * dash))
        for k in range(5):
            rrect(c, (x + 24, y + 90 + k * 50, 120 if k else 140, 12), 6, ICE if k == 0 else (60, 86, 128), a * dash)
        c.restore()


def build_scene(c, t):
    if not 1.95 <= t < 6.5:
        return
    cin = settle(t, 2.0, 2.3)
    a = ph(t, 2.0, 2.1) * (1 - ph(t, 6.0, 6.3))
    r = container(t)
    cx, cy, cw, ch = r
    k = lerp(0.9, 1.0, cin) * lerp(1.0, 0.96, ph(t, 6.0, 6.3))
    c.save()
    c.translate(cx + cw / 2, cy + ch / 2)
    c.scale(k, k)
    c.translate(-(cx + cw / 2), -(cy + ch / 2))
    draw_container(c, r, t, a)
    c.restore()
    for name in BLOCKS:
        if name.startswith("card") and t >= 6.0:
            continue  # the cards leave to become the workflow
        p, ba = block_in(name, t)
        if ba <= 0:
            continue
        x, y, w, h = block_rect(name, t)
        y += (1 - p) * 70
        draw_block(c, name, (x, y, w, h), t, ba * a)
    if t < 6.0:
        prefix_line(c, t, "Build", [(" the website.", 2.05, 3.4), (" the app.", 3.4, 4.6), (" custom software.", 4.6, 6.0)])


# ================================================================= SCENE 3 · automate (6–10 s)
NODES = [(200, 520, 420, 170), (750, 520, 420, 170), (1300, 520, 420, 170)]
NODE_TEXT = ["Invoice created", "Stock updated", "Customer notified"]
RUNS = [(6.5, 0.5), (8.0, 0.25), (9.0, 0.125)]


def node_done(i, t):
    """Time node i last completed (or None) and which run."""
    last = None
    for k, (s, d) in enumerate(RUNS):
        if t >= s:
            done = s + (i + 1) * d
            last = (done, k) if t >= done else (None, k)
    return last


def node_icon(c, i, cx, cy, a):
    c.drawCircle(cx, cy, 30, paint(ELECTRIC, a))
    p = paint(WHITE, a, 3.2)
    p.setStrokeJoin(skia.Paint.kRound_Join)
    if i == 0:
        c.drawRect(R(cx - 11, cy - 14, 22, 28), p)
        c.drawLine(cx - 6, cy - 5, cx + 6, cy - 5, p)
        c.drawLine(cx - 6, cy + 3, cx + 6, cy + 3, p)
    elif i == 1:
        path = skia.Path()
        path.moveTo(cx, cy - 15); path.lineTo(cx + 14, cy - 7); path.lineTo(cx + 14, cy + 9)
        path.lineTo(cx, cy + 16); path.lineTo(cx - 14, cy + 9); path.lineTo(cx - 14, cy - 7); path.close()
        path.moveTo(cx - 14, cy - 7); path.lineTo(cx, cy + 1); path.lineTo(cx + 14, cy - 7)
        path.moveTo(cx, cy + 1); path.lineTo(cx, cy + 16)
        c.drawPath(path, p)
    else:
        path = skia.Path()
        path.moveTo(cx - 12, cy + 7); path.cubicTo(cx - 10, cy + 2, cx - 11, cy - 13, cx, cy - 13)
        path.cubicTo(cx + 11, cy - 13, cx + 10, cy + 2, cx + 12, cy + 7); path.close()
        c.drawPath(path, p)
        c.drawCircle(cx, cy + 12, 3, paint(WHITE, a))


def node_rect(i, t):
    """Cards fly from the dashboard into the workflow, then node 2 opens into the chart card."""
    src = block_rect(f"card{i + 1}", min(t, 5.99))
    p = travel(t, 6.0 + i * 0.05, 6.42 + i * 0.05)
    r = lerp_r(src, NODES[i], p)
    if t >= 10.0:
        if i == 1:
            r = lerp_r(NODES[1], CHART, travel(t, 10.0, 10.36))
        else:
            q = travel(t, 10.0, 10.25)
            x, y, w, h = r
            r = (lerp(x, 960 - w / 2, q * 0.6), y, w, h)
    return r


def automate_scene(c, t):
    if not 6.0 <= t < 10.4:
        return
    content = fade(t, 6.32, 6.48, 10.0, 10.12)
    # connectors and the pulse that runs them
    for i in range(2):
        x1 = NODES[i][0] + NODES[i][2]
        x2 = NODES[i + 1][0]
        y = NODES[i][1] + NODES[i][3] / 2
        p = paint(ICE, 0.45 * content, 2.4)
        p.setPathEffect(skia.DashPathEffect.Make([8, 7], (-t * 60) % 15))
        c.drawLine(x1 + 8, y, x2 - 8, y, p)
        for s, d in RUNS:
            a0, a1 = s + (i + 1) * d, s + (i + 2) * d
            if a0 <= t < a1:
                q = travel(t, a0, a1)
                px = lerp(x1 + 8, x2 - 8, q)
                glow = paint(CYAN_L, 0.35 * content)
                glow.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 10))
                c.drawCircle(px, y, 14, glow)
                c.drawCircle(px, y, 7, paint(CYAN_L, content))
    for i in range(3):
        r = node_rect(i, t)
        a = 1 - ph(t, 10.0, 10.2) if i != 1 else 1.0
        shadow(c, r, 16, 0.4 * a)
        rrect(c, r, 16, WHITE, a)
        x, y, w, h = r
        node_icon(c, i, x + 56, y + h / 2, content)
        draw_text(c, NODE_TEXT[i], x + 104, y + h / 2 - 2, "Inter-600", 30, NAVY, content)
        st_ = node_done(i, t)
        if st_ is not None:
            done, k = st_
            status = "Done" if done is not None else "Waiting"
            col_ = GREEN if done is not None else (112, 131, 163)
            draw_text(c, status, x + 104, y + h / 2 + 34, "Inter-500", 22, col_, content)
            if done is not None:
                pop = settle(t, done, done + 0.2)
                rr = 17 * pop
                c.drawCircle(x + w - 40, y + 36, rr, paint(GREEN, content))
                if pop > 0.4:
                    tick(c, x + w - 40, y + 36, 16 * pop, WHITE, content, 3)
    log = fade(t, 6.3, 6.45, 9.9, 10.05)
    for k, (s0, d) in enumerate(RUNS):
        done = s0 + 3 * d
        if t < done:
            continue
        q = arrive(t, done, done + 0.22)
        yy = 760 + k * 64 + (1 - q) * 22
        a_ = log * ph(t, done, done + 0.1)
        rrect(c, (200, yy, 1520, 52), 12, WHITE, 0.07 * a_)
        rrect(c, (200, yy, 1520, 52), 12, ICE, 0.25 * a_, 1.2)
        c.drawCircle(232, yy + 26, 12, paint(GREEN, a_))
        tick(c, 232, yy + 26, 11, WHITE, a_, 2.4)
        draw_text(c, f"Run {k + 1}", 260, yy + 34, "Inter-600", 22, WHITE, a_)
        draw_text(c, "Invoice created · Stock updated · Customer notified", 360, yy + 34, "Inter-500", 22, ICE, a_)
        fill = travel(t, s0, done)
        rrect(c, (1460, yy + 22, 220, 8), 4, ICE, 0.2 * a_)
        rrect(c, (1460, yy + 22, 220 * fill, 8), 4, CYAN_L, a_)
    head = fade(t, 6.2, 6.4, 9.9, 10.05)
    draw_text(c, "AUTOMATION RUN", 200, 470, "Inter-600", 22, ICE, head)
    run = max((k for k, (s, _) in enumerate(RUNS) if t >= s), default=0)
    chip = f"Run {run + 1}"
    cw = text_w(chip, "Inter-600", 20) + 26
    rrect(c, (418, 444, cw, 36), 18, CYAN, 0.16 * head)
    draw_text(c, chip, 431, 469, "Inter-600", 20, CYAN_L, head)
    center_line(c, "Automate the repetitive work.", t, 6.1, 9.85)


# ================================================================= SCENE 4 · grow (10–12 s)
CHART = (460, 300, 1000, 570)
GROWTH = [0.12, 0.2, 0.17, 0.33, 0.3, 0.47, 0.55, 0.52, 0.72, 0.86]


def chart_points():
    x, y, w, h = CHART
    gx, gy, gw, gh = x + 60, y + 130, w - 120, h - 190
    return [(gx + k * gw / (len(GROWTH) - 1), gy + gh * (1 - v)) for k, v in enumerate(GROWTH)], (gx, gy, gw, gh)


def grow_scene(c, t):
    if not 10.0 <= t < 12.45:
        return
    if 10.36 <= t < 12.0:
        shadow(c, CHART, 16, 0.4)
        rrect(c, CHART, 16, WHITE)
    a = fade(t, 10.28, 10.4, 11.86, 12.0)
    pts, (gx, gy, gw, gh) = chart_points()
    x, y, w, h = CHART
    draw_text(c, "Revenue view", x + 60, y + 78, "Inter-600", 30, NAVY, a)
    for k in range(4):
        yy = gy + k * gh / 3
        c.drawLine(gx, yy, gx + gw, yy, paint((222, 231, 245), a, 2))
    path = skia.Path()
    for k, (px, py) in enumerate(pts):
        if k == 0:
            path.moveTo(px, py)
        else:
            qx, qy = pts[k - 1]
            mx = (qx + px) / 2
            path.cubicTo(mx, qy, mx, py, px, py)
    draw = travel(t, 10.35, 11.35)
    pm = skia.PathMeasure(path, False)
    seg = skia.Path()
    pm.getSegment(0, pm.getLength() * draw, seg, True)
    if draw > 0:
        end = pm.getPosTan(pm.getLength() * draw)[0]
        area = skia.Path(seg)
        area.lineTo(end.x(), gy + gh)
        area.lineTo(gx, gy + gh)
        area.close()
        sh = skia.GradientShader.MakeLinear([skia.Point(0, gy), skia.Point(0, gy + gh)], [col(CYAN, 0.28 * a), col(CYAN, 0.0)])
        c.drawPath(area, skia.Paint(Shader=sh, AntiAlias=True))
        lp = paint(ELECTRIC, a, 6)
        lp.setStrokeCap(skia.Paint.kRound_Cap)
        c.drawPath(seg, lp)
        c.drawCircle(end.x(), end.y(), 10, paint(WHITE, a))
        c.drawCircle(end.x(), end.y(), 10, paint(ELECTRIC, a, 4))
        if t > 11.35:
            ring = ph(t, 11.35, 11.9)
            c.drawCircle(end.x(), end.y(), 10 + 34 * ring, paint(CYAN, a * (1 - ring) * 0.8, 3))
    center_line(c, "Grow.", t, 10.08, 11.88)


# ================================================================= SCENE 5 · AI (12–18 s)
CARD = (470, 280, 980, 600)
PLAN_S, PLAN_X, PLAN_Y = 1.66, 565, 372
ROOMS = {
    "living": ("Living", "24.8", (36, 26, 208, 133), (140, 80)),
    "kitchen": ("Kitchen", "21.5", (256, 26, 228, 103), (370, 68)),
    "bed2": ("Bed 2", "17.3", (256, 141, 123, 153), (318, 208)),
    "bath": ("Bath", "13.5", (391, 141, 93, 153), (438, 208)),
    "bed1": ("Bed 1", "23.1", (36, 171, 208, 123), (140, 226)),
}
ROOM_TIMES = [("living", 12.5), ("kitchen", 12.75), ("bed2", 13.0), ("bath", 13.25), ("bed1", 13.5)]


def pxy(x, y):
    return PLAN_X + (x - 22) * PLAN_S, PLAN_Y + (y - 12) * PLAN_S


def room_rect(k):
    x, y, w, h = ROOMS[k][2]
    X, Y = pxy(x, y)
    return (X, Y, w * PLAN_S, h * PLAN_S)


def card_rect(t):
    if t < 12.36:
        return lerp_r(CHART, CARD, travel(t, 12.0, 12.36))
    if t >= 18.0:
        k = lerp(1.0, 0.92, travel(t, 18.0, 18.3))
        x, y, w, h = CARD
        return (960 - w * k / 2, y + h * (1 - k) / 2, w * k, h * k)
    return CARD


def panel_alpha(t, a, b):
    return fade(t, a, a + 0.16, b - 0.12, b)


def slide(t, a, b):
    """Content enters from the right and leaves to the left inside the same card."""
    return (1 - arrive(t, a, a + 0.28)) * 70 - travel(t, b - 0.16, b) * 70


def plan_content(c, t):
    a = panel_alpha(t, 12.18, 14.08)
    if a <= 0:
        return
    c.save()
    c.translate(slide(t, 12.18, 14.08), 0)
    x, y, w, h = CARD
    rrect(c, (x + 40, y + 30, 26, 32), 4, RED, a)
    draw_text(c, "A-101_Ground_Floor.pdf", x + 80, y + 56, "Inter-600", 24, NAVY, a)
    current = None
    for k, tt in ROOM_TIMES:
        if t >= tt:
            current = k
    for k, tt in ROOM_TIMES:
        if t >= tt:
            on = arrive(t, tt, tt + 0.2)
            col_a = 0.30 if k == current else 0.12
            c.drawRect(R(*room_rect(k)), paint(CYAN, col_a * a * on))
    wall = paint(NAVY, a, 6 * PLAN_S * 0.75)
    wall.setStrokeCap(skia.Paint.kSquare_Cap)
    X, Y = pxy(30, 20)
    c.drawRect(R(X, Y, 460 * PLAN_S, 280 * PLAN_S), wall)
    for (x1, y1, x2, y2) in [(250, 20, 250, 135), (250, 135, 490, 135), (385, 135, 385, 300),
                             (250, 175, 250, 300), (30, 165, 148, 165), (190, 165, 250, 165)]:
        A, B = pxy(x1, y1), pxy(x2, y2)
        c.drawLine(A[0], A[1], B[0], B[1], wall)
    door = paint(NAVY, a, 2)
    door.setPathEffect(skia.DashPathEffect.Make([6, 6], 0))
    for (cx, cy, rr, s0) in [(190, 165, 42, 180), (250, 175, 40, 270)]:
        CX, CY = pxy(cx, cy)
        c.drawArc(R(CX - rr * PLAN_S, CY - rr * PLAN_S, 2 * rr * PLAN_S, 2 * rr * PLAN_S), s0, 90, False, door)
    for k, (name, area, _, (tx, ty)) in ROOMS.items():
        X, Y = pxy(tx, ty)
        draw_text(c, name.upper(), X, Y, "Inter-600", 25, NAVY, a, align="center")
        tt = dict(ROOM_TIMES)[k]
        if t >= tt:
            draw_text(c, f"{area} m²", X, Y + 34, "Inter-600", 24, ELECTRIC, a * ph(t, tt + 0.05, tt + 0.2), align="center")
    if current:
        name, area, _, _ = ROOMS[current]
        chip = f"{name} · {area} m²"
        tt = dict(ROOM_TIMES)[current]
        pop = settle(t, tt, tt + 0.2)
        cw = text_w(chip, "Inter-600", 22) + 30
        cx0 = x + w - 40 - cw - 130
        rrect(c, (cx0, y + 26 + (1 - pop) * 8, cw, 40), 20, PALE, a)
        rrect(c, (cx0, y + 26 + (1 - pop) * 8, cw, 40), 20, ICE, a, 1.5)
        draw_text(c, chip, cx0 + 15, y + 53 + (1 - pop) * 8, "Inter-600", 22, ELECTRIC, a)
    c.restore()


BARS = [5, 9, 5, 5, 13, 5, 9, 5, 5, 9, 13, 9, 5, 9, 13, 13, 5, 9, 5, 13, 9, 5, 9, 13, 5, 9, 9, 5, 9, 13, 5, 9, 13, 5]


def bubble(c, r, rgb, a, who, who_rgb, text_lines, text_a=1.0):
    x, y, w, h = r
    rrect(c, r, 18, rgb, a)
    draw_text(c, who, x + 24, y + 36, "Inter-600", 17, who_rgb, a)
    for k, s in enumerate(text_lines):
        draw_text(c, s, x + 24, y + 74 + k * 34, "Inter-500", 26, NAVY, a * text_a)


def call_content(c, t):
    a = panel_alpha(t, 14.0, 16.08)
    if a <= 0:
        return
    c.save()
    c.translate(slide(t, 14.0, 16.08), 0)
    x, y, w, h = CARD
    c.drawCircle(x + 52, y + 48, 8, paint(RED, a * (0.55 + 0.45 * math.cos(t * 7))))
    draw_text(c, "LIVE CALL", x + 72, y + 56, "Inter-600", 22, NAVY, a)
    secs = 36 + int(max(0, t - 14.0) * 2)
    draw_text(c, f"00:{secs:02d}", x + w - 48 - (text_w("Example", "Inter-600", 18) + 26) - 22, y + 56, "Inter-500", 22, (74, 93, 126), a, align="right")
    n = len(BARS)
    bx, by, bw = x + 48, y + 120, w - 96
    for k, hgt in enumerate(BARS):
        v = 0.55 + 0.45 * math.sin(t * 9 + k * 0.8) * math.sin(t * 3.3 + k * 0.31)
        hh = hgt * (1.2 + 1.6 * abs(v))
        sh = skia.GradientShader.MakeLinear([skia.Point(0, by - 30), skia.Point(0, by + 30)], [col(CYAN, a), col(ELECTRIC, a)])
        c.drawRRect(skia.RRect.MakeRectXY(R(bx + k * bw / n + 2, by - hh, bw / n - 8, 2 * hh), 3, 3), skia.Paint(Shader=sh, AntiAlias=True))
    ca = ph(t, 14.25, 14.4)
    if ca > 0:
        oy = (1 - arrive(t, 14.25, 14.45)) * 18
        bubble(c, (x + 48, y + 190 + oy, 620, 112), (241, 245, 252), a * ca, "CALLER", (112, 131, 163),
               ["Can I book a table for four tomorrow at 7?"])
    aa = ph(t, 14.75, 14.9)
    if aa > 0:
        oy = (1 - arrive(t, 14.75, 14.95)) * 18
        r = (x + w - 48 - 640, y + 330 + oy, 640, 146)
        txt = ph(t, 15.25, 15.4)
        bubble(c, r, (227, 238, 255), a * aa, "AGENT", ELECTRIC,
               ["Done: 4 guests, tomorrow at 7:00 PM.", "I've sent the confirmation by SMS."], txt)
        if txt < 1:
            for k in range(3):
                bounce = math.sin(t * 12 - k * 0.9) * 4
                c.drawCircle(r[0] + 32 + k * 16, r[1] + 78 + bounce, 5, paint((127, 166, 234), a * aa * (1 - txt)))
    c.restore()


def car(c, ox, oy, s, a, found):
    def Rc(x, y, w, h):
        return (ox + x * s, oy + y * s, w * s, h * s)

    sh = skia.GradientShader.MakeLinear([skia.Point(0, oy), skia.Point(0, oy + 124 * s)], [col((10, 28, 54), a), col((22, 56, 108), a)])
    c.drawRRect(skia.RRect.MakeRectXY(R(*Rc(0, 0, 200, 124)), 16, 16), skia.Paint(Shader=sh, AntiAlias=True))
    for (cx, cy, rr) in [(18, 20, 5), (182, 30, 7), (164, 12, 3), (34, 38, 3)]:
        c.drawCircle(ox + cx * s, oy + cy * s, rr * s, paint(CYAN, 0.35 * a))
    c.drawRect(R(*Rc(0, 108, 200, 16)), paint((7, 20, 40), a))
    for wx in (38, 138):
        rrect(c, Rc(wx, 100, 24, 16), 4 * s, (3, 10, 22), a)
    body = skia.Path()
    body.moveTo(ox + 54 * s, oy + 50 * s); body.lineTo(ox + 66 * s, oy + 24 * s); body.lineTo(ox + 134 * s, oy + 24 * s); body.lineTo(ox + 146 * s, oy + 50 * s); body.close()
    c.drawPath(body, paint((18, 44, 84), a))
    win = skia.Path()
    win.moveTo(ox + 62 * s, oy + 48 * s); win.lineTo(ox + 71 * s, oy + 29 * s); win.lineTo(ox + 129 * s, oy + 29 * s); win.lineTo(ox + 138 * s, oy + 48 * s); win.close()
    c.drawPath(win, paint((43, 85, 150), 0.75 * a))
    rrect(c, Rc(28, 48, 144, 56), 13 * s, (29, 68, 128), a)
    rrect(c, Rc(24, 90, 152, 15), 6 * s, (14, 35, 69), a)
    rrect(c, Rc(33, 60, 28, 10), 4 * s, (255, 90, 95), a)
    rrect(c, Rc(139, 60, 28, 10), 4 * s, (255, 90, 95), a)
    rrect(c, Rc(70, 71, 60, 16), 2 * s, WHITE, a)
    c.drawRect(R(*Rc(70, 71, 60, 16)), paint(NAVY, a, 1.2))
    draw_text(c, "TN 00 AB 1234", ox + 100 * s, oy + 82.4 * s, "Inter-600", 7.6 * s, NAVY, a, align="center")


PLATE_S, PLATE_OX, PLATE_OY = 2.7, 510, 430


def plate_rect():
    return (PLATE_OX + 66 * PLATE_S, PLATE_OY + 67 * PLATE_S, 68 * PLATE_S, 24 * PLATE_S)


STEPS = [("Detected the number plate", 16.5), ("Read the text (OCR)", 16.75), ("Checked the fines database", 17.0)]


def plate_content(c, t):
    a = panel_alpha(t, 16.0, 18.1)
    if a <= 0:
        return
    c.save()
    c.translate(slide(t, 16.0, 18.1), 0)
    x, y, w, h = CARD
    c.drawCircle(x + 56, y + 50, 20, paint(NAVY, a))
    c.drawCircle(x + 56, y + 50, 6, paint(WHITE, a, 2.4))
    draw_text(c, "Plate check", x + 90, y + 58, "Inter-600", 26, NAVY, a)
    car(c, PLATE_OX, PLATE_OY, PLATE_S, a, t >= 16.4)
    px = 1090
    for k, (s, tt) in enumerate(STEPS):
        q = ph(t, tt, tt + 0.14)
        if q <= 0:
            continue
        yy = 470 + k * 52 + (1 - arrive(t, tt, tt + 0.2)) * 10
        c.drawCircle(px + 12, yy - 8, 12, paint(GREEN, a * q))
        tick(c, px + 12, yy - 8, 11, WHITE, a * q, 2.4)
        draw_text(c, s, px + 34, yy, "Inter-500", 21, (34, 57, 92), a * q)
    rows = [("Plate", "TN 00 AB 1234", 17.25), ("State", "Tamil Nadu", 17.25), ("Pending fines", "None", 17.5)]
    ry = 650
    show = ph(t, 17.25, 17.4)
    if show > 0:
        rrect(c, (px, ry - 8, 320, 3 * 54 + 8), 12, (227, 235, 247), a * show, 1.5)
    for k, (lab, val, tt) in enumerate(rows):
        q = ph(t, tt, tt + 0.14)
        if q <= 0:
            continue
        yy = ry + 34 + k * 54
        draw_text(c, lab, px + 16, yy, "Inter-500", 20, (74, 93, 126), a * q)
        colr = GREEN if lab == "Pending fines" else NAVY
        draw_text(c, val, px + 304, yy, "Inter-600", 21, colr, a * q, align="right")
    c.restore()


def ai_scene(c, t):
    if not 12.0 <= t < 18.45:
        return
    r = card_rect(t)
    a = 1 - ph(t, 18.1, 18.32)
    shadow(c, r, 24, 0.45 * a)
    rrect(c, r, 24, WHITE, a)
    if 12.2 <= t < 18.1:
        x, y, w, h = CARD
        pa = fade(t, 12.25, 12.4, 17.95, 18.1)
        ew = text_w("Example", "Inter-600", 18) + 26
        rrect(c, (x + w - 40 - ew, y + 30, ew, 34), 17, (245, 248, 254), pa)
        rrect(c, (x + w - 40 - ew, y + 30, ew, 34), 17, (210, 223, 242), pa, 1.4)
        draw_text(c, "Example", x + w - 40 - ew / 2, y + 53, "Inter-600", 18, (74, 93, 126), pa, align="center")
    c.save()
    c.clipRRect(skia.RRect.MakeRectXY(R(*r), 24, 24), True)
    plan_content(c, t)
    call_content(c, t)
    plate_content(c, t)
    c.restore()
    prefix_line(c, t, "AI that", [(" reads drawings.", 12.05, 14.0), (" answers calls.", 14.0, 16.0), (" checks plates.", 16.0, 18.0)])


# ================================================================= SCENE 6 · one team (18–22 s)
SERVICE_ROWS = [
    (["Website Development", "Custom Software", "Mobile Apps"], 300, -1, 0.0),
    (["AI Development", "Document Data Extraction", "Voice AI Assistants"], 392, +1, 0.06),
    (["Number Plate Recognition", "AI Resume Analyser", "Automation"], 770, -1, 0.03),
    (["Digital Marketing", "UI/UX Design", "Maintenance & Support"], 862, +1, 0.09),
]
CHIP_F, CHIP_S, CHIP_H, CHIP_GAP = "Inter-500", 28, 62, 22


def chip_row(c, names, y, t, direction, delay=0.0):
    widths = [text_w(n, CHIP_F, CHIP_S) + 56 for n in names]
    total = sum(widths) + CHIP_GAP * (len(names) - 1)
    x0 = 960 - total / 2
    enter = arrive(t, 18.15 + delay, 19.25 + delay)
    drift = (t - 18.15) * 34
    leave = travel(t, 21.3, 21.85)
    off = direction * ((1 - enter) * 1500 - drift + leave * 1800)
    for k, (n, wd) in enumerate(zip(names, widths)):
        lag = k * 0.03 + delay
        a = fade(t, 18.15 + lag, 18.4 + lag, 21.55, 21.85)
        x = x0 + sum(widths[:k]) + CHIP_GAP * k + off
        rrect(c, (x, y - CHIP_H / 2, wd, CHIP_H), CHIP_H / 2, WHITE, 0.07 * a)
        rrect(c, (x, y - CHIP_H / 2, wd, CHIP_H), CHIP_H / 2, ICE, 0.42 * a, 1.6)
        c.drawCircle(x + 26, y, 5, paint(CYAN_L, a))
        draw_text(c, n, x + 40, y + 10, CHIP_F, CHIP_S, WHITE, a)


def team_scene(c, t):
    if not 18.0 <= t < 22.0:
        return
    for names, y, direction, delay in SERVICE_ROWS:
        chip_row(c, names, y, t, direction, delay)
    center_line(c, "One team, from first design to support.", t, 18.3, 21.6, y=585, size=80)


# ================================================================= SCENE 7 · end (22–26 s)
LOGO_END = (960 - 450, 300, 900, 900 * 424 / 1362)


def end_scene(c, t):
    if t < 21.9:
        return
    sel = END_SEL.rect(t)[0]
    x, y, w, h = LOGO_END
    if sel is not None:
        c.save()
        c.clipRect(R(*sel), True)
        draw_logo(c, LOGO_END, ph(t, 22.0, 22.12))
        c.restore()
    words = [("Build.", 22.5), (" Automate.", 22.75), (" Grow.", 23.0)]
    total = text_w("Build. Automate. Grow.", "SpaceGrotesk-500", 54)
    xx = 960 - total / 2
    for s, tt in words:
        line_piece(c, s, xx, 700, t, tt, None, size=54, name="SpaceGrotesk-500")
        xx += text_w(s, "SpaceGrotesk-500", 54)
    em = "hello@iyanext.com"
    line_piece(c, em, 960 - text_w(em, "Inter-500", 32) / 2, 782, t, 23.5, None, size=32, name="Inter-500", rgb=ICE, rise=14)


# ================================================================= selection timeline
def blk(name):
    return lambda t: pad(block_rect(name, t), 10)


def cont(t):
    x, y, w, h = container(t)
    return pad((x, y, w, h), 14)


def node(i):
    return lambda t: pad(node_rect(i, t), 10)


def room(k):
    return lambda t: pad(room_rect(k), -6)


def line_box(s, y, size):
    w = text_w(s, LINE_FONT, size)
    return (960 - w / 2 - 34, y - size * 0.78, w + 68, size * 1.12)


OPEN_SEL = (LOGO_OPEN[0] - 30, LOGO_OPEN[1] - 30, LOGO_OPEN[2] + 60, LOGO_OPEN[3] + 60)
GROW_END = lambda t: pad((chart_points()[0][-1][0] - 26, chart_points()[0][-1][1] - 26, 52, 52), 0)

SEL = Selection(
    keys=[
        (0.0, (960, 470, 4, 4), 0.01, None),
        (0.0, OPEN_SEL, 0.5, None),
        (1.8, blk("nav"), 0.18, None),
        *[(ARRIVE[b], blk(b), 0.11, None) for b in BLOCKS[1:]],
        (3.25, cont, 0.14, None),
        (3.75, blk("image"), 0.14, None),
        (4.25, cont, 0.14, None),
        (5.0, blk("card3"), 0.14, None),
        (5.6, cont, 0.14, None),
        (6.0, node(0), 0.3, None),
        (7.0, node(1), 0.14, None),
        (7.5, node(2), 0.14, None),
        (8.0, lambda t: pad((200, 520, 1520, 170), 14), 0.2, None),
        (10.0, lambda t: pad(CHART, 14), 0.36, None),
        (11.35, GROW_END, 0.16, None),
        *[(tt, room(k), 0.12, None) for k, tt in ROOM_TIMES],
        (14.0, lambda t: pad((CARD[0] + CARD[2] - 48 - 640, CARD[1] + 330, 640, 146), 8), 0.01, None),
        (14.75, lambda t: pad((CARD[0] + CARD[2] - 48 - 640, CARD[1] + 330, 640, 146), 8), 0.16, None),
        (16.4, lambda t: pad(plate_rect(), 8), 0.16, "Plate"),
        (17.25, lambda t: (1082, 634, 336, 178), 0.16, None),
        (18.5, line_box("One team, from first design to support.", 585, 80), 0.24, None),
        (21.6, (958, 466, 4, 4), 0.3, None),
    ],
    visible=[(0.0, 1.5), (2.05, 9.9), (10.0, 11.95), (12.5, 13.95), (14.75, 15.95), (16.4, 17.95), (18.5, 21.9)],
)

END_SEL = Selection(
    keys=[(21.9, (958, 466, 4, 4), 0.01, None), (22.0, pad(LOGO_END, 34), 0.32, None)],
    visible=[(21.9, 23.1)],
)

# ================================================================= frame
_buf = np.zeros((H, W, 4), np.uint8)
_surf = skia.Surface(_buf)


def scene(t, frame):
    c = _surf.getCanvas()
    c.drawImage(background(), 0, 0)
    open_scene(c, t)
    build_scene(c, t)
    automate_scene(c, t)
    grow_scene(c, t)
    ai_scene(c, t)
    team_scene(c, t)
    end_scene(c, t)
    SEL.draw(c, t)
    if t >= 21.9:
        a = END_SEL.alpha(t)
        r = END_SEL.rect(t)[0]
        if r is not None:
            sel_draw(c, r, a, t)
    c.flush()
    return _buf[:, :, :3].copy()


CUTS = [120, 360, 600, 720, 1080, 1320]


def samples(t):
    fast = any(a <= t < a + 0.45 for a in (0.0, 2.0, 3.4, 4.6, 6.0, 10.0, 12.0, 14.0, 16.0, 18.0, 21.3, 22.0))
    return 3 if fast else 1


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "picture"
    work = HERE / "work"
    work.mkdir(exist_ok=True)
    if cmd == "still":
        for s in sys.argv[2:]:
            t = float(s)
            img = scene(t, round(t * FPS))
            skia.Image.fromarray(np.dstack([img, np.full(img.shape[:2], 255, np.uint8)])).save(str(work / f"still-{t:05.2f}.png"))
    elif cmd == "proof":
        a, b = float(sys.argv[2]), float(sys.argv[3])
        out = work / f"proof-{a:05.2f}-{b:05.2f}.mp4"
        if out.exists():
            out.unlink()
        st.render(scene, str(out), SECONDS, fps=FPS, samples=samples, start=round(a * FPS), stop=round(b * FPS))
    else:
        out = work / "picture.mp4"
        st.render(scene, str(out), SECONDS, fps=FPS, samples=samples, threads=6,
                  cache=str(work / "parts"), chunk=240, inputs=[__file__], revision="r3")
        print(out)
