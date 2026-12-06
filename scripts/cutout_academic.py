"""Peanut-silhouette bust cutout. Classical OpenCV only."""
from pathlib import Path
import cv2
import numpy as np

src = Path(r"C:\Users\Win10\.cursor\projects\d-Jaswan-Portfolio\assets\jaswan1-524d850a-8924-41f1-ae07-1bf5c84a16c6.jpg")
out = Path(r"d:\Jaswan\Portfolio\public\assets\education\jaswan-academic-cutout.png")

img = cv2.imread(str(src))
crop = img[86:768, 242:712].copy()
ch, cw = crop.shape[:2]
cx = 286

mask = np.zeros((ch, cw), np.uint8)
cv2.circle(mask, (cx, 88), 132, 255, -1)
cv2.circle(mask, (cx, 175), 124, 255, -1)
cv2.circle(mask, (cx, 250), 112, 255, -1)
cv2.circle(mask, (cx, 325), 80, 255, -1)
cv2.ellipse(mask, (cx, 430), (168, 88), 0, 0, 360, 255, -1)
cv2.ellipse(mask, (cx, 560), (214, 168), 0, 0, 360, 255, -1)
cv2.ellipse(mask, (cx + 4, 660), (220, 130), 0, 0, 360, 255, -1)

hsv = cv2.cvtColor(crop, cv2.COLOR_BGR2HSV)
scenery = cv2.inRange(hsv, (28, 30, 25), (95, 255, 255)) | cv2.inRange(hsv, (0, 0, 40), (180, 45, 210))
keep = np.zeros((ch, cw), np.uint8)
cv2.circle(keep, (cx, 175), 128, 255, -1)
cv2.circle(keep, (cx, 250), 108, 255, -1)
cv2.ellipse(keep, (cx, 560), (200, 175), 0, 0, 360, 255, -1)
mask[np.logical_and(scenery > 0, keep == 0)] = 0

fade = np.linspace(1.0, 0.0, 160) ** 1.3
mask[-160:, :] = (mask[-160:, :].astype(np.float32) * fade[:, None]).astype(np.uint8)
mask = cv2.GaussianBlur(mask, (9, 9), 0)
mask[mask < 48] = 0

b, g, r = cv2.split(crop)
rgba = cv2.merge((b, g, r, mask))
rgba[mask == 0] = 0
ys, xs = np.where(mask > 10)
rgba = rgba[max(ys.min() - 2, 0) : min(ys.max() + 2, ch), max(xs.min() - 2, 0) : min(xs.max() + 2, cw)]
th, tw = rgba.shape[:2]
if th > 800:
    s = 800 / th
    rgba = cv2.resize(rgba, (int(tw * s), 800), interpolation=cv2.INTER_AREA)

cv2.imwrite(str(out), rgba)
a = rgba[:, :, 3:4].astype(np.float32) / 255.0
bg = np.full_like(rgba[:, :, :3], (14, 14, 18))
comp = (rgba[:, :, :3] * a + bg * (1 - a)).astype(np.uint8)
cv2.imwrite(str(out.with_name("jaswan-academic-preview.jpg")), comp, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
print(f"saved {rgba.shape} zeros={(rgba[:,:,3]==0).mean():.2%}")
