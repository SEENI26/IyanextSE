"""Original score and sound design for the IYANEXT billing-software ad (35 s, 120 BPM, D minor -> F major).

Energetic electronic corporate music and sound effects, synthesized here: no samples, no third-party
recordings, no voice. Timed against ad.py. Writes audio/score.wav and two stems (music, effects).   Run:  ~/.local/share/skill-envs/media/bin/python score.py
"""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

RATE, SECONDS = 48000, 35.0
N = int(RATE * SECONDS)
rng = np.random.default_rng(23)
HERE = Path(__file__).resolve().parent
BEAT = 0.5
FX_LEVEL = 2.7     # one control for all sound effects against the music


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def at(t):
    return int(round(t * RATE))


def env(n, a, d, sustain=0.0, r=0.0):
    t = np.arange(n) / RATE
    e = np.where(t < a, t / max(a, 1e-6), sustain + (1 - sustain) * np.exp(-(t - a) / max(d, 1e-6)))
    if r > 0:
        tail = min(n, int(r * RATE))
        e[-tail:] *= np.linspace(1, 0, tail)
    return e


def place(bus, sig, t, pan=0.0, gain=1.0):
    i = at(t)
    if i >= N or i < 0:
        return
    sig = sig[: N - i] * gain
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    bus[i: i + len(sig), 0] += sig * l * 1.414
    bus[i: i + len(sig), 1] += sig * r * 1.414


def filt(x, kind, f, order=2):
    return sosfilt(butter(order, f, btype=kind, fs=RATE, output="sos"), x)


def saw(f, n, phase=0.0):
    """Band-limited sawtooth from its first partials."""
    t = np.arange(n) / RATE
    y = np.zeros(n)
    k = 1
    while k * f < 9000 and k <= 40:
        y += np.sin(2 * np.pi * k * f * t + phase * k) / k
        k += 1
    return y * 0.6


def supersaw(m, n):
    return sum(saw(hz(m) * 2 ** (d / 1200), n, ph_) for d, ph_ in ((-11, 0.3), (-4, 1.7), (0, 0.0), (5, 2.9), (12, 4.1))) / 5


# ---------------------------------------------------------------- harmony
CH = {"Dm": [50, 53, 57], "Bb": [46, 50, 53], "C": [48, 52, 55], "F": [53, 57, 60], "Fadd9": [53, 57, 60, 67]}
ROOT = {"Dm": 38, "Bb": 34, "C": 36, "F": 41, "Fadd9": 29}
BARS = ["Dm", "Dm", "Bb", "C"] + ["F", "C", "Dm", "Bb", "F", "C", "Dm", "Bb", "F", "Bb", "C"] + ["Fadd9", "Fadd9", "Fadd9"]
assert len(BARS) == 18
DROP, END = 8.0, 30.0


