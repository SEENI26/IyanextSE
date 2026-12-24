"""Original score and sound for the restaurant film (20.5 s, 120 BPM, F major).
Synthesized here: no samples, no third-party recordings, no voice. Timed against shots.py.
Run: ~/.local/share/skill-envs/media/bin/python score.py   -> audio/score.wav
"""
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt

RATE, SECONDS = 48000, 20.5
N = int(RATE * SECONDS)
rng = np.random.default_rng(11)
HERE = Path(__file__).resolve().parent
CUTS = [3.5, 6.5, 9.0, 12.0, 15.5, 17.5]
DOOR, POS_TICKET, BOARD_TICKET, CARD = 1.0, 10.3, 13.6, 17.5
music, fx = np.zeros((N, 2)), np.zeros((N, 2))


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def env(n, a, d, sustain=0.0):
    t = np.arange(n) / RATE
    return np.where(t < a, t / max(a, 1e-6), sustain + (1 - sustain) * np.exp(-(t - a) / max(d, 1e-6)))


def place(bus, sig, t, pan=0.0, gain=1.0):
    i = int(round(t * RATE))
    if i >= N or i < 0:
        return
    sig = sig[: N - i] * gain
    bus[i: i + len(sig), 0] += sig * np.cos((pan + 1) * np.pi / 4) * 1.414
    bus[i: i + len(sig), 1] += sig * np.sin((pan + 1) * np.pi / 4) * 1.414


def filt(x, kind, f, order=2):
    return sosfilt(butter(order, f, btype=kind, fs=RATE, output="sos"), x)


def tone(f, n, partials=((1, 1.0),)):
    t = np.arange(n) / RATE
    return sum(a * np.sin(2 * np.pi * f * k * t) for k, a in partials)


def noise(n):
    return rng.standard_normal(n)


