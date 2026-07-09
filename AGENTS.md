# JADIS — Guide agent

Projet Expo SDK 57 + React Native 0.86 + TypeScript.

## Règles de design strictes (non négociables)

- **Zero emoji** dans l'interface. Utiliser uniquement `JadeIcon`.
- **Light mode organique par défaut** — dark mode optionnel choisissable par l'utilisateur (`store/themeStore.ts`).
- **Pas de blanc pur** sur fond clair — utiliser `--cream` (#FFFBF5) comme base.
- **Pas de fonds plats** — chaque écran a un fond vivant (`FallingJadeBackground` ou équivalent).
- **Pas de jugement** — pas de "0 jours", pas de streak brisé visible, pas de leaderboard public.
- **Chaque action a un feedback** — tap scale, validation check, erreur shake.
- **Chaque texte a un contraste > 4.5** (WCAG AA).
- **Chaque hadith a une source** (livre, chapitre, numéro ou verset coranique).

## Stack technique

- Expo SDK 57, React 19, React Native 0.86, TypeScript strict
- Expo Router (`app/(tabs)/`)
- NativeWind v4 + Tailwind CSS
- React Native Reanimated 4.5
- Zustand + persistance via `store/storage.ts`
- `adhan` pour les horaires de prière
- `expo-location` pour la géolocalisation
- `react-native-svg` pour les SVG cross-platform
- `expo-blur` (`BlurView`) pour le glassmorphism
- `expo-linear-gradient` pour les dégradés premium

## Conventions de code

- Les couleurs Tailwind sont définies dans `tailwind.config.js` (jade, gold, ink, cream, rose).
- Les tokens design JS/TS sont centralisés dans `components/design/tokens.ts`.
- Les adaptations clair/sombre passent par `components/design/useTokens.ts` (consomme `store/themeStore.ts`).
- **Mode sombre restreint au fond** : seul `surfaces.bg` passe en `#0B1B2B`. Les cartes (`surfaces.card`, `surfaces.cardSoft`) et les cartes glassmorphism gardent leur apparence claire. Le texte sur le fond reste noir/gris (`text.primary`, `text.secondary`, `text.muted`). Sur une carte verte utiliser `text.onDark`, sur une carte glass utiliser `text.onLight`.
- La typographie premium utilise **Cormorant Garamond** pour les titres/display et **Inter** pour le corps UI.
- Le glassmorphism se fait avec `<BlurView intensity={...} tint="light">` + `backgroundColor` semi-transparent + `overflow: "hidden"`. **Ne pas utiliser `backdropFilter`.**
- Ajouter `<GlassShimmer />` en premier enfant de chaque carte glassmorphism pour l'effet premium.
- La persistance Zustand passe obligatoirement par `store/storage.ts` (cross-platform + SSR-safe).
- Les icônes passent par `<JadeIcon variant="..." size={...} active={...} />`.
- Les horaires de prière utilisent `hooks/usePrayerTimes.ts` (fallback Paris si géoloc refusée).
- **Toutes les animations sont GPU-only via Reanimated**. Pas de `setState` dans les worklets. Timings lents (4–20s), opacités faibles.
- Les ressorts utilisent les configs du skill `ui-animation` : snappy `{ stiffness: 400, damping: 30 }`, standard `{ stiffness: 300, damping: 28 }`.
- `hooks/useReducedMotion.ts` doit être utilisé pour respecter `prefers-reduced-motion`.
- Ne pas utiliser la propriété CSS `inset` dans les styles RN ; préférer `top/left/right/bottom` explicites.

## Commandes utiles

```bash
cd jadis
npx expo start              # développement
npx expo start --web        # web
npx expo export --platform web   # build statique web
npx tsc --noEmit            # vérification TypeScript
npx expo install --check    # vérifier les dépendances natives
```

## Architecture des écrans Phase 1

Navigation à **5 onglets** :

- `app/(tabs)/aujourdhui.tsx` : Accueil — cœur de l'app (Fajr, prières, habitudes, humeur, intention, rituel du soir)
- `app/onboarding.tsx` : Onboarding — questionnaire Reflet avant la création de compte / premier lancement
- `app/(tabs)/reflet/` : Reflet — miroir spirituel, résultat du questionnaire et suivi de régularité
  - `index.tsx` : dashboard Reflet (questionnaire si non complété, sinon score, radar, focus, heatmap)
  - `semaine.tsx` : récap hebdomadaire détaillé (score moyen, domaine progressé, domaine à surveiller)
- `app/(tabs)/miftah/` : Miftah — leçons éducatives (psychologie & foi), quiz, économie de clés et accès au Jardin
- `app/(tabs)/communaute.tsx` : Communauté — espaces de partage et de soutien (fonctionnalités à venir)
- `app/(tabs)/profil.tsx` : Profil (Qalb) — réglages et récapitulatifs

L'onglet `explorer` a été renommé `reflet`. L'onglet `jardin` est devenu le sous-onglet `miftah/jardin` ; l'ancienne route `/(tabs)/jardin` redirige vers `/(tabs)/miftah/jardin`.

`app/index.tsx` redirige vers `/onboarding` si le questionnaire Reflet n'est pas terminé (`hasCompletedOnboarding === false`), sinon vers `/(tabs)/reflet`.

## Fichiers clés

### Ambiance & fond
- `components/FallingJadeBackground.tsx` — fond vivant complet
- `components/MatchaAurora.tsx` — halo organique animé
- `components/PaperTexture.tsx` — texture papier subtile
- `components/MatchaLeaves.tsx` — feuilles de thé flottantes
- `components/MatchaParticles.tsx` — particules de matcha
- `components/MatchaWaves.tsx` — vagues organiques animées
- `components/GlassShimmer.tsx` — reflet sur cartes glassmorphism

### Design system
- `components/design/tokens.ts` — tokens couleurs, espacements, ombres
- `components/design/useTokens.ts` — tokens adaptés au thème courant
- `store/themeStore.ts` — persistance du choix clair/sombre
- `components/design/Button.tsx` — boutons premium (primary/secondary/gold)
- `components/design/SectionHeader.tsx` — titres de section avec overline

### Interface
- `components/JadeIcon.tsx` — système d'icônes jade (zero emoji)
- `components/JadeTabBar.tsx` — tab bar custom avec indicator spring

- `components/DailySummary.tsx` — résumé rapide des prières, habitudes et intention
- `hooks/useReducedMotion.ts` — détection de `prefers-reduced-motion`
- `.claude/skills/ui-animation/SKILL.md` — guide animations UI
- `components/PrayerGrid.tsx` — grille des 5 prières
- `components/HabitTracker.tsx` — habitudes personnalisables (utilisé dans Aujourd'hui)
- `components/IntentionCard.tsx` — sélection d'intention Niyyah ; suggère automatiquement une intention liée au domaine le plus faible du Reflet quand aucune n'est choisie

### Miftah
- `store/miftahStore.ts` — leçons, progression, quiz et monnaie "clés"
- `store/cardsStore.ts` — collection de cartes Jadis inspirées de figures/événements prophétiques
- `app/(tabs)/miftah/_layout.tsx` — Stack interne de Miftah (index, jardin, boutique, leçons, quiz)
- `app/(tabs)/miftah/index.tsx` — liste des leçons par catégorie, parcours et entrée vers le Jardin
- `app/(tabs)/miftah/jardin.tsx` — scène immersive Désert → Oasis → Jardin + cartes débloquées
- `app/(tabs)/miftah/boutique.tsx` — écran d'achat des cartes Jadis
- `app/(tabs)/miftah/lesson/[id].tsx` — lecture d'une leçon
- `app/(tabs)/miftah/quiz/[id].tsx` — quiz final
- `components/miftah/LessonCard.tsx` — carte de leçon avec récompense en clés
- `components/miftah/LessonContent.tsx` — rendu des blocs de contenu
- `components/miftah/Quiz.tsx` — questionnaire à choix multiples avec explications
- `components/miftah/KeyBalance.tsx` — solde de clés

- `components/miftah/GardenWorlds.tsx` — trois mondes plein écran animés (Désert / Oasis / Jardin) en scroll horizontal
- `components/miftah/JadisCardCollection.tsx` — galerie des cartes Jadis (utilisée dans Boutique)
- `components/miftah/JadisCard.tsx` — carte individuelle avec thème visuel (désert/oasis/jardin)
- `components/miftah/CardUnlockModal.tsx` — modal de confirmation d'achat avec glassmorphism

### Reflet
- `store/refletStore.ts` — questionnaire, scoring, profil, archetypes, quiz journalier, score quotidien et historique de profils
- `components/reflet/RefletQuestionnaire.tsx` — questionnaire interactif d'onboarding
- `components/reflet/RefletDashboard.tsx` — dashboard avec profil, faiblesses, conseils, focus et historique
- `components/reflet/DailyQuiz.tsx` — questionnaire journalier de 3 questions pour affiner le scoring
- `components/reflet/DailyInsight.tsx` — focus du jour, conseil actionnable et leçon Miftah recommandée
- `components/reflet/WeeklyRecap.tsx` — récap hebdomadaire avec score, progrès et domaine à cultiver
- `components/reflet/ProfileHistorySection.tsx` — heatmap des 30 derniers jours avec échelle continue de verts selon le score quotidien
- `components/reflet/ScoreRing.tsx` — anneau de progression du score quotidien
- `components/reflet/RadarChart.tsx` — graphique radar des domaines spirituels
- `hooks/useRefletAutoSync.ts` — synchronisation en temps réel du Reflet avec prières, habitudes et intention

## Version Expo de référence

Lire la documentation versionnée à https://docs.expo.dev/versions/v57.0.0/ avant d'écrire du code natif.