def chord_at(t):
    return BARS[min(17, int(t // 2))]


music = np.zeros((N, 2))
fx = np.zeros((N, 2))
pump = np.zeros((N, 2))    # layers that duck under the kick


# ---------------------------------------------------------------- drums
def kick():
    n = at(0.4)
    t = np.arange(n) / RATE
    f = 48 + 110 * np.exp(-t / 0.035)
    y = np.sin(2 * np.pi * np.cumsum(f) / RATE) * np.exp(-t / 0.16)
    y[: at(0.004)] += rng.normal(0, 0.4, at(0.004))
    return np.tanh(1.6 * y)


def noise_hit(length, lo, hi, decay):
    n = at(length)
    return filt(rng.normal(0, 1, n), "band", [lo, hi]) * np.exp(-np.arange(n) / RATE / decay)


def clap():
    n = at(0.3)
    y = np.zeros(n)
    for d in (0.0, 0.011, 0.023):
        h = noise_hit(0.26, 1000, 5200, 0.07)
        i = at(d)
        m_ = min(len(h), n - i)
        y[i: i + m_] += h[:m_]
    return y


K = kick()
for i in range(8):            # 4–8 s: the pulse wakes, low-passed
    place(music, filt(K, "low", 180 + 60 * i), 4 + BEAT * i, gain=0.24 + 0.02 * i)
for i in range(44):           # 8–30 s: four on the floor
    tk = DROP + BEAT * i
    if 18.5 <= tk < 19.0 or 29.0 <= tk < 30.0:
        continue              # a breath before two of the changes
    place(music, K, tk, gain=0.56)
place(music, K, END, gain=0.8)
CL = clap()
for i in range(44):
    tc = DROP + BEAT * i
    if i % 2 == 1 and tc < 29.0:
        place(music, CL, tc, gain=0.21)
for i in range(88):           # hats: closed on 8ths, open on the off-beat
    th = DROP + 0.25 * i
    if th >= 29.5:
        break
    off = i % 2 == 1
    place(music, noise_hit(0.16, 7000, 15000, 0.06 if off else 0.014), th, pan=0.25, gain=0.075 if off else 0.04)
for i in range(64):           # 16th shaker from 13 s
    ts = 13.0 + 0.125 * i * 2 + 0.125
    if ts < 29.0:
        place(music, noise_hit(0.05, 9000, 16000, 0.01), ts, pan=-0.35, gain=0.028)
for i in range(16):           # the problem: a dry clock tick
    place(music, noise_hit(0.04, 2500, 6000, 0.006), 0.5 + 0.5 * i * 0.5, pan=0.3 if i % 2 else -0.3, gain=0.11 if i < 14 else 0.06)
for start, length in ((7.0, 1.0), (29.0, 1.0)):   # snare rolls into the two big changes
    steps = 16
    for i in range(steps):
        place(music, noise_hit(0.09, 1400, 6000, 0.03), start + i * length / steps, gain=0.06 + 0.11 * i / steps)

# ---------------------------------------------------------------- pad (pumps with the kick)
for b, ch in enumerate(BARS):
    t0 = 2.0 * b
    length = 2.05 if b < 15 else (5.2 if b == 15 else 0)
    if not length:
        continue
    n = at(length)
    for k, m in enumerate(CH[ch]):
        y = supersaw(m + 12, n) * env(n, 0.03 if b >= 4 else 0.4, 4.0, 0.85, 0.12 if b < 15 else 3.6)
        cut = (1000 if b < 2 else 1500) if b < 4 else (3200 if b < 15 else 2600)
        place(pump if 4 <= b < 15 else music, filt(y, "low", cut), t0, pan=(-0.5, 0.5, 0.0, 0.3)[k],
              gain=0.16 if b < 4 else (0.11 if b < 15 else 0.17))

# ---------------------------------------------------------------- bass
for i in range(88):
    tb = DROP + 0.25 * i
    if tb >= 29.0 or (18.5 <= tb < 19.0):
        continue
    if i % 2 == 0 and i % 8 != 6:
        continue              # off-beat 8ths, with a pickup at the end of each bar
    m = ROOT[chord_at(tb)] + (12 if i % 8 == 7 else 0)
    n = at(0.2)
    y = filt(saw(hz(m), n), "low", 700) + np.sin(2 * np.pi * hz(m) * np.arange(n) / RATE)
    place(music, y * env(n, 0.004, 0.12, 0.3, 0.03), tb, gain=0.19)
for b in range(4):            # 0–8 s: one long low note per bar
    n = at(2.0)
    m = ROOT[BARS[b]]
    place(music, np.sin(2 * np.pi * hz(m) * np.arange(n) / RATE) * env(n, 0.05, 3, 0.8, 0.4), 2.0 * b, gain=0.2)
n = at(5.0)
place(music, np.sin(2 * np.pi * hz(29) * np.arange(n) / RATE) * env(n, 0.02, 3, 0.7, 3.5), END, gain=0.2)


# ---------------------------------------------------------------- pluck arpeggio and lead
def pluck(m, length=0.3, bright=2600):
    n = at(length)
    t = np.arange(n) / RATE
    y = saw(hz(m), n) * np.exp(-t / 0.09)
    return filt(y, "low", bright)


for i in range(int(30 / 0.25)):
    tp = 0.25 * i
    if tp >= 29.0:
        break
    b = int(tp // 2)
    notes = CH[BARS[b]]
    seq = [notes[0] + 12, notes[2] + 12, notes[1] + 24, notes[2] + 12, notes[0] + 24, notes[2] + 12, notes[1] + 12, notes[2] + 24]
    if tp < 4:
        bright, g = 1300, 0.13 if i % 2 == 0 else 0.07
    elif tp < DROP:
        bright, g = 1400 + 400 * (tp - 4), 0.1
    else:
        bright, g = 3000, 0.075
    place(music, pluck(seq[i % 8], 0.3, bright), tp, pan=0.4 if i % 2 else -0.4, gain=g)


def lead(m, length):
    n = at(length)
    t = np.arange(n) / RATE
    y = (saw(hz(m), n) + 0.5 * saw(hz(m) * 1.005, n, 1.0)) * (1 + 0.03 * np.sin(2 * np.pi * 5.5 * t))
    return filt(y, "low", 4200) * env(n, 0.012, 0.5, 0.55, 0.06)


# a hook, one phrase per chord, stated from 13 s (the software) and lifted an octave from 25 s (the dashboard)
PHRASE = {
    "F": [(0.0, 69, 0.45), (0.5, 72, 0.2), (0.75, 77, 0.7), (1.5, 76, 0.45)],
    "C": [(0.0, 76, 0.45), (0.5, 72, 0.2), (0.75, 79, 0.7), (1.5, 76, 0.45)],
    "Dm": [(0.0, 77, 0.45), (0.5, 74, 0.2), (0.75, 81, 0.7), (1.5, 77, 0.45)],
    "Bb": [(0.0, 74, 0.45), (0.5, 77, 0.2), (0.75, 82, 0.7), (1.5, 81, 0.45)],
}
for b in range(6, 15):
    for dt, m, ln in PHRASE[BARS[b]]:
        tl = 2.0 * b + dt
        if 13.0 <= tl < 29.0:
            place(music, lead(m + (12 if tl >= 25.0 else 0), ln), tl, pan=0.1, gain=0.085 if tl < 25.0 else 0.075)


def bell(m, length=1.6):
    n = at(length)
    t = np.arange(n) / RATE
    f = hz(m)
    return np.sin(2 * np.pi * f * t) * np.exp(-t / 0.5) + 0.35 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t / 0.12)


for i, m in enumerate([77, 81, 84, 89, 91]):   # the name: a rising figure, then rest
    place(music, bell(m, 2.4), END + 0.12 + 0.22 * i, pan=-0.4 + 0.2 * i, gain=0.12)
for i, m in enumerate([84, 89, 93]):
    place(music, bell(m, 2.6), 33.0 + 0.18 * i, pan=-0.2 + 0.2 * i, gain=0.1)

# ---------------------------------------------------------------- side-chain: pad ducks on every beat
tt = np.arange(N) / RATE
duck = 1 - 0.72 * np.exp(-((tt - DROP) % BEAT) / 0.13)
duck[tt < DROP] = 1.0
music += pump * duck[:, None]


# ---------------------------------------------------------------- sound design, timed to the picture
def riser(length):
    n = at(length)
    t = np.arange(n) / RATE
    x = rng.normal(0, 1, n)
    y = np.zeros(n)
    for k in range(0, n, 2400):
        f0 = 400 + 7000 * (k / n) ** 2
        seg = x[k: k + 2400]
        y[k: k + len(seg)] = filt(seg, "band", [f0, f0 * 1.6])
    return y * (t / length) ** 2


def whoosh(length=0.42, lo=500, hi=3500):
    n = at(length)
    t = np.arange(n) / RATE
    return filt(rng.normal(0, 1, n), "band", [lo, hi]) * np.sin(np.pi * t / length) ** 2


def swish(length=0.2, f0=1500, f1=6500):
    """A short airy sweep for a line of type or a drawn stroke."""
    n = at(length)
    x = rng.normal(0, 1, n)
    y = np.zeros(n)
    step = 600
    for k in range(0, n, step):
        f = f0 * (f1 / f0) ** (k / n)
        seg = x[k: k + step]
        y[k: k + len(seg)] = filt(seg, "band", [f, min(f * 1.7, 20000)])
    return y * np.sin(np.pi * np.arange(n) / n) ** 2


def impact(decay=0.7):
    n = at(2.4)
    t = np.arange(n) / RATE
    return np.sin(2 * np.pi * 43 * t) * np.exp(-t / decay) + 0.5 * filt(rng.normal(0, 1, n), "low", 800) * np.exp(-t / 0.16)


def thud(f=85):
    n = at(0.22)
    t = np.arange(n) / RATE
    y = np.sin(2 * np.pi * np.cumsum(f * 0.65 + f * 0.6 * np.exp(-t / 0.03)) / RATE) * np.exp(-t / 0.07)
    return y + 0.3 * filt(rng.normal(0, 1, n), "low", 1200) * np.exp(-t / 0.012)


def crash():
    n = at(2.2)
    return filt(rng.normal(0, 1, n), "high", 5000) * np.exp(-np.arange(n) / RATE / 0.55)


def tick(f=2300, length=0.05):
    n = at(length)
    t = np.arange(n) / RATE
    return np.sin(2 * np.pi * f * t) * np.exp(-t / 0.012) + 0.3 * rng.normal(0, 1, n) * np.exp(-t / 0.003)


def key_click():
    """A plastic calculator key."""
    n = at(0.07)
    t = np.arange(n) / RATE
    return filt(rng.normal(0, 1, n), "band", [1500, 5200]) * np.exp(-t / 0.004) + 0.7 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.014)


def rustle(length=0.5):
    """Paper bills."""
    n = at(length)
    grain = np.abs(filt(rng.normal(0, 1, n), "low", 28)) * 40
    return filt(rng.normal(0, 1, n), "band", [2600, 9000]) * np.clip(grain, 0, 1.5) * np.sin(np.pi * np.arange(n) / n)


def beep(f=1950, length=0.085):
    """A barcode scanner."""
    n = at(length)
    t = np.arange(n) / RATE
    y = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t)
    return y * env(n, 0.002, 1.0, 1.0, 0.012)


def alert():
    """Two falling notes: something is wrong."""
    n = at(0.075)
    t = np.arange(n) / RATE
    one = lambda f: np.tanh(2.2 * np.sin(2 * np.pi * f * t)) * env(n, 0.003, 1, 1, 0.02)  # noqa: E731
    return np.concatenate([one(740), np.zeros(at(0.02)), one(554)])


def pop(f=900, length=0.09):
    n = at(length)
    t = np.arange(n) / RATE
    return np.sin(2 * np.pi * (f + 900 * np.exp(-t / 0.01)) * t) * np.exp(-t / 0.035)


def shutter():
    return noise_hit(0.05, 1800, 7000, 0.008) + 0.6 * np.pad(noise_hit(0.04, 1200, 5000, 0.007), (at(0.035), 0))[: at(0.05)]


def ding(m, length=1.1):
    n = at(length)
    t = np.arange(n) / RATE
    f = hz(m)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.32) + 0.4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / 0.09)
            + 0.2 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t / 0.04))


