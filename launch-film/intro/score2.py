"""Original score and sound design for the IYANEXT company introduction (40 s, 120 BPM, A major).

Synthesized here; no samples or third-party recordings. Timed against film2.py.
Writes audio/score2.wav.   Run:  ~/.local/share/skill-envs/media/bin/python score2.py
"""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

RATE, SECONDS = 48000, 40.0
N = int(RATE * SECONDS)
rng = np.random.default_rng(11)
HERE = Path(__file__).resolve().parent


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
    bus[i : i + len(sig), 0] += sig * l * 1.414
    bus[i : i + len(sig), 1] += sig * r * 1.414


def filt(x, kind, f):
    return sosfilt(butter(2, f, btype=kind, fs=RATE, output="sos"), x)


def tone(f, n, harmonics=(1.0, 0.0, 0.0, 0.0), phase=0.0):
    t = np.arange(n) / RATE
    return sum(a * np.sin(2 * np.pi * f * (k + 1) * t + phase * k) for k, a in enumerate(harmonics) if a)


# ---------------------------------------------------------------- harmony (A major)
CH = {
    "F#m": [54, 57, 61], "D": [50, 54, 57, 62], "A": [57, 61, 64], "E": [56, 59, 64],
    "Aadd9": [57, 61, 64, 71], "Bm": [54, 59, 62],
}
ROOT = {"F#m": 42, "D": 38, "A": 45, "E": 40, "Aadd9": 33, "Bm": 47}
LOOP = ["A", "E", "F#m", "D"]
BARS = ["F#m", "D", "A", "A"] + [LOOP[i % 4] for i in range(11)] + ["Bm", "E", "Aadd9", "Aadd9", "Aadd9"]
assert len(BARS) == 20

music = np.zeros((N, 2))
fx = np.zeros((N, 2))


