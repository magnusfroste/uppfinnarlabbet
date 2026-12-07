#!/usr/bin/env python3
"""Ikoner för Uppfinnarlabbet: en glödlampa på roströd botten."""
import os
from PIL import Image, ImageDraw

ACC = (166, 83, 47)
PAPER = (251, 243, 234)
GULD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACC)
    d = ImageDraw.Draw(im)
    k = 0.80 if maskable else 1.0
    r = int(S * 0.20 * k)
    cx, cy = int(S * 0.5), int(S * 0.42)
    # glödlampa
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER)
    # sockel
    bw, bh = int(r * 0.62), int(r * 0.52)
    d.rounded_rectangle([cx - bw, cy + int(r * 0.72), cx + bw, cy + int(r * 0.72) + bh],
                        radius=int(bw * 0.28), fill=GULD)
    # tre strålar
    lw = max(2, int(S * 0.045))
    for dx, dy in ((-1, -1), (0, -1.25), (1, -1)):
        x1, y1 = cx + int(dx * r * 1.28), cy + int(dy * r * 1.28)
        x2, y2 = cx + int(dx * r * 1.62), cy + int(dy * r * 1.62)
        d.line([x1, y1, x2, y2], fill=GULD, width=lw)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