def late(sig, delay, n):
    """sig delayed by `delay` seconds, cut or padded to n samples."""
    y = np.zeros(n)
    i = at(delay)
    m_ = max(0, min(len(sig), n - i))
    y[i: i + m_] = sig[:m_]
    return y


def register():
    """Payment taken: a till bell with a short coin ring."""
    n = at(1.0)
    t = np.arange(n) / RATE
    bell_ = late(ding(96, 1.0), 0, n) + 0.7 * late(ding(100, 0.9), 0.085, n)
    coins = sum(np.sin(2 * np.pi * f * t + k) for k, f in enumerate((3310, 4120, 5230, 6170, 7450))) / 5
    coins *= (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 31 * t))) * np.exp(-t / 0.16)
    return bell_ + 0.45 * late(coins, 0.03, n)


def printer(length=0.55):
    n = at(length)
    t = np.arange(n) / RATE
    return filt(rng.normal(0, 1, n), "band", [1500, 5000]) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 38 * t))) * env(n, 0.01, 1, 1, 0.08)


def zip_(length, f0, f1):
    n = at(length)
    t = np.arange(n) / RATE
    f = f0 * (f1 / f0) ** (t / length)
    return np.sin(2 * np.pi * np.cumsum(f) / RATE) * np.sin(np.pi * t / length) ** 0.7


