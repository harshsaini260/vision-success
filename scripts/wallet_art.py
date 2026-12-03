"""The Vision Pass's pictures for Apple Wallet and Google Wallet (public/wallet/).

    python scripts/wallet_art.py

Apple: icon (29 pt), logo (fits 160x50 pt) and the store-card strip (375x123 pt),
each at @1x/@2x/@3x. Google: a square logo it crops to a circle, and a hero banner.
The strip keeps its left two-thirds dark and plain: Wallet prints the points (or
"Free demo class") there. Pola waves from the right.
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "wallet"
OUT.mkdir(parents=True, exist_ok=True)
CREST = Image.open(ROOT / "public/images/shield.png").convert("RGBA")
POLA = Image.open(ROOT / "public/images/pola/pola-ink-gold.webp").convert("RGBA")   # engraved, like the card

INK = (8, 20, 40)
NAVY = (20, 41, 70)
GOLD = (210, 180, 99)


def fit(img, w, h):
    s = min(w / img.width, h / img.height)
    return img.resize((max(1, round(img.width * s)), max(1, round(img.height * s))), Image.LANCZOS)


def crest_on(size, pad, bg=None):
    c = Image.new("RGBA", (size, size), bg or (0, 0, 0, 0))
    k = fit(CREST, size - 2 * pad, size - 2 * pad)
    c.alpha_composite(k, ((size - k.width) // 2, (size - k.height) // 2))
    return c


def strip(w, h):
    s = Image.new("RGBA", (w, h), INK + (255,))
    px = s.load()
    # ink on the left, the shield's own blue rising on the right
    for x in range(w):
        t = (x / w) ** 1.6
        col = tuple(round(INK[i] + (NAVY[i] - INK[i]) * t) for i in range(3))
        for y in range(h):
            px[x, y] = col + (255,)
    # guilloche: fine gold arcs around a point off the right edge, like a banknote (drawn on a layer, so the alpha blends)
    lines = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lines)
    cx, cy = w * 1.02, h * 0.55
    for i, r in enumerate(range(int(h * 0.3), int(w * 0.85), max(3, h // 22))):
        ld.arc([cx - r, cy - r, cx + r, cy + r], 150, 230, fill=GOLD + (34 if i % 4 == 0 else 14,), width=max(1, h // 220))
    s.alpha_composite(lines)
    d = ImageDraw.Draw(s)
    # a warm glow where Pola stands
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gr = h * 0.75
    gd.ellipse([w * 0.80 - gr, h * 0.5 - gr, w * 0.80 + gr, h * 0.5 + gr], fill=GOLD + (60,))
    s.alpha_composite(glow.filter(ImageFilter.GaussianBlur(h * 0.25)))
    # a hairline of gold along the bottom
    hair = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(hair).line([0, h - max(1, h // 80), w, h - max(1, h // 80)], fill=GOLD + (150,), width=max(1, h // 80))
    s.alpha_composite(hair)
    # Pola, a little bigger than the strip so he sits on its floor and waves in
    p = fit(POLA, w, round(h * 1.06))
    shadow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.ellipse([w - p.width * 0.95, h * 0.88, w - p.width * 0.1, h * 1.05], fill=(0, 0, 0, 110))
    s.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(h * 0.04)))
    s.alpha_composite(p, (w - p.width - round(w * 0.02), h - p.height + round(h * 0.13)))   # head clear of the top, feet off the floor's edge
    return s.convert("RGB")


for k in (1, 2, 3):
    sfx = "" if k == 1 else f"@{k}x"
    crest_on(29 * k, 1 * k).save(OUT / f"icon{sfx}.png", optimize=True)
    fit(CREST, 160 * k, 50 * k).save(OUT / f"logo{sfx}.png", optimize=True)
    strip(375 * k, 123 * k).save(OUT / f"strip{sfx}.png", optimize=True)

# Google: logo square (it crops a circle, so the crest sits well inside), hero 1032x336
crest_on(660, 110, INK + (255,)).convert("RGB").save(OUT / "logo-google.png", optimize=True)
strip(1032, 336).save(OUT / "hero-google.png", optimize=True)
# The pass page's own Open Graph card when a pass link is shared
strip(1200, 630).save(OUT / "og.png", optimize=True)

for f in sorted(OUT.iterdir()):
    print(f.name, Image.open(f).size, f.stat().st_size)
