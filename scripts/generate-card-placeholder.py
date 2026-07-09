"""
generate-card-placeholder.py — Génère des cartes Jadis placeholder stylisées
quand aucune illustration source n'est disponible.

Usage:
    .venv-cards\Scripts\python.exe scripts\generate-card-placeholder.py \
        --name "Bilal" --theme desert --output assets/cards/bilal.png
"""

import argparse
import math
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance

CARD_W = 768
CARD_H = 1344

THEMES = {
    "desert": {
        "bg_top": (212, 175, 133),
        "bg_bottom": (139, 90, 43),
        "accent": (201, 154, 62),
        "pattern": (160, 110, 60),
    },
    "oasis": {
        "bg_top": (130, 188, 163),
        "bg_bottom": (44, 94, 79),
        "accent": (183, 240, 219),
        "pattern": (80, 150, 120),
    },
    "garden": {
        "bg_top": (122, 150, 95),
        "bg_bottom": (40, 70, 35),
        "accent": (183, 240, 219),
        "pattern": (80, 120, 70),
    },
    "palace": {
        "bg_top": (230, 210, 170),
        "bg_bottom": (60, 90, 80),
        "accent": (201, 154, 62),
        "pattern": (120, 100, 70),
    },
    "night": {
        "bg_top": (40, 50, 80),
        "bg_bottom": (10, 15, 30),
        "accent": (201, 154, 62),
        "pattern": (60, 70, 110),
    },
}

DARK_GREEN = (1, 45, 29)
GOLD = (201, 154, 62)
CREAM = (255, 248, 240)
PARCHMENT = (245, 235, 220)


def interpolate(c1, c2, t):
    return tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))


def draw_gradient(draw, width, height, top, bottom):
    for y in range(height):
        t = y / height
        color = interpolate(top, bottom, t)
        draw.line([(0, y), (width, y)], fill=color)


def draw_arabesque_pattern(draw, width, height, color, count=6):
    for i in range(count):
        y = int(height * (0.15 + i * 0.12))
        r = 20 + (i % 3) * 12
        for x in range(40, width - 40, 90):
            draw.ellipse([x - r, y - r, x + r, y + r], outline=color, width=2)
            draw.arc([x - r, y, x + r, y + r], start=0, end=180, fill=color, width=1)