def shimmer(length=0.7, count=16, lo=3800, hi=9000):
    n = at(length)
    y = np.zeros(n)
    for k in range(count):
        m = at(0.09)
        i = int((n - m) * k / count)
        f = lo * (hi / lo) ** rng.random()
        tt_ = np.arange(m) / RATE
        y[i: i + m] += np.sin(2 * np.pi * f * tt_) * np.exp(-tt_ / 0.02)
    return y


def power_on():
    n = at(0.7)
    t = np.arange(n) / RATE
    hum = np.sin(2 * np.pi * (110 + 110 * t / 0.7) * t) * np.sin(np.pi * t / 0.7) ** 2
    return 0.5 * hum + 0.8 * late(ding(84, 0.5), 0.1, n) + 0.6 * late(ding(91, 0.4), 0.22, n)


# -- 0–4 s: the manual counter
place(fx, whoosh(0.9, 300, 2400)[::-1], 0.0, gain=0.22)             # the pull-back from the calculator
for k, tk in enumerate((0.08, 0.22, 0.33, 0.5, 0.62)):             # calculator keys
    place(fx, key_click(), tk, pan=-0.35, gain=0.25 - 0.02 * k)
place(fx, rustle(0.6), 0.15, pan=-0.2, gain=0.3)                   # the spike of paper bills
place(fx, rustle(0.4), 1.7, pan=0.3, gain=0.16)
for tk in (0.4, 0.7):                                              # lines of type
    place(fx, swish(0.22), tk - 0.02, gain=0.14)
