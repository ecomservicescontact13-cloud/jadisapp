"""
generate-card.py — Générateur de cartes Jadis style tarot ancien.

Usage:
    .venv-cards\Scripts\python.exe scripts\generate-card.py \
        --input assets/cards/yussuf_source.jpg \
        --name "Yussuf" \
        --output assets/cards/yussuf.png

L'image générée respecte le ratio carte tarot (~2:3.5), avec :
- cadre ornemental vert/or
- parchemin en bas portant le nom
- texture papier subtile
- coins décoratifs
"""

import argparse
import math
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps, ImageEnhance

# Dimensions de sortie
CARD_W = 768
CARD_H = 1344

# Palette
DARK_GREEN = (1, 45, 29)
GOLD = (201, 154, 62)
LIGHT_GOLD = (255, 223, 150)
CREAM = (255, 248, 240)
PARCHMENT = (245, 235, 220)
SHADOW = (20, 20, 20)


def rounded_rectangle(draw, xy, radius, fill, outline=None, width=1):
    """Dessine un rectangle aux coins arrondis."""
    x1, y1, x2, y2 = xy
    r = radius
    draw.rounded_rectangle(xy, radius=r, fill=fill, outline=outline, width=width)


def draw_ornament(draw, cx, cy, size, color, corner="tl"):
    """Dessine un ornement d'angle."""
    s = size
    if corner == "tl":
        draw.arc([cx - s, cy - s, cx + s, cy + s], start=0, end=90, fill=color, width=3)
        draw.arc([cx - s * 0.6, cy - s * 0.6, cx + s * 0.6, cy + s * 0.6], start=0, end=90, fill=color, width=2)
    elif corner == "tr":
        draw.arc([cx - s, cy - s, cx + s, cy + s], start=90, end=180, fill=color, width=3)
        draw.arc([cx - s * 0.6, cy - s * 0.6, cx + s * 0.6, cy + s * 0.6], start=90, end=180, fill=color, width=2)
    elif corner == "bl":
        draw.arc([cx - s, cy - s, cx + s, cy + s], start=270, end=360, fill=color, width=3)
        draw.arc([cx - s * 0.6, cy - s * 0.6, cx + s * 0.6, cy + s * 0.6], start=270, end=360, fill=color, width=2)
    elif corner == "br":
        draw.arc([cx - s, cy - s, cx + s, cy + s], start=180, end=270, fill=color, width=3)
        draw.arc([cx - s * 0.6, cy - s * 0.6, cx + s * 0.6, cy + s * 0.6], start=180, end=270, fill=color, width=2)

    # Petit point central
    r = 4
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)


def add_paper_texture(img, intensity=12):
    """Ajoute une texture de papier granuleuse subtile."""
    import numpy as np
    arr = np.array(img).astype(np.float32)
    noise = np.random.normal(0, intensity, arr.shape[:2])
    noise = np.stack([noise] * 3, axis=-1)
    arr[:, :, :3] = np.clip(arr[:, :, :3] + noise, 0, 255)
    return Image.fromarray(arr.astype(np.uint8))


def fit_image(img, target_w, target_h):
    """Recadre une image au ratio cible par crop centré."""
    src_w, src_h = img.size
    src_ratio = src_w / src_h
    target_ratio = target_w / target_h

    if src_ratio > target_ratio:
        # Trop large -> crop largeur
        new_w = int(src_h * target_ratio)
        left = (src_w - new_w) // 2
        img = img.crop((left, 0, left + new_w, src_h))
    else:
        # Trop haut -> crop hauteur
        new_h = int(src_w / target_ratio)
        top = (src_h - new_h) // 2
        img = img.crop((0, top, src_w, top + new_h))

    return img.resize((target_w, target_h), Image.Resampling.LANCZOS)


