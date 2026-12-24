"""Titles, end card and sound for the restaurant film.
Reads work/frames (1280 x 720, 30 fps from shots.py), enlarges to 1920 x 1080, sets the lines, adds the end card
and mixes audio/score.wav at web loudness.   Run: ~/.local/share/skill-envs/media/bin/python finish.py OUTPUT.mp4
"""
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
import skia

HERE = Path(__file__).resolve().parent
LAUNCH = HERE.parents[1] / "launch-film"
sys.path.insert(0, str(Path.home() / ".claude/skills/cinetic-studio/scripts"))
import stage as st  # noqa: E402

W, H, FPS = 1920, 1080, 30
PICTURE = 525                 # frames from shots.py (17.5 s)
CARD = 90                     # end card (3 s)
TOTAL = PICTURE + CARD
semi = skia.Typeface.MakeFromFile(str(LAUNCH / "fonts/SpaceGrotesk-600.ttf"))
medium = skia.Typeface.MakeFromFile(str(LAUNCH / "fonts/Inter-500.ttf"))

# Each line with the seconds it is on screen. The wording is the product page's own.
LINES = [
    ("Restaurant Ordering System", 0.5, 3.2),
    ("Table orders.", 3.8, 8.7),
    ("Online orders on the same screen.", 9.3, 11.75),
    ("Straight to the kitchen board.", 12.3, 15.25),
]


def ease(t):
    t = min(1.0, max(0.0, t))
    return 1 - (1 - t) ** 3


def logo():
    d = skia.SVGDOM.MakeFromStream(skia.Stream.MakeFromFile(str(LAUNCH / "assets/iyanext-logo.svg")))
    k = 2.0
    d.setContainerSize(skia.Size(1536, 1024))
    s = skia.Surface(int(1536 * k), int(1024 * k))
    c = s.getCanvas()
    c.clear(skia.Color4f(0, 0, 0, 0))
    c.scale(k, k)
    d.render(c)
    x, y, w, h = 94, 202, 1362, 424      # the site's crop: mark and wordmark, without the old tagline
    return s.makeImageSnapshot().makeSubset(skia.IRect.MakeXYWH(int(x * k), int(y * k), int(w * k), int(h * k)))


LOGO = logo()
CUBIC = skia.SamplingOptions(skia.CubicResampler.Mitchell())


def text(c, s, face, size, y, colour, alpha, dy=0.0):
    font = skia.Font(face, size)
    font.setSubpixel(True)
    p = skia.Paint(AntiAlias=True, Color=colour)
    p.setAlphaf(alpha)
    c.drawString(s, (W - font.measureText(s)) / 2, y + dy, font, p)


def card(c, k):
    """End card: logo, product name, address. k runs 0..1 over the card's three seconds."""
    c.clear(skia.ColorWHITE)
    a = ease(k * 3 / 0.4)
    lw = 760 * (0.965 + 0.035 * a)
    lh = lw * LOGO.height() / LOGO.width()
    c.drawImageRect(LOGO, skia.Rect.MakeXYWH((W - lw) / 2, 400 - lh / 2, lw, lh), CUBIC, skia.Paint(Alphaf=a, AntiAlias=True))
    b = ease((k * 3 - 0.35) / 0.45)
    text(c, "Restaurant Ordering System", semi, 54, 640, skia.Color(0, 59, 130), b, 14 * (1 - b))
    d = ease((k * 3 - 0.6) / 0.45)
    text(c, "iyanext.com", medium, 34, 712, skia.Color(71, 96, 127), d, 10 * (1 - d))


def frame(i, surface):
    c = surface.getCanvas()
    t = i / FPS
    if i < PICTURE:
        img = skia.Image.open(str(HERE / "work/frames" / f"f{i + 1:04d}.png"))
        c.drawImageRect(img, skia.Rect.MakeWH(W, H), CUBIC)
        for line, t0, t1 in LINES:
            a = ease((t - t0) / 0.32) * (1 - ease((t - (t1 - 0.2)) / 0.2))
            if a <= 0.003:
                continue
            scrim = skia.Paint()
            scrim.setShader(skia.GradientShader.MakeLinear([(0, H - 340), (0, H)], [skia.Color(2, 16, 34, 0), skia.Color(2, 16, 34, int(190 * a))]))
            c.drawRect(skia.Rect.MakeLTRB(0, H - 340, W, H), scrim)
            text(c, line, semi, 68, H - 96, skia.ColorWHITE, a, 16 * (1 - ease((t - t0) / 0.32)))
        fade = (i - (PICTURE - 7)) / 7          # the cutaway whitens into the card
        if fade > 0:
            c.drawRect(skia.Rect.MakeWH(W, H), skia.Paint(Color=skia.ColorWHITE, Alphaf=min(1.0, fade)))
    else:
        card(c, (i - PICTURE) / CARD)


def main(out):
    out = Path(out)
    if out.exists():
        raise SystemExit(f"{out} exists: use a new name")
    picture = HERE / "work/picture.mp4"
    enc = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
         "-vf", "unsharp=5:5:0.45", "-c:v", "libx264", "-crf", "15", "-preset", "slow", "-pix_fmt", "yuv420p",
         "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-movflags", "+faststart", str(picture)],
        stdin=subprocess.PIPE)
    surface = skia.Surface(W, H)
    for i in range(TOTAL):
        frame(i, surface)
        enc.stdin.write(surface.toarray(colorType=skia.kRGBA_8888_ColorType).tobytes())
    enc.stdin.close()
    enc.wait()
    with wave.open(str(HERE / "audio/score.wav")) as w:
        pcm = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2).astype("f4") / 32768
    st.finish(str(picture), str(out), TOTAL / FPS, FPS, bed=pcm, fade=0.05)
    print(out)


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "still":
        s = skia.Surface(W, H)
        for n in sys.argv[2:]:
            frame(int(n), s)
            s.makeImageSnapshot().save(str(HERE / "work" / f"check-{int(n):04d}.png"), skia.kPNG)
    else:
        main(sys.argv[1] if len(sys.argv) > 1 else HERE / "IYANEXT-restaurant-film.mp4")