place(fx, impact(0.4), 1.05, gain=0.2)                             # MANUALLY?
place(fx, thud(70), 1.05, gain=0.22)
place(fx, swish(0.34, 900, 3600), 1.45, pan=0.1, gain=0.17)        # the coral underline
for k, tk in enumerate((2.0, 2.5, 3.0)):                           # three problems framed
    pan = (-0.5, 0.2, 0.5)[k]
    place(fx, shutter(), tk, pan=pan, gain=0.46)
    place(fx, swish(0.3, 2500, 1200), tk, pan=pan, gain=0.1)
place(fx, whoosh(0.55), 3.52, gain=0.3)                            # they lift out
# -- 4–8 s: three problems
for k in range(3):                                                 # cards land
    place(fx, thud(95 - 8 * k), 4.1 + 0.03 * k, pan=-0.2, gain=0.22)
    place(fx, tick(1700 + 200 * k, 0.06), 4.12 + 0.14 * k, gain=0.16)
for k, tk in enumerate((4.85, 5.0, 5.15)):                         # warning badges
    place(fx, alert(), tk, pan=0.45, gain=0.1)
for k, tk in enumerate((5.0, 5.25)):
    place(fx, swish(0.22), tk - 0.02, gain=0.13)
place(fx, shimmer(0.6, 12), 5.6, pan=0.1, gain=0.11)               # SOMETHING BETTER.
place(fx, ding(89, 0.9), 5.62, gain=0.13)
place(fx, swish(0.4, 1200, 7000), 6.2, gain=0.15)                  # its underline
for k in range(3):                                                 # the problems dim
    place(fx, pop(520 - 70 * k, 0.12), 6.5 + 0.25 * k, pan=-0.3, gain=0.24)
place(fx, riser(2.0), 6.0, gain=0.24)
place(fx, whoosh(0.55, 400, 5000), 7.68, gain=0.34)                # rows slide apart
# -- 8–13 s: the modern counter
place(fx, impact(), DROP, gain=0.24)
place(fx, crash(), DROP, gain=0.1)
for tk in (8.3, 8.5, 8.75, 10.0):                                  # the product name
    place(fx, swish(0.22), tk - 0.02, gain=0.12)
place(fx, power_on(), 9.0, gain=0.24)                              # the screen wakes
for tk in (9.5, 10.0, 10.5):                                       # barcode scans at the counter
    place(fx, beep(), tk, pan=0.35, gain=0.19)
    place(fx, tick(2600, 0.04), tk + 0.1, pan=-0.2, gain=0.1)      # the row lands on the bill