# ---- harmony: one chord per two-second bar
CH = {"F": [53, 57, 60, 67], "Dm": [50, 53, 57, 65], "Bb": [46, 53, 58, 62], "C": [48, 55, 60, 64]}
BARS = ["F", "Dm", "Bb", "C", "F", "Dm", "Bb", "C", "F", "F", "F"]
for b, name in enumerate(BARS):
    t0, n = b * 2.0, int(2.3 * RATE)
    pad = np.zeros(n)
    for m in CH[name]:
        for det in (-0.07, 0.06):
            pad += tone(hz(m + det), n, ((1, 1.0), (2, 0.35), (3, 0.18), (4, 0.08)))
    shape = np.minimum(1, np.arange(n) / (0.5 * RATE)) * np.minimum(1, (n - np.arange(n)) / (0.4 * RATE))
    level = 0.035 if t0 < 3.5 else 0.05
    place(music, filt(pad, "low", 1500) * shape, t0, gain=level * (0.8 if t0 >= 17.5 else 1))
    if 3.5 <= t0 < 17.5:
        bn = int(1.9 * RATE)
        bass = tone(hz(CH[name][0] - 12), bn, ((1, 1.0), (2, 0.3))) * env(bn, 0.01, 1.2, 0.2)
        place(music, bass, t0, gain=0.2)
        place(music, bass[: bn // 2], t0 + 1.5, gain=0.12)

# ---- pulse and arpeggio from the first cut to the end card
t = 3.5
step = 0
while t < 17.5 - 1e-6:
    name = BARS[int(t // 2)]
    beat = step % 2 == 0
    if beat:
        n = int(0.28 * RATE)
        tt = np.arange(n) / RATE
        kick = np.sin(2 * np.pi * (48 * tt + 60 * 0.05 * (1 - np.exp(-tt / 0.05)))) * np.exp(-tt / 0.11)
        place(music, kick, t, gain=0.5 if t >= 6.5 else 0.3)
    else:
        n = int(0.05 * RATE)
        place(music, filt(noise(n), "high", 7000) * env(n, 0.001, 0.012), t, pan=0.3, gain=0.07)
    notes = CH[name][1:] + [CH[name][1] + 12]
    m = notes[(step * 3) % len(notes)] + 12
    n = int(0.42 * RATE)
    pl = tone(hz(m), n, ((1, 1.0), (2, 0.4), (3, 0.2), (5, 0.06))) * env(n, 0.004, 0.13)
    place(music, filt(pl, "low", 4200), t, pan=0.5 * np.sin(step * 1.7), gain=0.085 if t >= 6.5 else 0.05)
    t += 0.25
    step += 1


def bell(m, length=1.8):
    n = int(length * RATE)
    return tone(hz(m), n, ((1, 1.0), (2.76, 0.35), (5.4, 0.16), (8.9, 0.06))) * env(n, 0.002, length / 3.2)


def swish(length=0.34, f0=900, f1=5200):
    n = int(length * RATE)
    k = np.linspace(0, 1, n)
    x = noise(n) * np.sin(np.pi * k) ** 2
    lo = filt(x, "band", [f0, f0 * 2.2])
    hi = filt(x, "band", [f1 * 0.6, f1])
    return lo * (1 - k) + hi * k


# ---- sound effects, each on its picture
door = int(1.5 * RATE)
k = np.linspace(0, 1, door)
place(fx, filt(noise(door), "band", [220, 1400]) * np.sin(np.pi * k) ** 1.5, DOOR, pan=-0.1, gain=0.1)   # doors swing open
place(fx, bell(84, 1.2), DOOR + 1.35, pan=0.2, gain=0.05)                                               # entrance chime
place(fx, bell(89, 1.0), DOOR + 1.5, pan=0.3, gain=0.04)
for i, c in enumerate(CUTS[:-1]):
    place(fx, swish(), c - 0.2, pan=(-0.5, 0.4, -0.3, 0.5, 0.0)[i], gain=0.09)
for when, pan in ((POS_TICKET, -0.15), (BOARD_TICKET, 0.25)):                                             # a new order arrives
    place(fx, bell(88, 0.9), when, pan=pan, gain=0.16)
    place(fx, bell(93, 1.3), when + 0.11, pan=pan, gain=0.16)
sz = int(3.5 * RATE)
k = np.linspace(0, 1, sz)
sizzle = filt(noise(sz), "high", 5200) * (0.6 + 0.4 * np.sin(2 * np.pi * 7.3 * k * 3.5 + rng.random())) * np.sin(np.pi * k) ** 0.6
place(fx, sizzle, 12.0, pan=0.35, gain=0.022)                                                            # the kitchen at work
place(fx, swish(0.9, 500, 7000), CARD - 0.75, gain=0.11)
for m, d, g in ((65, 0.0, 0.22), (72, 0.0, 0.16), (77, 0.09, 0.14), (81, 0.18, 0.1)):                     # the end card
    place(music, bell(m, 2.9), CARD + d, pan=0.2 * np.sin(m), gain=g)
n = int(0.5 * RATE)
tt = np.arange(n) / RATE
place(music, np.sin(2 * np.pi * (44 * tt + 3 * (1 - np.exp(-tt / 0.06)))) * np.exp(-tt / 0.22), CARD, gain=0.5)

# ---- room, balance, limiter
ir_n = int(1.3 * RATE)
ir = noise(ir_n) * np.exp(-np.arange(ir_n) / (0.32 * RATE))
ir = filt(ir, "low", 5200) / np.sqrt(np.sum(ir ** 2))
mix = music + fx * 2.2
wet = np.stack([fftconvolve(mix[:, c], np.roll(ir, c * 331), mode="full")[:N] for c in (0, 1)], axis=1)
mix = mix + wet * 0.2
mix[: int(0.02 * RATE)] *= np.linspace(0, 1, int(0.02 * RATE))[:, None]
tail = int(0.9 * RATE)
mix[-tail:] *= (np.linspace(1, 0, tail) ** 1.6)[:, None]
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.5) / np.tanh(1.5) * 0.89
with wave.open(str(HERE / "audio/score.wav"), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(RATE)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("score", SECONDS, "s  peak", round(float(np.max(np.abs(mix))), 3))
