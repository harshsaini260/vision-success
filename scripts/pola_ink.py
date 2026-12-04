"""Pola, pen art engraving: turns the fountain-pen master illustration into
crisp alpha-keyed assets for the whole site:
  - public/images/pola/pola-ink.webp       (deep fountain-pen black on transparent — paper/notes/tickets)
  - public/images/pola/pola-ink-gold.webp  (luminous Imperial Gold banknote linework on transparent — cards/UI)
  - public/images/pola/pola-3d-right-320.webp / 640 & left variants updated cleanly for drop-in pen-art compatibility
"""
from pathlib import Path
import shutil
import numpy as np
import cv2
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images" / "pola"
SRC_MASTER = OUT / "pola-pen-master.jpg"
ARTIFACT_SRC = Path(r"C:\Users\Harsh Saini\.gemini\antigravity\brain\ccb692e9-e242-43c6-ad72-ed17453e890a\pola_pen_master_1796363882935.jpg")

if ARTIFACT_SRC.exists():
    shutil.copy2(ARTIFACT_SRC, SRC_MASTER)

im = Image.open(SRC_MASTER).convert("RGB")
arr = np.array(im)
gray = cv2.cvtColor(arr, cv2.COLOR_RGB2GRAY)
H, W = gray.shape

# Flood-fill from corners to find clean exterior white backdrop (not interior white fur)
exterior = np.zeros((H + 2, W + 2), np.uint8)
mask_white = (gray > 240).astype(np.uint8)
for sx, sy in [(0, 0), (W - 1, 0), (0, H - 1), (W - 1, H - 1)]:
    if gray[sy, sx] > 235:
        cv2.floodFill(mask_white.copy(), exterior, (sx, sy), 128, flags=4 | (255 << 8))

bg_mask = exterior[1:-1, 1:-1] > 0
# Soften border slightly for anti-aliased cutout
fg_alpha = cv2.GaussianBlur((~bg_mask).astype(np.float32), (0, 0), 0.9)

# Pen ink intensity: 0 on pure white, 1 on deep ink strokes
ink_strength = np.clip((235.0 - gray.astype(np.float32)) / 215.0, 0.0, 1.0)
ink_strength = np.power(ink_strength, 0.88)

# Tighten bounding box to subject
ys, xs = np.where(~bg_mask)
pad = 16
crop = (slice(max(0, ys.min() - pad), min(H, ys.max() + pad)),
        slice(max(0, xs.min() - pad), min(W, xs.max() + pad)))

fg_crop = fg_alpha[crop]
ink_crop = ink_strength[crop]
gray_crop = gray[crop]

# 1) Paper ink version (dark charcoal/obsidian fountain ink on crisp semi-opaque white fur core)
ch, cw = ink_crop.shape
paper_rgba = np.zeros((ch, cw, 4), np.uint8)
# Subtle ivory-white fur core so overlapping prints look neat, strong black pen lines
paper_rgba[..., 0] = np.clip((1 - ink_crop) * 252 + ink_crop * 14, 0, 255).astype(np.uint8)
paper_rgba[..., 1] = np.clip((1 - ink_crop) * 249 + ink_crop * 18, 0, 255).astype(np.uint8)
paper_rgba[..., 2] = np.clip((1 - ink_crop) * 242 + ink_crop * 28, 0, 255).astype(np.uint8)
# Transparent exterior, opaque strokes + crisp fur silhouette
paper_rgba[..., 3] = np.clip(fg_crop * np.clip(ink_crop * 1.15 + 0.85 * (gray_crop < 248), 0, 1) * 255, 0, 255).astype(np.uint8)

# Pure transparent paper-stamp linework (ink only, transparent fur — best for VisionPass print ticket watermark)
stamp_rgba = np.zeros((ch, cw, 4), np.uint8)
stamp_rgba[..., :3] = (18, 22, 30)
stamp_rgba[..., 3] = np.clip(fg_crop * np.power(ink_crop, 0.82) * 255, 0, 255).astype(np.uint8)

# 2) Gilded Engraving Pola (pola-ink-gold.webp) for dark sapphire cards & Wallet passes:
#    Translucent gold-toned banknote paper silhouette so dark pen strokes (eyes, nose,
#    knit cardigan stitching, scarf lines) stay naturally DARK bronze-espresso while fur &
#    scarf highlights shimmer in warm Champagne Gold (#FFF1BE) with crisp gold edge!
gold_rgba = np.zeros((ch, cw, 4), np.uint8)
lum = np.clip(gray_crop.astype(np.float32) / 255.0, 0.0, 1.0)
lum_c = np.clip((lum - 0.12) / 0.88, 0.0, 1.0)

# Interpolate cleanly from rich espresso-bronze ink (#231A0B) -> warm champagne highlight (#FFEFA8)
gold_rgba[..., 0] = np.clip(35 + 220 * lum_c, 0, 255).astype(np.uint8)
gold_rgba[..., 1] = np.clip(26 + 206 * lum_c, 0, 255).astype(np.uint8)
gold_rgba[..., 2] = np.clip(14 + 138 * np.power(lum_c, 1.15), 0, 255).astype(np.uint8)
# Crisp silhouette cutout, slightly etched transparency in deepest solid sweater fills
alpha_base = np.clip(fg_crop * (0.94 - 0.08 * (1.0 - lum_c)), 0.0, 1.0)
gold_rgba[..., 3] = (alpha_base * 255).astype(np.uint8)


def save_webp(rgba_arr, path, target_h):
    pil = Image.fromarray(rgba_arr)
    w = max(1, round(pil.width * target_h / pil.height))
    pil.resize((w, target_h), Image.LANCZOS).save(path, quality=90, method=6)
    print(f"wrote {path.name}: {w}x{target_h} ({path.stat().st_size // 1024} KB)")


save_webp(stamp_rgba, OUT / "pola-ink.webp", 900)
save_webp(gold_rgba, OUT / "pola-ink-gold.webp", 640)
# Replace legacy 3d PNG/WebPs references seamlessly with crisp gold-pen-art / paper pen-art variants
save_webp(gold_rgba, OUT / "pola-3d-right-640.webp", 640)
save_webp(gold_rgba, OUT / "pola-3d-right-320.webp", 320)
flipped_gold = np.fliplr(gold_rgba)
save_webp(flipped_gold, OUT / "pola-3d-left-640.webp", 640)
save_webp(flipped_gold, OUT / "pola-3d-left-320.webp", 320)