place(fx, printer(0.6), 11.0, pan=0.55, gain=0.3)                 # the receipt printer
place(fx, riser(1.8), 11.2, gain=0.2)                              # push in to the screen
place(fx, whoosh(0.7, 250, 2800), 12.35, gain=0.26)
# -- 13–19 s: the software
place(fx, thud(80), 13.0, gain=0.26)
place(fx, crash(), 13.0, gain=0.07)
place(fx, swish(0.24), 13.1, gain=0.14)
for tk in (13.5, 13.75):
    place(fx, beep(), tk, pan=0.3, gain=0.19)
    place(fx, tick(2600, 0.04), tk + 0.08, pan=-0.2, gain=0.1)
place(fx, key_click(), 14.2, pan=0.3, gain=0.3)             # UPI chosen
place(fx, register(), 14.5, pan=0.2, gain=0.2)                     # paid
place(fx, printer(0.35), 14.68, pan=0.4, gain=0.1)                 # bill printed
place(fx, whoosh(0.4), 14.93, gain=0.24)                           # to inventory
place(fx, swish(0.24), 15.04, gain=0.14)
for k in range(5):                                                 # stock counts fall
    place(fx, tick(2100 - 130 * k, 0.05), 15.55 + 0.12 * k, pan=0.4, gain=0.15)
    place(fx, zip_(0.18, 900 - 60 * k, 600 - 60 * k), 15.55 + 0.12 * k, pan=-0.1, gain=0.06)
place(fx, key_click(), 16.33, gain=0.24)                           # reorder placed
place(fx, ding(93, 0.8), 16.37, gain=0.14)
place(fx, whoosh(0.5), 16.92, gain=0.26)                           # to the dashboard
for k, tk in enumerate((17.12, 17.26)):                            # two more monitors arrive
    place(fx, thud(90), tk + 0.18, pan=(-0.5, 0.5)[k], gain=0.2)
    place(fx, swish(0.3, 800, 3000), tk, pan=(-0.5, 0.5)[k], gain=0.12)
for k in range(7):                                                 # bars and trend
    place(fx, tick(1500 + 160 * k, 0.05), 17.45 + 0.07 * k, gain=0.1)
place(fx, zip_(0.7, 700, 1900), 17.9, pan=0.1, gain=0.07)
# -- 19–25 s: one solution, three kinds of shop
place(fx, whoosh(0.5), 18.74, gain=0.3)                            # monitors become cards
place(fx, crash(), 19.0, gain=0.08)
for k in range(3):
    place(fx, thud(100 - 8 * k), 19.2 + 0.02 * k, gain=0.18)
    place(fx, tick(1800 + 180 * k, 0.06), 19.24 + 0.16 * k, gain=0.14)
for tk in (19.5, 20.3, 20.5):
    place(fx, swish(0.22), tk - 0.02, gain=0.12)
for k, tk in enumerate((20.5, 21.25, 22.0)):                       # each shop is ticked
    place(fx, pop(800 + 250 * k), tk, pan=0.4, gain=0.2)
    place(fx, ding((89, 93, 96)[k], 0.9), tk + 0.06, pan=0.4, gain=0.15)
place(fx, zip_(0.5, 600, 2400), 22.65, pan=0.45, gain=0.1)         # one line joins them
place(fx, ding(101, 1.0), 23.15, pan=0.4, gain=0.12)
for k in range(3):                                                 # a glint on each card
    place(fx, shimmer(0.55, 12), 23.3 + 0.12 * k, pan=-0.4 + 0.4 * k, gain=0.07)
# -- 25–30 s: the dashboard
place(fx, whoosh(0.55), 24.66, gain=0.3)                           # cards leave
place(fx, crash(), 25.0, gain=0.07)
place(fx, swish(0.4, 600, 2600), 25.12, gain=0.16)                 # the laptop rises
place(fx, thud(75), 25.42, gain=0.24)
place(fx, swish(0.24), 25.2, gain=0.1)
for k in range(10):                                                # figures count up
    place(fx, tick(1900 + 90 * k, 0.04), 25.46 + 0.055 * k, pan=-0.3 + 0.06 * k, gain=0.09)
