# Anti-slop · Rive Avocats · legacy (avocat v1, 24/12/2026)

## Mesures Impeccable 4.13.20 (dist/rive-avocats/legacy/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 6 | 0 | 6 | 1 |
| après | 6 | 0 | 6 | 1 |

## Texte (15 passages, passe manuelle Avoid AI Writing FR)
- Accueil : « Chaque client est unique… pertinente et humaine » remplacé par deux phrases courtes ; triade et « voici » retirés du chapô des matières.
- « Mettre l'humain au centre » reformulé (accueil et philosophie).
- « Notre vision repose sur quatre piliers » devient « Notre philosophie » (h1 et menu) : un seul nom pour la page.
- « À vos côtés », « sur mesure » et la triade « Écouter, comprendre, agir » retirés.
- Juliette Richir : chute à deux-points « pas seulement… » et « Au-delà de » retirés ; intertitres « Formations », « Articles et associations ».
- Qualité : phrase de Margaux Gilloteaux allégée, « Portrait d'Hélène », « Avocate collaboratrice » harmonisé, espace insécable.

## UI et faux contenu
- Aucun tell relevé (ni surtitres, capitales espacées, flèches, dégradés décoratifs, boucles) ; aucun faux contenu. CSS inchangé.

## Gardé
- `cramped-padding` x6 (`<section>` sans retrait latéral) : faux positif, le retrait est porté par `.wrap` ; rien de collé sur les captures.
- Diagonale turquoise (signature), étapes numérotées (vraie séquence), h1 « Bienvenue chez Rive Avocats » et « Ce rendez-vous ne vous engage à rien » (texte du cabinet).
- Aucun fait ajouté ni corrigé.

## Contrôles
- Captures 1440 et 390 (accueil, philosophie, Juliette Richir) : débordement 0 ; en-tête d'une ligne (69 px) de 320 à 1440.
- Grep déontologie § 9 rejoué ; `noindex` et mention KYW en place.

## Hors anti-slop (laissé à la correction, REVUE-3)
- F2 : le lien des Mentions pointe l'accueil d'avocats.be et non la page du code de déontologie.
