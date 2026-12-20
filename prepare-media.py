from pathlib import Path
import cv2, shutil
dest=Path("for-her-keepsake/dist/media")
names=["WhatsApp Video 2026-12-20 at 5.52.45 PM.mp4","WhatsApp Video 2026-12-20 at 5.52.45 PM (1).mp4","WhatsApp Video 2026-12-20 at 5.52.45 PM (2).mp4","WhatsApp Video 2026-12-20 at 5.52.46 PM.mp4"]
for i,name in enumerate(names,1):
    src=Path.home()/"Desktop"/name
    shutil.copy2(src,dest/f"memory-{i}.mp4")
    cap=cv2.VideoCapture(str(src))
    cap.set(cv2.CAP_PROP_POS_MSEC, 8000 if i!=3 else 7000)
    ok,frame=cap.read()
    if ok: cv2.imwrite(str(dest/f"memory-{i}.jpg"),frame,[cv2.IMWRITE_JPEG_QUALITY,92])
    cap.release()
