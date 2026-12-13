# ETAT : gecko-thai, portfolio, phase 1 sur 3 (construction-1)

## Fait
- Gabarit Affiche choisi (matrice dans DESIGN.md), copié dans `sites/gecko-thai-portfolio/` (sans `gabarits/` touché).
- Contenu : `src/data/site.ts` (établissements, horaires, étapes, formats, histoire, photos), `src/data/carte.ts` généré depuis `donnees.json` et `site-actuel/pages/cat` (descriptions des plats principaux), `src/data/types.ts`. Aucune donnée inventée : avis, réseaux, salle absents.
- Pages : `/` (8 affiches), `/carte/`, `/maison/`, `/a-emporter/`, `/commander/`, `/404.html`. Fichiers `histoire` et `reservation` supprimés.
- Orange du logo, favicon, OG (orange + curry), photos WebP, JSON-LD à deux établissements, KywFooter, noindex, mention maquette : vérifiés dans `dist/`.
- Build : `scripts/q.sh gecko-p1-build pnpm build:site sites/gecko-thai-portfolio` passe (6 pages), sortie `dist/gecko-thai/portfolio/`.

## Reste (phases 2 et 3)
- QA navigateur : débordements mobile (« Thai Kitchen » en h1, bento à deux tarifs, tableau des boissons à 360 px), clics réels sur l'en-tête, pied de page visible en bas de page, contraste (orange sur crème : utiliser `--orange-texte` pour `.header__brand:hover`, liens `.definition li::before` etc. si l'axe signale).
- Motion : vérifier le driver « empile » avec les nouveaux libellés, la pastille (préfixe `data-lieu`), le marquee, la galerie à 8 photos ; réduire les animations si trop lourd.
- Page d'accueil : le `Plat` SVG reste le dessin du gabarit (option : 5 PNG détourés d'après les photos 5, 7, 8).
- `pnpm index` et commit de `dist/index.html` : non faits (fichier modifié par d'autres runs).

## Décisions et hypothèses
- Namur = établissement principal (en-tête, pied de page, schema.org), le dossier retenait Grez-Doiceau pour l'adresse BCE ; les deux sont traités à égalité ailleurs.
- Plats n° 68 (Pad Kapow) et 70 (Pad Ki Maow) : présents sur le site actuel, sans prix relevé dans `donnees.json` : affichés avec leur numéro et sans prix.
- Prix « dès » : minimum des tarifs de l'établissement ; le détail par accompagnement est repris tel quel sous chaque plat.
- Non utilisée : photo traiteur (qualité 2, filtre vignette).
- `gabarits/UTILISATION.md` non mis à jour (consigne : ne pas toucher `gabarits/`) : à ajouter par la session mère, « affiche : makimono, gecko-thai ».
- Placeholders `placeholder: true` : aucun (tout est prouvé par le dossier ou omis).
