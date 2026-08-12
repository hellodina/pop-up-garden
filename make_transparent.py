#!/usr/bin/env python3
"""Post-process generated icons to add real alpha transparency."""

import os
from PIL import Image

INPUT_DIR = "generated_icons"
OUTPUT_DIR = "generated_icons_transparent"
os.makedirs(OUTPUT_DIR, exist_ok=True)

TOLERANCE = 30  # how close to background color counts as "background"
FEATHER = 20    # soft edge width for smoother cutout

def get_background_color(img):
    corners = [img.getpixel((0, 0)), img.getpixel((img.width - 1, 0)),
               img.getpixel((0, img.height - 1)), img.getpixel((img.width - 1, img.height - 1))]
    r = sum(c[0] for c in corners) // 4
    g = sum(c[1] for c in corners) // 4
    b = sum(c[2] for c in corners) // 4
    return (r, g, b)

def make_transparent(path, out_path):
    img = Image.open(path).convert("RGBA")
    bg = get_background_color(img)
    pixels = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, a = pixels[x, y]
            dist = ((r - bg[0]) ** 2 + (g - bg[1]) ** 2 + (b - bg[2]) ** 2) ** 0.5
            if dist < TOLERANCE:
                pixels[x, y] = (r, g, b, 0)
            elif dist < TOLERANCE + FEATHER:
                alpha = int(255 * (dist - TOLERANCE) / FEATHER)
                pixels[x, y] = (r, g, b, alpha)
    img.save(out_path)

def main():
    for filename in os.listdir(INPUT_DIR):
        if filename.endswith(".png"):
            in_path = os.path.join(INPUT_DIR, filename)
            out_path = os.path.join(OUTPUT_DIR, filename)
            print(f"Processing {filename}...")
            make_transparent(in_path, out_path)
    print(f"Done. Transparent icons saved to {OUTPUT_DIR}/")

if __name__ == "__main__":
    main()
