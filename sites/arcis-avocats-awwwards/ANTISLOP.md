# Anti-slop : ARCIS, awwwards (avocat v2, 24/12/2026)

## Mesures Impeccable 4.13.20 (`--no-config`, dist)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 6 | 0 | 6 | 1 |
| après | 0 | 0 | 0 | 0 |

## Changements
- **Qualité** : bouton « Fermer » du menu au téléphone, survol et focus à 1,2:1 (chaux sur pierre) ; il reprend la règle du bloc sombre (`site.css`), mesuré au navigateur : encre sur chaux.
- **Texte** : « Découvrir le cabinet » → « Lire les parcours et les valeurs » ; « Ce qui nous tient. » → « Nos valeurs » (titre du site du cabinet) ; deux chutes à deux-points récrites (chapô de Matières, bloc Arx) ; « de manière proactive » → « d’anticiper » ; redondance « service… au service » du chapô Cabinet ; « Portraits en robe : Photographe : » → « Portraits en robe par SophieLex, photographe. »
- **Faits** : alt du duo remis dans l'ordre de la photo (Preumont à gauche, comparée au portrait `06-portrait-preumont`) ; « Me » dans l'alt des portraits ; JSON-LD `jobTitle` « Avocate ».
- **UI, faux contenu** : rien à retirer (pas d'eyebrow, de flèche, de capitales espacées, de bandeau ni d'avis).

## Boucles et mouvement de repos
- `gsap.ticker` : Lenis (défilement) et lumière rasante du mur, retirée à `pointerleave` ; rien ne bouge sans geste du visiteur. Aucun `repeat: -1`, `setInterval` ni animation CSS infinie. Celui de `engine/loader.ts` ne tourne pas (pas de loader).

## Gardé
- « Arcis, de Arx : la citadelle. », « Au pied de la citadelle. », « Il manque une pierre ici. » : concept (DESIGN.md).
- Ombres pleines au survol, lumière sur les pierres, filtre : signatures de mouvement déclarées.
- Libellés au-dessus des colonnes du pied : têtes de colonne, pas des eyebrows.

## Contrôles
- Build, contrôle métier sans ALERTE (les 3 lignes § 9 sont des faits sourcés), accueil et Cabinet à 1440 et 390 : 0 débordement, 0 erreur de page. `og.jpg` inchangée (premier écran non modifié).
