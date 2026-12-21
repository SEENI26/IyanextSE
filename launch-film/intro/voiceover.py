"""English voiceover for the vertical Reels intro (40 s), voice: Aman, English (India), macOS.

A shortened read of the owner's script, one line per scene, each starting just after its scene begins.
"IYANEXT" is spelled "Iyanext" for the voice; change SPOKEN_NAME if it should be said differently.
The music is ducked under the voice, then score + voice go to stage.finish as one bed.

Run:  ~/.local/share/skill-envs/media/bin/python voiceover.py OUTPUT.mp4
"""
import subprocess as sp
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(Path.home() / ".claude/skills/cinetic-studio/scripts"))
import stage as st  # noqa: E402

RATE, SECONDS = 48000, 40.0
VOICE = "Aman (English (India))"
SPOKEN_NAME = "Iyanext"

# (start seconds, latest end seconds, words)
LINES = [
    (0.15, 2.9, "Is your business ready for digital growth?"),
    (3.15, 5.9, f"Welcome to {SPOKEN_NAME}, your business, our technology."),
    (6.2, 9.9, "Smart offline billing for small stores, supermarkets and medical shops."),
    (10.2, 13.9, "Online billing for wholesale centres and warehouses, from anywhere."),
    (14.2, 17.9, "Websites, web applications and e-commerce platforms."),
    (18.2, 21.9, "Google Business Profile setup and management."),
    (22.2, 25.9, "WhatsApp AI agents that answer customer enquiries."),
    (26.2, 29.9, "Customised CRM for customers, sales and follow-ups."),
    (30.2, 33.9, "From billing software to complete business applications."),
    (34.2, 36.3, f"{SPOKEN_NAME}, your business, our technology."),
    (36.45, 39.6, f"Visit {SPOKEN_NAME} dot com, and let's build your digital future together."),
]


def synth(text, rate, tmp):
    aiff = Path(tmp) / "line.aiff"
    sp.run(["say", "-v", VOICE, "-r", str(rate), "-o", str(aiff), text], check=True)
    raw = sp.run(["ffmpeg", "-v", "error", "-i", str(aiff), "-ac", "1", "-ar", str(RATE),
                  "-af", "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse",
                  "-f", "f32le", "-"], check=True, capture_output=True).stdout
    return np.frombuffer(raw, "<f4").astype("f8")


def main(out):
    n = int(RATE * SECONDS)
    voice = np.zeros(n)
    log = []
    with tempfile.TemporaryDirectory() as tmp:
        for start, end, text in LINES:
            rate = 172
            y = synth(text, rate, tmp)
            while len(y) / RATE > end - start and rate < 230:
                rate += 8
                y = synth(text, rate, tmp)
            i = int(start * RATE)
            voice[i : i + len(y)] += y[: n - i]
            log.append((start, round(start + len(y) / RATE, 2), rate, text))
    # clean up the voice: rumble cut, gentle presence, consistent level
    voice = sosfilt(butter(2, 90, "high", fs=RATE, output="sos"), voice)
    voice /= max(1e-9, np.abs(voice).max())
    voice = np.tanh(voice * 1.6) / np.tanh(1.6)

    with wave.open(str(HERE / "audio/score2.wav")) as w:
        music = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2).astype("f8") / 32768
    # duck the music while the voice speaks (smoothed envelope, about -9 dB)
    env = np.abs(voice)
    k = int(0.12 * RATE)
    env = np.convolve(env, np.ones(k) / k, mode="same")
    talking = np.clip(env / (0.25 * env.max()), 0, 1)
    talking = np.convolve(talking, np.ones(int(0.25 * RATE)) / int(0.25 * RATE), mode="same")
    gain = 10 ** (-9 * np.clip(talking, 0, 1) / 20)
    music = music * gain[:, None]
    m_rms = np.sqrt(np.mean(music ** 2))
    v_rms = np.sqrt(np.mean(voice[voice != 0] ** 2))
    voice *= (m_rms * 10 ** (8 / 20)) / v_rms  # voice sits about 8 dB above the ducked music
    bed = music + voice[:, None]
    bed /= np.abs(bed).max() / 0.95
    st.finish(str(HERE / "work-vertical/picture.mp4"), str(out), SECONDS, 60, bed=bed.astype("f4"), fade=0.05)
    for row in log:
        print(f"{row[0]:5.2f}–{row[1]:5.2f}s  rate {row[2]}  {row[3]}")
    print(out)


if __name__ == "__main__":
    main(Path(sys.argv[1] if len(sys.argv) > 1 else HERE / "IYANEXT-intro-reels-voiceover.mp4"))
