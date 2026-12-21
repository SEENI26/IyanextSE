"""Original score and sound design for the IYANEXT launch film. Nothing sampled; all synthesized here.

120 BPM, one chord per 2-second bar, written against the picture timings in film.py.
Writes audio/score.wav (48 kHz stereo float WAV, 26 s).
Run:  ~/.local/share/skill-envs/media/bin/python score.py
"""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

RATE, SECONDS = 48000, 26.0
N = int(RATE * SECONDS)
rng = np.random.default_rng(7)
HERE = Path(__file__).resolve().parent


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def at(t):
    return int(round(t * RATE))


def env(n, a, d, sustain=0.0, r=0.0):
    """Attack / exponential decay toward sustain / linear release, in samples."""
    t = np.arange(n) / RATE
    e = np.where(t < a, t / max(a, 1e-6), sustain + (1 - sustain) * np.exp(-(t - a) / max(d, 1e-6)))
    if r > 0:
        tail = int(r * RATE)
        if tail < n:
            e[-tail:] *= np.linspace(1, 0, tail)
    return e


def place(bus, sig, t, pan=0.0, gain=1.0):
    i = at(t)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    bus[i : i + len(sig), 0] += sig * l * 1.414
    bus[i : i + len(sig), 1] += sig * r * 1.414


def filt(x, kind, f):
    sos = butter(2 if kind != "band" else 2, f, btype=kind, fs=RATE, output="sos")
    return sosfilt(sos, x)


def saw(f, n, harmonics=10, detune=0.0):
    t = np.arange(n) / RATE
    y = np.zeros(n)
    for k in range(1, harmonics + 1):
        if f * k > 16000:
            break
        y += np.sin(2 * np.pi * f * k * (1 + detune) * t + k * 0.7) / k
    return y


# ---------------------------------------------------------------- harmony
# D major. One chord per bar; bar b covers [2b, 2b+2).
CHORDS = {
    "Bm": [59, 62, 66], "G": [55, 59, 62], "D": [62, 66, 69], "A": [57, 61, 64], "Asus": [57, 62, 64], "Dmaj": [62, 66, 69, 73],
}
BARS = ["Bm", "G", "D", "A", "Bm", "G", "D", "A", "Bm", "G", "Asus", "Dmaj", "Dmaj"]
ROOT = {"Bm": 47, "G": 43, "D": 50, "A": 45, "Asus": 45, "Dmaj": 38}

music = np.zeros((N, 2))
fx = np.zeros((N, 2))

# pads: detuned saws, filtered, slow attack; the last chord rings out
for b, ch in enumerate(BARS):
    if b == 12:
        continue
    length = 2.25 if b < 11 else 4.6
    n = at(length)
    for k, m in enumerate(CHORDS[ch]):
        y = sum(saw(hz(m), n, 9, d) for d in (-0.004, 0.0, 0.0045)) / 3
        y = filt(y, "low", 1500 if b < 11 else 2600)
        y *= env(n, 0.35 if b else 0.6, 4.0, 0.85, 0.5 if b < 11 else 2.6)
        gain = 0.045 if b not in (9, 10) else 0.06
        place(music, y, 2 * b, pan=(-0.35, 0.0, 0.35, 0.15)[k], gain=gain)

# kick on every beat 2–18 s (not in the breakdown), plus the final hit at 22 s
def kick():
    n = at(0.45)
    t = np.arange(n) / RATE
    f = 48 + 110 * np.exp(-t / 0.045)
    y = np.sin(2 * np.pi * np.cumsum(f) / RATE) * np.exp(-t / 0.16)
    y[: at(0.004)] += rng.normal(0, 0.4, at(0.004))
    return y


K = kick()
kicks = [2 + 0.5 * i for i in range(32)] + [22.0]
for tk in kicks:
    place(music, K, tk, gain=0.55 if tk != 22.0 else 0.8)