def draw_silhouette(draw, width, height, theme):
    cx = width // 2
    base_y = int(height * 0.62)

    if theme == "desert":
        # Dune + silhouette debout
        draw.pieslice([cx - 180, base_y - 40, cx + 180, base_y + 120], start=0, end=180, fill=(120, 80, 40))
        draw.ellipse([cx - 35, base_y - 220, cx + 35, base_y - 150], fill=(80, 50, 25))
        draw.rectangle([cx - 30, base_y - 150, cx + 30, base_y + 20], fill=(80, 50, 25))
    elif theme == "oasis":
        # Palmier stylisé
        trunk_w = 24
        draw.rectangle([cx - trunk_w // 2, base_y - 180, cx + trunk_w // 2, base_y + 20], fill=(80, 60, 30))
        for angle in [30, 90, 150, 210, 270, 330]:
            rad = math.radians(angle)
            x1 = cx + int(math.cos(rad) * 30)
            y1 = base_y - 180 + int(math.sin(rad) * 20)
            x2 = cx + int(math.cos(rad) * 130)
            y2 = base_y - 180 + int(math.sin(rad) * 90)
            draw.line([(x1, y1), (x2, y2)], fill=(60, 120, 80), width=18)
            draw.ellipse([x2 - 25, y2 - 12, x2 + 25, y2 + 12], fill=(60, 120, 80))
    elif theme == "garden":
        # Arbre fleuri stylisé
        draw.rectangle([cx - 20, base_y - 80, cx + 20, base_y + 20], fill=(90, 70, 40))
        draw.ellipse([cx - 110, base_y - 260, cx + 110, base_y - 80], fill=(70, 110, 60))
        for _ in range(12):
            import random
            random.seed(_)
            fx = cx + random.randint(-90, 90)
            fy = base_y - 170 + random.randint(-60, 60)
            draw.ellipse([fx - 10, fy - 10, fx + 10, fy + 10], fill=(210, 140, 160))
    elif theme == "palace":
        # Arches de palais
        arch_w = 70
        for i in range(-2, 3):
            ax = cx + i * 90
            draw.rectangle([ax - arch_w // 2, base_y - 140, ax + arch_w // 2, base_y + 20], fill=(80, 60, 40))
            draw.pieslice([ax - arch_w // 2, base_y - 200, ax + arch_w // 2, base_y - 120], start=0, end=180, fill=(60, 90, 80))
        draw.ellipse([cx - 40, base_y - 260, cx + 40, base_y - 180], fill=(200, 170, 120))
    else:  # night
        # Dunes + croissant
        draw.pieslice([cx - 200, base_y - 20, cx + 200, base_y + 120], start=0, end=180, fill=(30, 40, 70))
        draw.pieslice([cx + 80, base_y - 260, cx + 160, base_y - 160], start=0, end=180, fill=(230, 220, 180))
        draw.pieslice([cx + 95, base_y - 255, cx + 165, base_y - 165], start=0, end=180, fill=(10, 15, 30))


def draw_ornament(draw, cx, cy, size, color, corner="tl"):
    s = size
    if corner == "tl":
        draw.arc([cx - s, cy - s, cx + s, cy + s], start=0, end=90, fill=color, width=3)
    elif corner == "tr":
        draw.arc([cx - s, cy - s, cx + s, cy + s], start=90, end=180, fill=color, width=3)
    elif corner == "bl":
        draw.arc([cx - s, cy - s, cx + s, cy + s], start=270, end=360, fill=color, width=3)
    elif corner == "br":
        draw.arc([cx - s, cy - s, cx + s, cy + s], start=180, end=270, fill=color, width=3)
    r = 4
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)


def add_paper_texture(img, intensity=10):
    import numpy as np
    arr = np.array(img).astype(np.float32)
    noise = np.random.normal(0, intensity, arr.shape[:2])
    noise = np.stack([noise] * 3, axis=-1)
    arr[:, :, :3] = np.clip(arr[:, :, :3] + noise, 0, 255)
    return Image.fromarray(arr.astype(np.uint8))


def generate_placeholder(name, theme, output_path):
    palette = THEMES.get(theme, THEMES["palace"])
    card = Image.new("RGB", (CARD_W, CARD_H), CREAM)
    draw = ImageDraw.Draw(card)

    margin = 56
    parchment_h = 170
    illustration_h = CARD_H - 2 * margin - parchment_h

    # Fond texturé
    for y in range(0, CARD_H, 4):
        draw.line([(0, y), (CARD_W, y)], fill=(250, 244, 236), width=2)

    # Ombre externe
    shadow = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.rounded_rectangle(
        [margin - 8, margin - 8, CARD_W - margin + 8, CARD_H - margin + 8],
        radius=24,
        fill=(0, 0, 0, 40),
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(radius=14))
    card.paste(shadow, (0, 0), shadow)

    # Cadre extérieur
    draw.rounded_rectangle(
        [margin, margin, CARD_W - margin, CARD_H - margin],
        radius=20,
        fill=DARK_GREEN,
        outline=GOLD,
        width=4,
    )

    # Zone illustration
    inner_margin = margin + 14
    illus_x = inner_margin + 10
    illus_y = inner_margin + 10
    illus_w = CARD_W - 2 * (inner_margin + 10)
    illus_h = illustration_h - 20

    illus = Image.new("RGB", (illus_w, illus_h), palette["bg_top"])
    illus_draw = ImageDraw.Draw(illus)
    draw_gradient(illus_draw, illus_w, illus_h, palette["bg_top"], palette["bg_bottom"])
    draw_arabesque_pattern(illus_draw, illus_w, illus_h, palette["pattern"])
    draw_silhouette(illus_draw, illus_w, illus_h, theme)

    card.paste(illus, (illus_x, illus_y))

    # Vignette illustration
    draw.rounded_rectangle(
        [illus_x - 4, illus_y - 4, illus_x + illus_w + 4, illus_y + illus_h + 4],
        radius=12,
        outline=GOLD,
        width=2,
    )

    # Ligne séparatrice
    line_y = illus_y + illus_h + 10
    draw.line([(inner_margin + 20, line_y), (CARD_W - inner_margin - 20, line_y)], fill=GOLD, width=2)

    # Parchemin
    scroll_h = parchment_h - 40
    scroll_y = line_y + 14 + (parchment_h - 40 - scroll_h) // 2

    scroll_shadow = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    scroll_draw = ImageDraw.Draw(scroll_shadow)
    scroll_draw.rounded_rectangle(
        [inner_margin + 20, scroll_y, CARD_W - inner_margin - 20, scroll_y + scroll_h],
        radius=12,
        fill=(0, 0, 0, 30),
    )
    scroll_shadow = scroll_shadow.filter(ImageFilter.GaussianBlur(radius=8))
    card.paste(scroll_shadow, (0, 0), scroll_shadow)

    draw.rounded_rectangle(
        [inner_margin + 20, scroll_y, CARD_W - inner_margin - 20, scroll_y + scroll_h],
        radius=12,
        fill=PARCHMENT,
        outline=GOLD,
        width=2,
    )

    curl_w = 24
    draw.pieslice(
        [inner_margin + 20 - curl_w, scroll_y, inner_margin + 20 + curl_w, scroll_y + scroll_h],
        start=90,
        end=270,
        fill=PARCHMENT,
        outline=GOLD,
        width=2,
    )
    draw.pieslice(
        [CARD_W - inner_margin - 20 - curl_w, scroll_y, CARD_W - inner_margin - 20 + curl_w, scroll_y + scroll_h],
        start=270,
        end=90,
        fill=PARCHMENT,
        outline=GOLD,
        width=2,
    )

    # Texte
    try:
        font_paths = [
            "C:/Windows/Fonts/Cinzel-Regular.ttf",
            "C:/Windows/Fonts/Trajan Pro.ttf",
            "C:/Windows/Fonts/Georgia.ttf",
            "C:/Windows/Fonts/times.ttf",
        ]
        font = None
        for fp in font_paths:
            if os.path.exists(fp):
                font = ImageFont.truetype(fp, 52)
                break
        if font is None:
            font = ImageFont.load_default()
    except Exception:
        font = ImageFont.load_default()

    bbox = draw.textbbox((0, 0), name.upper(), font=font)
    text_w = bbox[2] - bbox[0]
    text_x = (CARD_W - text_w) // 2
    text_y = scroll_y + (scroll_h - (bbox[3] - bbox[1])) // 2 - 6
    draw.text((text_x + 2, text_y + 2), name.upper(), font=font, fill=(0, 0, 0, 80))
    draw.text((text_x, text_y), name.upper(), font=font, fill=DARK_GREEN)

    # Ornements
    orn_size = 40
    orn_margin = margin + 26
    draw_ornament(draw, orn_margin, orn_margin, orn_size, GOLD, "tl")
    draw_ornament(draw, CARD_W - orn_margin, orn_margin, orn_size, GOLD, "tr")
    draw_ornament(draw, orn_margin, CARD_H - orn_margin, orn_size, GOLD, "bl")
    draw_ornament(draw, CARD_W - orn_margin, CARD_H - orn_margin, orn_size, GOLD, "br")

    # Texture
    card = add_paper_texture(card, intensity=8)
    enhancer = ImageEnhance.Contrast(card)
    card = enhancer.enhance(1.05)

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    card.save(output_path, "PNG", quality=95)
    print(f"Placeholder généré : {output_path}")


def main():
    parser = argparse.ArgumentParser(description="Génère un placeholder de carte Jadis.")
    parser.add_argument("--name", required=True, help="Nom affiché")
    parser.add_argument("--theme", default="palace", choices=list(THEMES.keys()), help="Thème visuel")
    parser.add_argument("--output", required=True, help="Chemin de sortie PNG")
    args = parser.parse_args()
    generate_placeholder(args.name, args.theme, args.output)


if __name__ == "__main__":
    main()
