# Anti-slop : lydie-potelle awwwards (après la revue 2)

## Mesures (Impeccable 4.13.20, `dist/lydie-potelle/awwwards/`)
Avant : 0 signalement (slop 0, quality 0, distincts 0). Après : 0 (0, 0, 0). Passe manuelle faite.
Après build : contrôle métier 0 ALERTE ; 4 pages à 1440 et 390 : 0 erreur console, 0 débordement, site inchangé à l'œil.

## Textes réécrits (raccourcis seulement, aucun mot ajouté)
| fichier | avant (mot pour mot) | après |
|---|---|---|
| src/pages/matieres.astro | « Circulation routière, réparation du dommage, responsabilité, assurances. » (chapô, répété par les 4 liens juste dessous) | retiré (marge des liens portée à 2,5 rem, l'ancien écart sous le h1) |
| src/pages/cabinet.astro | « Avocate, Barreau de Namur-Dinant. » (suivi de « Avocate depuis 2020. ») | « Barreau de Namur-Dinant. » |
| src/pages/rendez-vous.astro | « … de la complexité de votre problème juridique, du temps nécessaire à sa résolution, et des honoraires. » (circulaire) | « … de la complexité de votre problème juridique et du temps nécessaire à sa résolution. » |
| src/data/site.ts (Écoute) | « … les préoccupations de mes clients, de comprendre leurs besoins et de leur fournir des solutions adaptées. » | « … les préoccupations de mes clients et de comprendre leurs besoins. » |

Fichiers de `src/` touchés : `pages/matieres.astro`, `pages/cabinet.astro`, `pages/rendez-vous.astro`, `data/site.ts`.
UI, faux contenu, faits : rien à changer.

## Gardé
- Capitales espacées du nom (en-tête, pied) : reprises du logo, signature déclarée dans DESIGN.md.
- Double trait, panse : concept. Mouvement de repos : un seul retracé de 1,6 s après 6 s, puis arrêt (`motion/trait.ts`) ; `gsap.ticker` ne sert qu'à Lenis et au loader, absent du site.
- Année devant chaque diplôme : faits, pas une numérotation décorative.
- Voix du cabinet (« Mon rôle est… », citation du parcours) : texte du client.
- « dossier répressif » répété dans Circulation routière : chapô et liste viennent de la source.