# bass: 8th-note pulse 2–18 s, ducked under each kick; long root under the end
for i in range(64):
    tb = 2 + 0.25 * i
    ch = BARS[int(tb // 2)]
    m = ROOT[ch]
    n = at(0.24)
    t = np.arange(n) / RATE
    y = np.sin(2 * np.pi * hz(m) * t) + 0.25 * np.sin(2 * np.pi * hz(m) * 2 * t)
    y *= env(n, 0.006, 0.12, 0.3, 0.03) * (0.55 if i % 2 == 0 else 0.9)
    place(music, y, tb, gain=0.16)
for tb, ch, length in ((18.0, "G", 2.0), (20.0, "Asus", 2.0), (22.0, "Dmaj", 3.8)):
    n = at(length)
    t = np.arange(n) / RATE
    y = np.sin(2 * np.pi * hz(ROOT[ch]) * t) * env(n, 0.05, 3, 0.7, 1.2)
    place(music, y, tb, gain=0.12)

# plucked arpeggio, 16ths from 2 s; half density in the breakdown; sparkle in the opening bar
def pluck(m, length=0.22):
    n = at(length)
    t = np.arange(n) / RATE
    f = hz(m)
    y = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 3 * f * t)
    return y * env(n, 0.002, 0.09, 0.0, 0.02)


for i in range(16 * 10):
    tp = 2 + 0.125 * i
    if tp >= 22:
        break
    b = int(tp // 2)
    if b >= 9 and i % 2:
        continue
    notes = CHORDS[BARS[b]]
    seq = [notes[0] + 12, notes[1] + 12, notes[2] + 12, notes[1] + 24]
    place(music, pluck(seq[i % 4]), tp, pan=-0.45 if i % 2 else 0.45, gain=0.075 if b < 9 else 0.06)
for i, m in enumerate([78, 81, 83, 85, 86, 90]):
    place(music, pluck(m, 0.6), 0.25 + 0.25 * i, pan=(-0.5 + 0.2 * i), gain=0.05)

# hats from 6 s, offbeat opens; claps on 2 and 4 in the AI section
def noise_hit(length, lo, hi, decay):
    n = at(length)
    y = filt(rng.normal(0, 1, n), "band", [lo, hi]) * np.exp(-np.arange(n) / RATE / decay)
    return y


for i in range(48):
    th = 6 + 0.25 * i
    if th >= 18:
        break
    off = i % 2 == 1
    place(music, noise_hit(0.12, 7000, 15000, 0.05 if off else 0.018), th, pan=0.25, gain=0.07 if off else 0.045)
for i in range(12):
    tc = 12.5 + 0.5 * i
    if i % 2 == 0 and tc < 18:
        place(music, noise_hit(0.3, 900, 4500, 0.09), tc, gain=0.22)

# risers into Grow→AI (12 s) and into the end (22 s)
def riser(length):
    n = at(length)
    t = np.arange(n) / RATE
    x = rng.normal(0, 1, n)
    y = np.zeros(n)
    for k in range(0, n, 2400):
        frac = k / n
        seg = x[k : k + 2400]
        f0 = 400 + 6000 * frac ** 2
        y[k : k + len(seg)] = filt(seg, "band", [f0, f0 * 1.6])
    return y * (t / length) ** 2


place(fx, riser(1.6), 10.4, gain=0.16)
place(fx, riser(1.9), 20.1, gain=0.2)

# impact and shimmer on the logo
n = at(2.5)
t = np.arange(n) / RATE
boom = np.sin(2 * np.pi * 46 * t) * np.exp(-t / 0.7) + 0.6 * filt(rng.normal(0, 1, n), "low", 600) * np.exp(-t / 0.18)
place(fx, boom, 22.0, gain=0.35)
for i, m in enumerate([86, 90, 93, 98]):
    place(music, pluck(m, 1.4), 22.5 + 0.25 * i, pan=(-0.3 + 0.2 * i), gain=0.05)

# whooshes on scene transfers
def whoosh(length=0.42):
    n = at(length)
    t = np.arange(n) / RATE
    x = rng.normal(0, 1, n)
    e = np.sin(np.pi * t / length) ** 2
    return filt(x, "band", [500, 3500]) * e


for tw in (1.85, 3.36, 4.56, 5.95, 9.92, 11.95, 13.95, 15.95, 17.95, 21.25):
    place(fx, whoosh(), tw - 0.12, pan=0.0, gain=0.16)

# interface ticks exactly on the frames where things snap
def tick(f=2300, length=0.05):
    n = at(length)
    t = np.arange(n) / RATE
    return (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.012) + 0.3 * rng.normal(0, 1, n) * np.exp(-t / 0.003))


builds = [2.0, 2.25, 2.375, 2.5, 2.625, 2.75, 2.875, 3.0]
for k, tt in enumerate(builds):
    place(fx, tick(1900 + 120 * k), tt, pan=-0.3 + 0.08 * k, gain=0.14)
runs = [(6.5, 0.5), (8.0, 0.25), (9.0, 0.125)]
for s, d in runs:
    for i in range(3):
        place(fx, tick(2600 + 300 * i, 0.08), s + (i + 1) * d, pan=(-0.55, 0.0, 0.55)[i], gain=0.12)
for k, tt in enumerate([12.5, 12.75, 13.0, 13.25, 13.5]):
    place(fx, tick(2100, 0.06), tt, gain=0.12)
for tt in (14.25, 14.75, 15.25):
    place(fx, tick(1500, 0.07), tt, gain=0.1)
for tt in (16.4, 16.5, 16.75, 17.0, 17.25, 17.5):
    place(fx, tick(2400, 0.06), tt, pan=0.3, gain=0.11)
place(fx, pluck(93, 0.9), 11.35, gain=0.08)
for tt in (22.5, 22.75, 23.0, 23.5):
    place(fx, tick(1700, 0.06), tt, gain=0.07)

# room: short stereo reverb on music and effects
ir_n = at(1.6)
tt = np.arange(ir_n) / RATE
ir = np.stack([rng.normal(0, 1, ir_n) * np.exp(-tt / 0.32), rng.normal(0, 1, ir_n) * np.exp(-tt / 0.32)], 1)
ir[:, 0] = filt(ir[:, 0], "low", 6000)
ir[:, 1] = filt(ir[:, 1], "low", 6000)
ir /= np.sqrt(np.sum(ir ** 2, 0))
dry = music + fx
wet = np.stack([fftconvolve(dry[:, ch], ir[:, ch])[:N] for ch in range(2)], 1)
mix = dry + 0.22 * wet
mix[-at(0.4):] *= np.linspace(1, 0, at(0.4))[:, None]
mix /= max(1e-9, np.abs(mix).max()) / 0.89

out = HERE / "audio" / "score.wav"
out.parent.mkdir(exist_ok=True)
pcm = (np.clip(mix, -1, 1) * 32767).astype("<i2")
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(RATE)
    w.writeframes(pcm.tobytes())
print(out, mix.shape)
