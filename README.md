# JADIS — Landing Page de lancement

Première étape de l'application JADIS : une landing page moderne, responsive et accessible pour annoncer le lancement et collecter les emails des premiers jardiniers.

## 🌿 Direction artistique

- **Inspiration** : esthétique douce et organique inspirée de [Muacha](https://muacha.com/about), en cassant les codes des apps islamiques tout en restant dans un cadre islamique.
- **Palette** :
  - Vert jade (principal)
  - Beige chaud
  - Rose hot
  - Fond bleu marine profond en mode sombre
- **Logo** : pierre de jade mignonne recréée en SVG vectoriel, fidèle à la référence.

## 📁 Structure

```
src/
├── index.html              # Landing page complète
├── assets/
│   ├── css/styles.css      # Design system, animations, dark mode
│   ├── js/app.js           # Interactions (modal, thème, reveal...)
│   └── images/             # Logo de référence + captures d'écran
```

## 🚀 Lancer localement

Depuis le dossier `src` :

```bash
python -m http.server 8080
```

Puis ouvrir : http://localhost:8080

## ✨ Fonctionnalités

- Hero avec CTA principal ouvrant une modale d'inscription email
- Section "Les 5 piliers" (Aujourd'hui, Le Reflet, Miftah, Le Jardin, Cartes-Atouts)
- Section "Les 5 compagnons du launch" (Bilal, Mohammed ﷺ, Ibrahim, Aïcha, Yusuf)
- Section technologie authentique & validée
- Section conversion avec formulaire email
- Mode sombre / clair (persisté dans `localStorage`)
- Animations au scroll (reveal), pétales flottants, micro-interactions
- Responsive mobile / tablette / desktop

## 🖼️ Aperçus

Les captures sont disponibles dans `src/assets/images/` :
- `screenshot-desktop.png`
- `screenshot-dark.png`
- `screenshot-mobile-full.png`
- `screenshot-dark-full.png`
- `screenshot-modal.png`

## 🛠️ Stack

- HTML5 sémantique
- Tailwind CSS (CDN)
- CSS custom properties + animations
- Vanilla JavaScript
- Lucide icons
- Google Fonts : Outfit + Amiri
