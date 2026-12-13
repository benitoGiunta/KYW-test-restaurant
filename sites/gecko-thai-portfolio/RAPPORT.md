# RAPPORT : gecko-thai / portfolio (phase 3, QA)

## Corrections faites
- Contraste axe (serious, 4 nœuds) : `--vert` #1f8a4c -> #1a7a43 (crème dessus 4,64:1) ; sous-titres de la signature « Une boîte, cinq couches » conformes.
- Texte orange sur crème (2,8:1) : numéros de `.definition` et flèche des jours fermés passent à `--orange-texte` (#b0400d, 5,06:1). Les grands affichages (prix, numéros de galerie) restent en orange (texte large).
- Cartes du jour d'Horaires : encre sur orange (5,6:1) au lieu de crème (2,8:1) ; constaté par axe après le premier correctif.
- Bento (accueil, mobile) : la liste `ul.bento` gardait le retrait par défaut (cartes décalées de ~40 px à droite, 60/24 px de marges) ; `list-style: none; padding: 0; margin: 0`. Vérifié à 390 px : marges 24/24 px.

## Vérifications
- Build : `scripts/q.sh gecko-p3-build pnpm build:site sites/gecko-thai-portfolio` passe (6 pages).
- Accueil 390 et 1440 : 0 erreur de page, `scrollWidth` = fenêtre, bas de page en fenêtre : logo KYW et mention « Maquette KYW, certaines données sont illustratives » visibles.
- Shoot ciblé accueil : 0 erreur console, pas de débordement ; axe : voir ETAT.md pour le dernier relevé.
- Audit complet de l'agent « captures » : 0 FAIL, 10 WARN. Faux positifs ou acceptés : robots/sitemap (sous `base`, noindex voulu), `skipLinkFirst` (texte « Aller au contenu », premier arrêt clavier), phrases répétées de la carte (tarifs par établissement, répétition légitime des plats), tirets de la carte. Titre de 75 caractères : non modifié (WARN).

## Placeholders
Aucun (`placeholder: true` : 0). Tout élément absent du dossier est omis (avis, réseaux, photos de salle). Plats n° 68 et 70 sans prix (non relevés), affichés avec leur numéro seul. « Par téléphone » : prouvé par le site actuel (carte-namur).

## Points ouverts
- Le `Plat` SVG est celui du gabarit (pas de photo détourée).
- `gabarits/UTILISATION.md` à compléter par la session mère (« affiche : makimono, gecko-thai »).
- `pnpm index` à lancer par la session mère / fin de lot.
- 45 « contrastNeedsReview » d'axe (texte sur dégradés/images) non tranchés un à un.

## Leçons structurelles
Un `<ul role="list">` en grille doit remettre `padding: 0` : retrait par défaut visible seulement en mobile 1 colonne (proposée dans data/usage/test-4/lecons-proposees/gecko-thai.md).