place(fx, whoosh(0.55, 300, 2600), 26.68, gain=0.26)               # zoom to sales
place(fx, swish(0.24), 26.83, gain=0.12)
for k in range(7):                                                 # the trend line
    place(fx, tick(1500 + 160 * k, 0.05), 27.1 + 0.1 * k, pan=-0.4 + 0.13 * k, gain=0.13)
place(fx, zip_(0.7, 500, 1700), 27.1, gain=0.07)
place(fx, pop(1300), 27.8, pan=0.4, gain=0.18)                     # today's figure
place(fx, ding(96, 0.7), 27.84, pan=0.4, gain=0.1)
place(fx, whoosh(0.55, 300, 2600), 28.22, gain=0.26)               # zoom to stock
place(fx, swish(0.24), 28.38, gain=0.12)
place(fx, zip_(0.6, 400, 1500), 28.75, gain=0.11)                  # the low item refills
place(fx, ding(98, 0.8), 29.27, gain=0.14)                         # restocked
place(fx, riser(1.2), 28.8, gain=0.36)
place(fx, whoosh(0.6, 200, 3000), 29.6, gain=0.36)                 # the blue curtain
# -- 30–35 s: the name
place(fx, impact(0.9), END, gain=0.27)
place(fx, crash(), END, gain=0.11)
place(fx, swish(0.5, 1500, 9000), 30.12, gain=0.13)                 # the logo wipes on
place(fx, shimmer(0.5, 12), 30.3, gain=0.09)
for tk in (30.85, 31.1):
    place(fx, swish(0.22), tk - 0.02, gain=0.12)
place(fx, tick(1700, 0.06), 31.55, gain=0.1)
place(fx, shimmer(0.7, 18), 31.6, pan=0.0, gain=0.1)               # a glint across the logo
for k, tk in enumerate((32.0, 32.18, 32.36)):                      # call, email, website
    place(fx, pop(900 + 160 * k), tk, pan=-0.4, gain=0.16)
    place(fx, tick(2300 + 150 * k, 0.06), tk + 0.02, pan=-0.4, gain=0.1)
for tk in (33.0, 33.18):
    place(fx, swish(0.24), tk - 0.02, gain=0.12)

# ---------------------------------------------------------------- room, master
ir_n = at(1.6)
ti = np.arange(ir_n) / RATE
ir = np.stack([filt(rng.normal(0, 1, ir_n) * np.exp(-ti / 0.3), "low", 6500) for _ in range(2)], 1)
ir /= np.sqrt(np.sum(ir ** 2, 0))


def room(x, amount):
    wet = np.stack([fftconvolve(x[:, ch], ir[:, ch])[:N] for ch in range(2)], 1)
    return x + amount * wet


# the music steps back a little under each effect, so the effects read without being loud
level = np.abs(fx).max(1)
k_ = at(0.03)
level = np.convolve(level, np.ones(k_) / k_, "same")
duck_fx = 1 - 0.5 * np.clip(level / 0.12, 0, 1)
duck_fx = np.convolve(duck_fx, np.ones(at(0.05)) / at(0.05), "same")
music_out = room(music, 0.2) * duck_fx[:, None]
fx_out = room(fx, 0.16) * FX_LEVEL


def master(x):
    x = filt(x.T, "high", 28).T
    x[-at(0.6):] *= np.linspace(1, 0, at(0.6))[:, None]
    return x


mix = master(music_out + fx_out)
print("peak before limiting %.2f" % np.abs(mix).max())
pre = min(1.0, 1.5 / np.abs(mix).max())        # keep the soft limiter out of heavy distortion
mix = np.tanh(mix * pre * 1.1) / 1.1
scale = 0.89 / max(1e-9, np.abs(mix).max())


def write(name, x):
    path = HERE / "audio" / name
    path.parent.mkdir(exist_ok=True)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())
    return path


print(write("score.wav", mix * scale))
write("stem-music.wav", master(music_out) * pre * scale)      # stems, for checking the balance by ear
write("stem-effects.wav", master(fx_out) * pre * scale)
