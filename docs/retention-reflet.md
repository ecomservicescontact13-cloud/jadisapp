# Analyse de rétention — Écran Reflet

## Objectif
Alléger l'écran **Reflet** tout en gardant les fonctionnalités qui maximisent l'engagement quotidien et la valeur perçue par l'utilisateur.

## Méthode
Chaque fonctionnalité est notée sur deux axes :
- **Valeur** : apporte-t-elle un bénéfice spirituel/pratique immédiat ?
- **Friction** : demande-t-elle beaucoup d'attention, de scroll ou de temps ?
- **Rétention** : l'utilisateur a-t-il envie de revenir pour elle ?

| # | Fonctionnalité | Valeur | Friction | Rétention | Décision |
|---|----------------|--------|----------|-----------|----------|
| 1 | **Score global** (anneau) | ⭐⭐⭐ Très haute — donne une sensation de progression concrète | Faible — compréhension en 1 seconde | ⭐⭐⭐ Haute | **Garder en premier** |
| 2 | **Humeur du jour** | ⭐⭐⭐ Haute — ancrage émotionnel, ritualisation | Très faible — 1 tap | ⭐⭐⭐ Haute | **Garder** |
| 3 | **Focus du jour / conseil unique** | ⭐⭐⭐ Haute — action concrète à faire aujourd'hui | Faible | ⭐⭐⭐ Haute | **Garder, simplifié** |
| 4 | **Quiz quotidien** | ⭐⭐⭐ Haute — actualise le profil, crée la boucle de retour | Moyenne — 3 questions | ⭐⭐⭐ Haute | **Garder** |
| 5 | **Actualiser le reflet** | ⭐⭐⭐ Haute — lien direct avec les habitudes et l'intention | Faible — 1 bouton | ⭐⭐ Haute | **Garder** |
| 6 | **Mini-stats (habitudes, intention)** | ⭐⭐ Moyenne — contexte utile, pas essentiel | Très faible | ⭐⭐ Moyenne | **Garder, sous forme de 3 tuiles** |
| 7 | **Graphique radar** | ⭐⭐ Moyenne — beau, mais difficile à lire | Haute — prend beaucoup de place | ⭐⭐ Moyenne | **Retirer du dashboard principal** |
| 8 | **Graphiques hebdo / mensuel** | ⭐⭐ Moyenne — utiles sur le long terme | Haute — 2 graphiques lourds | ⭐⭐ Moyenne | **Déléguer à l'écran récap** |
| 9 | **Historique complet du profil** | ⭐⭐ Moyenne — rassurant, mais peu consulté | Haute | ⭐ Basse | **Déléguer à l'écran récap** |
| 10 | **Liste des domaines faibles** | ⭐⭐ Moyenne — redondant avec le focus du jour | Moyenne | ⭐⭐ Moyenne | **Remplacer par un seul focus** |
| 11 | **Liste de tous les conseils** | ⭐⭐ Moyenne — surcharge cognitive | Moyenne | ⭐⭐ Moyenne | **Remplacer par une seule piste** |
| 12 | **Récap complet / refaire questionnaire** | ⭐⭐ Moyenne — fonctionnel, mais secondaire | Faible | ⭐⭐ Moyenne | **Garder en actions secondaires** |

## Synthèse de l'allègement

### Ce qui reste en premier plan
1. **Score global en anneau** — le "cœur" de l'écran, visible immédiatement.
2. **3 mini-stats** — focus du jour, habitudes validées, intention active.
3. **Humeur du jour** — 3 icônes, 1 tap.
4. **Une seule piste du jour** — le conseil le plus pertinent, issu du domaine faible.
5. **Bouton "Actualiser mon reflet"** — garde la boucle de retour avec les habitudes.
6. **Actions secondaires** — récap complet et refaire le test.

### Ce qui est déplacé ou retiré
- Radar chart → retiré du dashboard (toujours disponible dans le récap).
- Graphiques hebdomadaire/mensuel → déplacés vers l'écran récap complet (`/reflet/semaine`).
- Historique du profil → déplacé vers l'écran récap complet.
- Liste des 2 domaines faibles → condensé en un seul focus.
- Liste de tous les conseils → réduit à une seule piste.

## Hypothèses de rétention
- Moins de scroll = plus de chances de voir le score et l'humeur.
- Un seul conseil quotidien = moins de culpabilité, plus d'action.
- L'humeur crée un ritual rapide qui incite à revenir chaque jour.
- Le score donne un feed-back immédiat sur l'effet des habitudes.

## Prochaines étapes suggérées
1. Ajouter une notification douce si l'utilisateur n'a pas renseigné son humeur à 20h.
2. Tester l'impact du score sur l'ouverture de l'app (événement analytics).
3. Surveiller le taux d'ouverture du récap complet pour valider que les utilisateurs ne perdent pas l'accès aux graphiques.