def chord_at(t):
    return BARS[min(19, int(t // 2))]


# warm electric-piano pad: sine partials with a soft tremolo
for b, ch in enumerate(BARS):
    if b >= 18:
        continue
    length = 2.3 if b < 17 else 6.0
    n = at(length)
    tt = np.arange(n) / RATE
    for k, m in enumerate(CH[ch]):
        y = tone(hz(m), n, (1.0, 0.35, 0.12, 0.05), 0.4)
        y *= (1 + 0.12 * np.sin(2 * np.pi * 4.5 * tt + k)) * env(n, 0.25 if b else 0.8, 3.0, 0.8, 0.5 if b < 17 else 3.2)
        place(music, filt(y, "low", 2400), 2 * b, pan=(-0.4, 0.4, -0.1, 0.2)[k], gain=0.05 if b not in (15, 16) else 0.065)


def kick():
    n = at(0.42)
    t = np.arange(n) / RATE
    f = 50 + 95 * np.exp(-t / 0.04)
    y = np.sin(2 * np.pi * np.cumsum(f) / RATE) * np.exp(-t / 0.15)
    y[: at(0.003)] += rng.normal(0, 0.35, at(0.003))
    return y


K = kick()
for i in range(48):  # 6–30 s, every beat
    place(music, K, 6 + 0.5 * i, gain=0.5)
for tk in (3.0, 34.0):
    place(music, K, tk, gain=0.75)

# bass: syncopated pattern 6–30 s
pattern = [0, 0.75, 1.0, 1.5]
for bar in range(12):
    t0 = 6 + 2 * bar
    for p in pattern + [x + 2 for x in pattern[:0]]:
        for half in (0, 1):
            tb = t0 + p * 0.5 + half * 1.0 if p < 1 else t0 + p * 0.5 + half * 1.0
            if tb >= 30:
                continue
            m = ROOT[chord_at(tb)] + 12 * (1 if ROOT[chord_at(tb)] < 40 else 0)
            n = at(0.22)
            y = tone(hz(m), n, (1.0, 0.3, 0.1)) * env(n, 0.005, 0.11, 0.25, 0.03)
            place(music, y, tb, gain=0.15)
for tb, ch, length in ((30.0, "Bm", 2.0), (32.0, "E", 2.0), (34.0, "Aadd9", 5.6)):
    n = at(length)
    place(music, tone(hz(ROOT[ch]), n) * env(n, 0.04, 3, 0.7, 1.4), tb, gain=0.12)


# marimba-like mallet line on 8ths, a different colour from the launch film
def mallet(m, length=0.3):
    n = at(length)
    t = np.arange(n) / RATE
    f = hz(m)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.12) + 0.4 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.02)
    return y


for i in range(int((34 - 3) / 0.25)):
    tp = 3 + 0.25 * i
    b = int(tp // 2)
    if 30 <= tp < 34 and i % 2:
        continue
    if tp < 6 and i % 2:
        continue
    notes = CH[BARS[b]]
    seq = [notes[0] + 12, notes[2] + 12, notes[1] + 12, notes[2] + 24, notes[1] + 24, notes[2] + 12, notes[0] + 24, notes[1] + 12]
    place(music, mallet(seq[i % 8]), tp, pan=0.35 if i % 2 else -0.35, gain=0.07)
for i, m in enumerate([69, 73, 76, 81]):
    place(music, mallet(m, 0.8), 0.1 + 0.35 * i, pan=-0.3 + 0.2 * i, gain=0.05)


def noise_hit(length, lo, hi, decay):
    n = at(length)
    return filt(rng.normal(0, 1, n), "band", [lo, hi]) * np.exp(-np.arange(n) / RATE / decay)


for i in range(80):  # hats 10–30 s
    th = 10 + 0.25 * i
    if th >= 30:
        break
    off = i % 2 == 1
    place(music, noise_hit(0.12, 7000, 15000, 0.045 if off else 0.016), th, pan=-0.2, gain=0.065 if off else 0.04)
for i in range(32):  # claps on 2 and 4, 14–30 s
    tc = 14.5 + 0.5 * i
    if tc < 30 and i % 2 == 0:
        place(music, noise_hit(0.3, 900, 4200, 0.08), tc, gain=0.2)


def riser(length):
    n = at(length)
    t = np.arange(n) / RATE
    x = rng.normal(0, 1, n)
    y = np.zeros(n)
    for k in range(0, n, 2400):
        f0 = 400 + 6000 * (k / n) ** 2
        seg = x[k : k + 2400]
        y[k : k + len(seg)] = filt(seg, "band", [f0, f0 * 1.6])
    return y * (t / length) ** 2


place(fx, riser(1.4), 1.6, gain=0.13)
place(fx, riser(2.2), 31.8, gain=0.2)

for ti, g in ((3.2, 0.25), (34.0, 0.35)):
    n = at(2.4)
    t = np.arange(n) / RATE
    boom = np.sin(2 * np.pi * 44 * t) * np.exp(-t / 0.7) + 0.5 * filt(rng.normal(0, 1, n), "low", 700) * np.exp(-t / 0.16)
    place(fx, boom, ti, gain=g)
for i, m in enumerate([81, 85, 88, 93]):
    place(music, mallet(m, 1.5), 35.0 + 0.25 * i, pan=-0.3 + 0.2 * i, gain=0.05)


def whoosh(length=0.42):
    n = at(length)
    t = np.arange(n) / RATE
    return filt(rng.normal(0, 1, n), "band", [500, 3500]) * np.sin(np.pi * t / length) ** 2


for tw in (2.75, 5.85, 9.9, 13.9, 17.9, 21.9, 25.9, 29.9, 33.8):
    place(fx, whoosh(), tw - 0.12, gain=0.15)


def tick(f=2300, length=0.05):
    n = at(length)
    t = np.arange(n) / RATE
    return np.sin(2 * np.pi * f * t) * np.exp(-t / 0.012) + 0.3 * rng.normal(0, 1, n) * np.exp(-t / 0.003)


def beep(f=1850, length=0.09):
    n = at(length)
    return np.sin(2 * np.pi * f * np.arange(n) / RATE) * env(n, 0.003, 1.0, 1.0, 0.02)


def pop(f=900, length=0.09):
    n = at(length)
    t = np.arange(n) / RATE
    return np.sin(2 * np.pi * (f + 900 * np.exp(-t / 0.01)) * t) * np.exp(-t / 0.035)


for tt in (0.1, 0.45, 0.8, 3.9, 4.25):
    place(fx, tick(1700, 0.06), tt, gain=0.07)
for tt in (6.5, 7.0, 7.5):  # barcode scans
    place(fx, beep(), tt, gain=0.06)
for tt in (8.0, 8.25, 8.5, 10.6, 11.2, 11.8, 12.4, 12.65, 19.6, 20.1, 30.0, 30.16, 30.32, 36.0):
    place(fx, tick(2300, 0.06), tt, gain=0.1)
n = at(0.45)  # receipt printer
place(fx, filt(rng.normal(0, 1, n), "band", [1500, 5000]) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 38 * np.arange(n) / RATE))) * env(n, 0.01, 1, 1, 0.08), 9.1, gain=0.09)
place(fx, mallet(88, 0.6), 11.35, gain=0.06)
place(fx, mallet(93, 0.9), 12.9, gain=0.06)
for k in range(4):
    place(fx, tick(2000 + 150 * k, 0.05), 14.5 + 0.125 * k, gain=0.08)
place(fx, pop(1100), 16.25, gain=0.16)
n = at(0.3)
place(fx, np.sin(2 * np.pi * 90 * np.arange(n) / RATE) * np.exp(-np.arange(n) / RATE / 0.07), 18.75, gain=0.22)  # pin lands
for tt, f in ((22.5, 800), (23.4, 1150), (24.2, 800), (24.9, 1150)):
    place(fx, pop(f), tt, gain=0.14)
for tt in (26.6, 27.6, 28.6):
    place(fx, whoosh(0.25), tt - 0.1, gain=0.08)
    place(fx, tick(2600, 0.06), tt + 0.3, gain=0.1)

ir_n = at(1.7)
tt = np.arange(ir_n) / RATE
ir = np.stack([filt(rng.normal(0, 1, ir_n) * np.exp(-tt / 0.34), "low", 6000) for _ in range(2)], 1)
ir /= np.sqrt(np.sum(ir ** 2, 0))
dry = music + fx
wet = np.stack([fftconvolve(dry[:, ch], ir[:, ch])[:N] for ch in range(2)], 1)
mix = dry + 0.22 * wet
mix[-at(0.5):] *= np.linspace(1, 0, at(0.5))[:, None]
mix /= max(1e-9, np.abs(mix).max()) / 0.89

out = HERE / "audio" / "score2.wav"
out.parent.mkdir(exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(RATE)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype("<i2").tobytes())
print(out)
