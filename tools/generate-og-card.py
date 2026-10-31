#!/usr/bin/env python3
"""Generate the Umbratic Open Graph card. Requires Pillow."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "assets" / "og-image-v10.png"
LOGO = ROOT / "brand" / "umbratic-mark-1024.png"

WIDTH, HEIGHT = 1200, 630
PAPER = (249, 249, 247)
INK = (16, 16, 17)
MUTED = (63, 63, 67)
LINE = (222, 222, 217)
SOFT = (243, 243, 240)


def load_font(size, bold=False):
    candidates = [
        ("/System/Library/Fonts/Supplemental/HelveticaNeue.ttc", 1 if bold else 0),
        ("/System/Library/Fonts/Supplemental/Arial.ttf", 0),
        ("/Library/Fonts/Arial.ttf", 0),
        ("/System/Library/Fonts/SFNS.ttf", 0),
    ]
    for path, index in candidates:
        try:
            return ImageFont.truetype(path, size=size, index=index)
        except OSError:
            continue
    return ImageFont.load_default()


def rounded_rectangle(draw, box, radius, fill, outline=None):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline)


def main():
    image = Image.new("RGB", (WIDTH, HEIGHT), PAPER)
    draw = ImageDraw.Draw(image)
    logo = Image.open(LOGO).convert("RGBA")

    brand_mark = logo.resize((36, 45), Image.Resampling.LANCZOS)
    image.paste(brand_mark, (78, 64), brand_mark)

    brand_font = load_font(21, bold=True)
    headline_font = load_font(68, bold=True)
    body_font = load_font(27)
    footer_font = load_font(14, bold=True)

    draw.text((128, 73), "Umbratic", font=brand_font, fill=INK)

    headline = "Your workspace.\nYour AI.\nYour control."
    draw.multiline_text((70, 168), headline, font=headline_font, fill=INK, spacing=6)
    draw.text((77, 430), "An open-source AI harness. No telemetry.", font=body_font, fill=MUTED)

    mark_box = (806, 148, 1120, 482)
    rounded_rectangle(draw, mark_box, 42, SOFT, LINE)
    large_mark = logo.resize((187, 236), Image.Resampling.LANCZOS)
    image.paste(large_mark, (870, 197), large_mark)

    draw.text((78, 560), "UMBRATIC.AI", font=footer_font, fill=MUTED)

    image.save(OUTPUT, "PNG")
    print(OUTPUT)


if __name__ == "__main__":
    main()
