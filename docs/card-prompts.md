# Prompts d'illustration — Cartes Jadis

Ces prompts sont conçus pour des générateurs d'images type Midjourney / DALL-E / Stable Diffusion. Ils respectent le style "tarot ancien" du coffret Jadis.

## Style de base commun

> A tarot-style vertical card illustration with ornate emerald green and gold border, ancient Islamic/Moorish setting, warm golden-hour light, highly detailed painterly style, soft earthy palette with jade green, gold, cream and terracotta. A parchment scroll banner at the bottom displays the name in elegant serif capital letters.

## Cartes

### Yussuf — La lumière
**Prompt :**
> A young man in magnificent ancient Islamic robes, seen from behind, standing in a lush palace garden courtyard with marble floors, a multi-tiered golden fountain, palm trees and tall cypresses, domed architecture with intricate arabesques, baskets of fruits and ceramics, warm golden hour light. Ornate emerald green and gold card border, parchment scroll at the bottom with the name "YUSSUF" in elegant serif letters. Tarot card style, painterly, soft earthy palette.

### Bilal — L'appel
**Prompt :**
> Bilal standing on a desert dune at dawn, calling to prayer with hands cupped around his mouth, a simple white robe flowing in the wind, warm orange and gold sky, a small mosque silhouette in the distance, soft sand dunes. Ornate emerald green and gold card border, parchment scroll at the bottom with the name "BILAL" in elegant serif letters. Tarot card style, painterly, ancient Islamic art inspiration.

### Khadija — Le soutien
**Prompt :**
> Khadija, a dignified woman in ancient Arabian dress, standing under a palm tree near a peaceful oasis, a caravan in the background, emerald green and gold tones, serene expression. Ornate emerald green and gold card border, parchment scroll at the bottom with the name "KHADIJA" in elegant serif letters. Tarot card style, soft painterly light.

### Omar — La force douce
**Prompt :**
> Omar, a strong bearded man in early Islamic armor, kneeling in a quiet garden with a sword resting beside him, red and gold tones, ornate green border, dramatic but peaceful lighting, roses and cypress trees around. Parchment scroll at the bottom with the name "OMAR" in elegant serif letters. Tarot card style, cinematic ancient style.

### Hijra — Le passage
**Prompt :**
> The Hijra: a lone traveler on a camel crossing golden dunes under a large crescent moon, a small city glow on the horizon, warm desert palette, stars in the deep blue sky. Ornate emerald green and gold card border, parchment scroll at the bottom with the name "HIJRA" in elegant serif letters. Tarot card style, cinematic ancient style.

## Post-traitement recommandé

Après génération, utiliser le script `scripts/generate-card.py` pour :
1. Recadrer le bas à ~18% si le prompt a généré un bandeau texte.
2. Appliquer le cadre vert/or, le parchemin, la texture papier et les ornements.

```bash
.venv-cards\Scripts\python.exe scripts\generate-card.py \
  --input assets/cards/<nom>_raw.jpg \
  --name "<Nom>" \
  --output assets/cards/<nom>.png
```

## Notes de cohérence

- Garder un ratio portrait d'environ **1:1.75**.
- Maintenir la palette dominante : **vert émeraude (#012d1d, #2C5E4F), or (#C99A3E, #D9AE52), crème (#FFF8F0)**.
- Éviter les visages trop réalistes ou photographiques ; privilégier le style illustration peinte.
- Le nom en bas doit être lisible et en capitales serif.
