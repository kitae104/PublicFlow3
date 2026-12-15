"""public/assets/img/ 를 지켜보다가 캡처가 새로 저장되면 apply_captures.py 를 실행한다.
사용: python tools/watch_captures.py   (끄기: Ctrl+C)
"""
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "public" / "assets" / "img"


def snapshot():
    return sorted(p.name for p in IMG.glob("fig-*"))


print("캡처 폴더를 지켜보는 중입니다. 저장한 뒤 브라우저에서 새로고침하세요. (끄기: Ctrl+C)", flush=True)
seen = None
try:
    while True:
        now = snapshot()
        if now != seen:
            subprocess.run([sys.executable, str(ROOT / "tools" / "apply_captures.py")])
            sys.stdout.flush()
            seen = now
        time.sleep(2)
except KeyboardInterrupt:
    pass
