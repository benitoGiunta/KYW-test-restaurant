# Anti-slop : wallaw, awwwards (24/12/2026)

## Mesure Impeccable 4.13.20 (`dist/wallaw/awwwards/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 3 | 0 | 3 | 1 (`tight-leading` 1,25 sur l'accueil) |
| Après | 0 | 0 | 0 | 0 |

## Changements
- Texte (`data/site.ts`, `cabinet.astro`, `matieres.astro`) :
  - « s'inscrit au cœur de la capitale wallonne » devient « Nous mettons notre connaissance du droit à votre service, dans la capitale wallonne. »
  - h1 Cabinet « Wallonie et Law, au cœur de Namur » devient « Wallonie et Law, à Namur ».
  - « grâce à sa taille humaine… personnalisée et privilégiée » devient « La taille humaine de notre étude permet une relation personnalisée… ».
  - « nous attachons une importance capitale à une approche » devient « nous abordons votre dossier de manière pluridisciplinaire et approfondie ».
  - Chapô Matières reformulé (il décrivait la façon dont la liste était construite).
- Qualité : interligne du registre des matières porté de 1,25 à 1,3.
- UI, faux contenu : rien à retirer (ni surtitre, ni capitales espacées, ni flèche, ni 01/02/03 décoratif).

## Gardés
- Les quatre verbes du h1 et « écouter, définir, hiérarchiser » : repris du cabinet, concept de la bande brune.
- Liste numérotée « Venir au cabinet » : vraie séquence d'accès.
- `ease.spring` (`engine/env.ts`) : défini dans l'engine, jamais utilisé.
- Contrôle métier §9 « spécialisées » : intitulé exact d'un diplôme.

## Mouvement de repos (WCAG 2.2.2)
Aucune boucle sans fin (grep `ticker.add`, `repeat: -1`, `wrap`, `setInterval`, `infinite`). Le ticker du sourire se retire à l'équilibre. Accueil 1440 : angle identique à 5,2 s et 6,7 s après le dernier geste. Lenis tourne sur le ticker sans mouvement propre.

## Contrôles
Build, contrôle métier (liens 200, polices tierces 0), captures 1440 et 390 (accueil, Cabinet, Matières) : aucun débordement ni erreur de page. Palette, polices, mise en page et concept inchangés. Non commité.
