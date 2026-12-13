# ETAT : gecko-thai, portfolio, phase 2 sur 3 (construction-2 faite)

## Fait
- Gabarit Affiche choisi (matrice dans DESIGN.md), copié dans `sites/gecko-thai-portfolio/` (sans `gabarits/` touché).
- Contenu : `src/data/site.ts` (établissements, horaires, étapes, formats, histoire, photos), `src/data/carte.ts` généré depuis `donnees.json` et `site-actuel/pages/cat` (descriptions des plats principaux), `src/data/types.ts`. Aucune donnée inventée : avis, réseaux, salle absents.
- Pages : `/` (8 affiches), `/carte/`, `/maison/`, `/a-emporter/`, `/commander/`, `/404.html`. Fichiers `histoire` et `reservation` supprimés.
- Orange du logo, favicon, OG (orange + curry), photos WebP, JSON-LD à deux établissements, KywFooter, noindex, mention maquette : vérifiés dans `dist/`.
- Build : `scripts/q.sh gecko-p1-build pnpm build:site sites/gecko-thai-portfolio` passe (6 pages), sortie `dist/gecko-thai/portfolio/`.

## Phase 2 (construction-2) : fait
- Défaut majeur corrigé : le marquee doublé élargissait la grille du hero à ~3 600 px (titre « Thai Kitchen » rogné à 1440, plat du hero hors écran, h1 de 3 587 px en mobile). `.hero` en `minmax(0, 1fr)`, h1 sur toute la largeur (`min(var(--t-mega), 9vw)`), texte et CTA à gauche, plat à droite (26 rem) ; mobile : plat de 15 rem sous les CTA.
- Signature « Une boîte, cinq couches » : colonnes `minmax(0, 1fr)`, liste en clamp (1,6 à 3,1 rem), `small` réduit, prix `nowrap` en clamp (6,2 vw max 6,5 rem ; mobile 11,5 vw max 4 rem), plat 22 rem ; scène `overflow: clip`. Vérifié à 1440, 390 et en reduced motion (pile complète, liste allumée, 5 items).
- Motion du gabarit conservée telle quelle (rideau, claque des cartes, cercles, empile scrubé, galerie épinglée, marquee, plat qui lévite, disque) : 0 erreur console sur les 5 pages à 360, 390 et 1440.
- Contrôles : `scrollWidth` = fenêtre sur 15 couples page × largeur ; clics réels sur les 4 liens de l'en-tête (elementFromPoint = le lien, URL changée) ; pied de page : mention « Maquette KYW » visible en bas de `/carte/` à 1440 ; survol des boutons = remplissage `::before` (CSS, présent) ; reduced motion sur l'accueil : pas de texte caché.
- Build : `scripts/q.sh gecko-p2-build pnpm build:site sites/gecko-thai-portfolio` passe (6 pages). Serveur de test (port 4471) tué par PID.

## Reste (phase 3 et captures)
- Agent « captures » : shoot complet puis lecture des planches (accueil à 8 sections, `/carte/` tableau des boissons à 360 px, `/a-emporter/` formats, `/commander/`, 404).
- Non revérifié : mobile de la signature après la dernière retouche du prix (11,5 vw), contraste de l'orange sur crème (`--orange-texte` jamais branché), logo KYW du pied (`.kyw-footer__logo`) visible en fenêtre sur toutes les pages, bento mobile (carte décalée d'environ 40 px à droite dans la planche, à mesurer).
- Le `Plat` SVG reste le dessin du gabarit ; `pnpm index` non lancé (à faire en fin de phase 3).

## Décisions et hypothèses
- Namur = établissement principal (en-tête, pied de page, schema.org), le dossier retenait Grez-Doiceau pour l'adresse BCE ; les deux sont traités à égalité ailleurs.
- Plats n° 68 (Pad Kapow) et 70 (Pad Ki Maow) : présents sur le site actuel, sans prix relevé dans `donnees.json` : affichés avec leur numéro et sans prix.
- Prix « dès » : minimum des tarifs de l'établissement ; le détail par accompagnement est repris tel quel sous chaque plat.
- Non utilisée : photo traiteur (qualité 2, filtre vignette).
- `gabarits/UTILISATION.md` non mis à jour (consigne : ne pas toucher `gabarits/`) : à ajouter par la session mère, « affiche : makimono, gecko-thai ».
- Placeholders `placeholder: true` : aucun (tout est prouvé par le dossier ou omis).

## Phase 3 (QA) : fait
- Corrigés : contraste vert (#1a7a43), orange texte sur crème (--orange-texte), cartes d'horaires en encre sur orange, retrait du bento en mobile (marges 24/24 px vérifiées à 390). Détail dans RAPPORT.md.
- Vérifié : 0 erreur de page et pas de débordement à 390 et 1440 ; logo KYW + mention maquette visibles en bas de page ; build final passe (6 pages).
- Reste : relevé axe après le dernier correctif (horaires) non lu en entier (shoot ciblé de /carte/ encore en cours à la fin) ; `pnpm index` et publication par la session mère ; `gabarits/UTILISATION.md`.
