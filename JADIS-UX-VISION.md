# JADIS — Vision UX & Marketing

> Comment maximiser l’UI/UX de Jadis en gardant son ADN premium et spirituel.

## Positionnement marketing

Jadis n’est pas une app de “productivité religieuse”. C’est un **compagnon de croissance intérieure** qui mélange psychologie, foi douce et ritualité. L’ennemi n’est pas la paresse, c’est le **désamour**, la **distraction** et le **jugement de soi**.

Promesse : *"Grandis un peu chaque jour, sans te juger."*

---

## 10 idées UX/UI pour maximiser l’impact

### 1. Le Parcours Miftah (carte au trésor)
**Concept** : transformer Miftah en un chemin de 30 leçons visuel. Chaque leçon est une étape sur une ligne sinueuse qui traverse un paysage (désert → oasis → jardin). On débloque une étape par jour, ou en avance si on a assez de clés.

**Valeur utilisateur** : sentiment de progression, envie de “découvrir la suite”.
**Valeur business** : rétention quotidienne, habitude d’ouverture.
**UI** : carte horizontale scrollable avec étapes passées (or), actuelles (jade pulsant), futures (grisées).
**Fichiers** : `components/miftah/MiftahPathMap.tsx`, `store/miftahStore.ts`.

---

### 2. Les Clés = Monnaie à usages émotionnels
**Concept** : les clés ne servent pas qu’à compter. Elles débloquent :
- **Souffles** : micro-citations / dhikr / mini-leçons (1 clé)
- **Thèmes visuels** : fonds d’écran saisonniers pour l’app (5 clés)
- **Avancer une étape** dans le parcours (10 clés)
- **Offrir une clé** à un proche via un lien (social doux)

**Valeur utilisateur** : récompense tangible, personnalisation.
**Valeur business** : engagement, partage viral.
**UI** : boutique “Coffret” avec cartes premium.
**Fichiers** : `store/keysStore.ts`, `components/miftah/KeyStore.tsx`.

---

### 3. Le Jardin comme miroir de la régularité
**Concept** : le sous-onglet Jardin n’est pas juste une visualisation, c’est un **écosystème vivant**. Chaque action (prière, dhikr, leçon, intention) arrose une plante. Les plantes fanent doucement si on néglige un domaine, mais jamais de manière culpabilisante.

**Valeur utilisateur** : feedback émotionnel positif, pas de jugement.
**Valeur business** : boucle de rétention douce.
**UI** : jardin isométrique avec 6 parcelles (les 6 domaines du Reflet), nuages, papillons dorés.
**Fichiers** : `components/jardin/GardenScene.tsx`, `store/gardenStore.ts`.

---

### 4. Micro-rituels avant chaque prière
**Concept** : avant l’heure de prière, une carte apparaît : *"3 respirations avant le Fajr"*, *"une niyyah avant Dhuhr"*. C’est un **moment de transition** entre le monde et la prière.

**Valeur utilisateur** : présence, intention.
**Valeur business** : 5 moments d’engagement par jour.
**UI** : overlay modal léger avec animation de respiration.
**Fichiers** : `components/PrayerTransition.tsx`, `hooks/usePrayerMoments.ts`.

---

### 5. Le Fractal du Jour
**Concept** : chaque matin, l’app propose **une micro-action unique** basée sur le profil Reflet : *"Aujourd’hui, dis un mot doux à quelqu’un avant midi"*, *"Aujourd’hui, bois un verre d’eau en conscience"*. Une seule. Pas une liste.

**Valeur utilisateur** : focus, pas de surcharge.
**Valeur business** : raison d’ouvrir l’app chaque jour.
**UI** : carte centrale sur l’accueil, style “carte tirée”.
**Fichiers** : `components/DailyFractal.tsx`, `store/fractalStore.ts`.

---

### 6. Mode Focus Dhikr
**Concept** : un écran immersif pour le dhikr : compteur de subhanAllah/alhamdulillah/Allahu akbar, respiration synchronisée, vibrations douces. Comme un **compagnon de méditation**.

