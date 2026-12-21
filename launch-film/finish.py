"""Mux the original score onto the rendered picture at web loudness (about -14.5 LUFS, below -1 dBTP).

Run after film.py and score.py:
    ~/.local/share/skill-envs/media/bin/python finish.py OUTPUT.mp4
"""
import sys
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(Path.home() / ".claude/skills/cinetic-studio/scripts"))
import stage as st  # noqa: E402

out = Path(sys.argv[1] if len(sys.argv) > 1 else HERE / "IYANEXT-launch.mp4")
with wave.open(str(HERE / "audio/score.wav")) as w:
    pcm = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2).astype("f4") / 32768
st.finish(str(HERE / "work/picture.mp4"), str(out), 26.0, 60, bed=pcm, fade=0.05, log=str(out.with_suffix(".cues.json")))
print(out)
