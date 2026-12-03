"""Pola, engraved: the 3D mascot turned into banknote-style pen work for the Vision Pass.
    python scripts/pola_ink.py  ->  public/images/pola/pola-ink-gold.png (cards), pola-ink.png (print, black ink)

Contour lines (XDoG) plus parallel hatching whose strokes thicken in the shadows and bend with the form, and a second,
crossing layer in the darkest places, the way a portrait on a currency note is cut."""
from pathlib import Path
import numpy as np
import cv2
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public/images/pola/pola-3d-left-640.webp"
OUT = ROOT / "public/images/pola"

im = Image.open(SRC).convert("RGBA")
im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
a = np.array(im).astype(np.float32) / 255
alpha = a[..., 3]
L = cv2.cvtColor((a[..., :3] * 255).astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32) / 255
L = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8)).apply((L * 255).astype(np.uint8)).astype(np.float32) / 255
H, W = L.shape
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

# contours: extended difference of Gaussians, thresholded soft
g1 = cv2.GaussianBlur(L, (0, 0), 1.6)
g2 = cv2.GaussianBlur(L, (0, 0), 1.6 * 1.6)
D = g1 - 0.985 * g2
edges = np.clip(1 - (1 + np.tanh(60 * (D + 0.004))), 0, 1)
edges = np.maximum(edges, (cv2.Canny((g1 * 255).astype(np.uint8), 40, 110) > 0).astype(np.float32) * 0.9)
edges *= (cv2.erode(alpha, np.ones((5, 5)), iterations=1) > 0.5)

# hatching: lines at 32 degrees, 7 px apart, displaced by the smoothed tone so they curve over the form.
# On paper the ink is the shadow; on the dark card it is the light (gold where Pola is white), so each gets its own tone.
form = cv2.GaussianBlur(L, (0, 0), 18)
th, th2 = np.radians(32), np.radians(-38)
wave = 0.5 + 0.5 * np.cos(2 * np.pi * ((xx * np.cos(th) + yy * np.sin(th)) / 7.0 + 2.2 * form))       # 1 on the line, 0 between
wave2 = 0.5 + 0.5 * np.cos(2 * np.pi * ((xx * np.cos(th2) + yy * np.sin(th2)) / 6.0 + 1.6 * form))


def engrave(tone):
    hatch = np.clip((wave - (1 - 0.95 * tone)) * 6, 0, 1)                                  # more tone -> wider strokes
    hatch2 = np.clip((wave2 - (1 - 0.9 * np.clip((tone - 0.55) / 0.45, 0, 1))) * 6, 0, 1)  # only the deepest tone crosses
    ink = np.clip(np.maximum.reduce([edges, hatch * 0.95, hatch2 * 0.9]), 0, 1) * (alpha > 0.5)
    return cv2.GaussianBlur(ink, (0, 0), 0.6)


paper = engrave(1 - cv2.GaussianBlur(L, (0, 0), 3))
gold = engrave(np.clip(cv2.GaussianBlur(L, (0, 0), 3) * 1.08 - 0.04, 0, 1))

# the ink, cropped to Pola, at 1200 px tall
ys, xs = np.where(alpha > 0.5)
pad = 24
crop = (slice(max(0, ys.min() - pad), ys.max() + pad), slice(max(0, xs.min() - pad), xs.max() + pad))
for name, rgb, ink in (("pola-ink-gold.png", (226, 196, 120), gold), ("pola-ink.png", (22, 24, 30), paper)):
    ink = ink[crop]
    ink = cv2.resize(ink, (int(ink.shape[1] * 1200 / ink.shape[0]), 1200), interpolation=cv2.INTER_AREA)
    out = np.zeros((*ink.shape, 4), np.uint8)
    out[..., :3] = rgb
    out[..., 3] = (np.clip(ink, 0, 1) * 255).astype(np.uint8)
    pic = Image.fromarray(out)
    h = 640 if "gold" in name else 900                   # the card shows it ~300 px tall; a printed ticket ~6 cm
    pic = pic.resize((int(pic.width * h / pic.height), h), Image.LANCZOS)
    dst = OUT / name.replace(".png", ".webp")
    pic.save(dst, quality=86, method=6)
    print(dst.name, pic.width, "x", pic.height, dst.stat().st_size // 1024, "KB")