**Valeur utilisateur** : calme, concentration spirituelle.
**Valeur business** : temps passé dans l’app, valeur émotionnelle.
**UI** : fond animé, cercle de respiration, compteur central.
**Fichiers** : `components/DhikrFocus.tsx`, `store/dhikrStore.ts`.

---

### 7. Saisons Spirituelles
**Concept** : événements calendaires (Ramadan, Dhul-Hijjah, Muharram, vendredi) avec :
- Contenu thématique dans Miftah
- Récompenses de clés doublées
- Défis collectifs anonymes (“50 000 dhikr ce vendredi”)
- Fond d’écran saisonnier

**Valeur utilisateur** : renouvellement, sentiment d’appartenance.
**Valeur business** : pics d’engagement récurrents.
**UI** : bannière saisonnière, calendrier cosmique.
**Fichiers** : `store/seasonStore.ts`, `components/SeasonBanner.tsx`.

---

### 8. Mur des Niyyah (option partage)
**Concept** : une page où l’utilisateur peut écrire son intention du jour et la partager anonymement avec la communauté, ou juste la poser devant Allah. Style “murs des prières” visuel.

**Valeur utilisateur** : expression, connexion douce.
**Valeur business** : contenu généré par les utilisateurs, viralité.
**UI** : mur de petites cartes flottantes, possibilité de “réchauffer” une intention (like silencieux).
**Fichiers** : `components/NiyyahWall.tsx`, `store/niyyahWallStore.ts`.

---

### 9. Reflet Vivant (radar qui respire)
**Concept** : le radar Reflet n’est pas statique. Il évolue **en temps réel** selon les actions de la journée. Chaque prière faite, dhikr, intention fait bouger légèrement une aiguille. Pas de recalibration manuelle nécessaire.

**Valeur utilisateur** : feedback immédiat, miroir vivant.
**Valeur business** : raison de revenir voir son évolution.
**UI** : radar avec transitions fluides, indicateurs “+0.2” qui apparaissent.
**Fichiers** : `components/reflet/RadarChart.tsx`, `store/refletStore.ts`.

---

### 10. Compagnon Silencieux (notifications)
**Concept** : notifications qui parlent comme un ami patient, jamais comme un coach agressif :
- *"Le Fajr est là. Pas de pression, juste une invitation."*
- *"Ton jardin a soif d’une intention aujourd’hui."*
- *"Une nouvelle leçon t’attend quand tu auras 2 minutes."*

**Valeur utilisateur** : douceur, pas de culpabilité.
**Valeur business** : rétention sans churn.
**UI** : aucune UI dans l’app, mais copies de notifications dans `constants/notifications.ts`.

---

## Roadmap suggérée (par ordre d’impact / facilité)

1. **Court terme** (1-2 jours) :
   - Implémenter le **Fractal du Jour** sur l’accueil.
   - Ajouter les **micro-rituels avant prière**.
   - Améliorer le Jardin avec le concept écosystème.

2. **Moyen terme** (3-5 jours) :
   - Construire le **Parcours Miftah** (carte au trésor).
   - Créer le **Coffret de clés**.
   - Mode Focus Dhikr.

3. **Long terme** (1-2 semaines) :
   - **Saisons Spirituelles**.
   - **Mur des Niyyah**.
   - Reflet Vivant temps réel.

---

## Principes directeurs à ne pas perdre

- **Zero emoji** — toujours utiliser JadeIcon ou SVG custom.
- **Pas de jugement** — pas de streak brisé visible, pas de “0 jours”.
- **Fonds vivants** — chaque écran a un fond animé ou texturé.
- **Feedback tactile** — chaque action a une micro-réponse.
- **Contraste > 4.5** — accessibilité WCAG AA.
- **Psychologie + foi** — jamais prétention savante, toujours humble et invitant.

---

## Prochaine étape recommandée

L’idée la plus forte et la plus rapide à implémenter est le **Fractal du Jour** : une carte unique chaque matin basée sur le profil Reflet. Elle donne une raison quotidienne d’ouvrir l’app, renforce l’ADN éducatif, et crée une habitude sans charge cognitive.
