"""Mix audio/score.wav onto work/picture.mp4 at web loudness.  Run: python finish.py OUTPUT.mp4"""
import sys
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(Path.home() / ".claude/skills/cinetic-studio/scripts"))
import stage as st  # noqa: E402

out = Path(sys.argv[1] if len(sys.argv) > 1 else HERE / "IYANEXT-billing-ad.mp4")
with wave.open(str(HERE / "audio/score.wav")) as w:
    pcm = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2).astype("f4") / 32768
st.finish(str(HERE / "work/picture.mp4"), str(out), 35.0, 60, bed=pcm, fade=0.05)
print(out)