def generate_card(input_path, name, output_path, crop_bottom=0.18):
    # Charger l'image source
    source = Image.open(input_path).convert("RGB")

    # Recadrer le bas de l'image source pour retirer l'ancien bandeau/parchemin
    if crop_bottom > 0:
        src_w, src_h = source.size
        crop_h = int(src_h * (1 - crop_bottom))
        source = source.crop((0, 0, src_w, crop_h))

    # Zone d'illustration (intérieur du cadre)
    margin = 56
    frame_w = CARD_W - 2 * margin
    frame_h = CARD_H - 2 * margin
    parchment_h = 170
    illustration_h = frame_h - parchment_h

    illus_x = margin + 24
    illus_y = margin + 24
    illus_w = CARD_W - 2 * (margin + 24)
    illus_h = illustration_h - 20

    illustration = fit_image(source, illus_w, illus_h)

    # Canvas principal
    card = Image.new("RGB", (CARD_W, CARD_H), CREAM)
    draw = ImageDraw.Draw(card)

    # Fond texturé
    for y in range(0, CARD_H, 4):
        draw.line([(0, y), (CARD_W, y)], fill=(250, 244, 236), width=2)

    # Ombre portée externe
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

    # Bordure intérieure
    inner_margin = margin + 14
    draw.rounded_rectangle(
        [inner_margin, inner_margin, CARD_W - inner_margin, CARD_H - inner_margin],
        radius=14,
        fill=PARCHMENT,
        outline=GOLD,
        width=2,
    )

    # Zone illustration
    card.paste(illustration, (illus_x, illus_y))

    # Masque arrondi pour l'illustration
    mask = Image.new("L", (illus_w, illus_h), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.rounded_rectangle([0, 0, illus_w, illus_h], radius=10, fill=255)
    card.paste(Image.new("RGB", (illus_w, illus_h), PARCHMENT), (illus_x, illus_y), ImageOps.invert(mask))
    card.paste(illustration, (illus_x, illus_y), mask)

    # Ligne séparatrice illustration / parchemin
    line_y = illus_y + illus_h + 10
    draw.line([(inner_margin + 20, line_y), (CARD_W - inner_margin - 20, line_y)], fill=GOLD, width=2)

    # Parchemin du nom
    scroll_top = line_y + 14
    scroll_h = parchment_h - 40
    scroll_y = scroll_top + (parchment_h - 40 - scroll_h) // 2

    # Ombre du parchemin
    scroll_shadow = Image.new("RGBA", (CARD_W, CARD_H), (0, 0, 0, 0))
    scroll_draw = ImageDraw.Draw(scroll_shadow)
    scroll_draw.rounded_rectangle(
        [inner_margin + 20, scroll_y, CARD_W - inner_margin - 20, scroll_y + scroll_h],
        radius=12,
        fill=(0, 0, 0, 30),
    )
    scroll_shadow = scroll_shadow.filter(ImageFilter.GaussianBlur(radius=8))
    card.paste(scroll_shadow, (0, 0), scroll_shadow)

    # Parchemin
    draw.rounded_rectangle(
        [inner_margin + 20, scroll_y, CARD_W - inner_margin - 20, scroll_y + scroll_h],
        radius=12,
        fill=PARCHMENT,
        outline=GOLD,
        width=2,
    )

    # Volutes du parchemin (gauche / droite)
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

    # Texte du nom
    try:
        # Essayer de trouver une police serif classique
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

    # Ombre du texte
    draw.text((text_x + 2, text_y + 2), name.upper(), font=font, fill=(0, 0, 0, 80))
    draw.text((text_x, text_y), name.upper(), font=font, fill=DARK_GREEN)

    # Ornements aux coins
    orn_size = 40
    orn_margin = margin + 26
    draw_ornament(draw, orn_margin, orn_margin, orn_size, GOLD, "tl")
    draw_ornament(draw, CARD_W - orn_margin, orn_margin, orn_size, GOLD, "tr")
    draw_ornament(draw, orn_margin, CARD_H - orn_margin, orn_size, GOLD, "bl")
    draw_ornament(draw, CARD_W - orn_margin, CARD_H - orn_margin, orn_size, GOLD, "br")

    # Vignette autour de l'illustration
    draw.rounded_rectangle(
        [illus_x - 4, illus_y - 4, illus_x + illus_w + 4, illus_y + illus_h + 4],
        radius=12,
        outline=GOLD,
        width=2,
    )

    # Texture papier
    card = add_paper_texture(card, intensity=8)

    # Légère augmentation du contraste
    enhancer = ImageEnhance.Contrast(card)
    card = enhancer.enhance(1.05)

    # Sauvegarde
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    card.save(output_path, "PNG", quality=95)
    print(f"Carte générée : {output_path}")


def main():
    parser = argparse.ArgumentParser(description="Génère une carte Jadis style tarot ancien.")
    parser.add_argument("--input", required=True, help="Chemin de l'image source")
    parser.add_argument("--name", required=True, help="Nom affiché sur la carte")
    parser.add_argument("--output", required=True, help="Chemin de sortie PNG")
    parser.add_argument("--crop-bottom", type=float, default=0.18, help="Pourcentage du bas à recadrer (0-1)")
    args = parser.parse_args()
    generate_card(args.input, args.name, args.output, crop_bottom=args.crop_bottom)


if __name__ == "__main__":
    main()
