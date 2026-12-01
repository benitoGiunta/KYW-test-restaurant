# ETAT : yang-guo-fu-portfolio, phase 2 sur 3 (construction-2, 01/12/2026)

## Fait (phase 1, voir DESIGN.md)
- Gabarit « affiche » adapté, contenu 100 % issu du dossier, 5 pages, photos WebP, KywFooter, noindex, mention maquette.

## Fait (phase 2)
- Hero : correction du blocage de grille (`.hero` et `.hero__grille` en `minmax(0, …)`) : le h1 mesurait 10 000 px et le bol était hors écran. Nouvelle composition : nom bord à bord sur deux lignes (nowrap), baseline et boutons à gauche, bol à droite (390 px : une colonne). Baseline avec espaces insécables (« 3,49 € les 100 g »).
- Signature « empile » : le ScrollTrigger visait la scène `position: sticky` (plage de ~56 px, 5 couches d'un coup) ; il vise maintenant `.empile` (`top top+=56` à `bottom bottom`). Mesuré à la molette sur 5 positions (1440 et 390) : couches 1 à 5 tombent à tour de rôle, items 01 à 05 s'allument avec la couche, prix claque en fin de course. Liste, bol et prix redimensionnés pour tenir à 1440×900 (prix `nowrap`).
- Pastille d'ouverture : dimanche (sans créneau) affiche « Aujourd'hui non communiqué · ouvre lundi 12h00 » (état `inconnu`, pas « fermé »). Vérifié avec une date forcée.
- Survol du bol du hero (feuilles et ingrédients se soulèvent, souris seulement, pas en reduced), cibles tactiles 44 px (liens de pied de page et menu, `pointer: coarse`), reduced-motion complété (transitions et transforms neutralisés).
- Mesures (scripts maison dans le scratchpad, sorties totaux seulement) : 0 erreur console ; aucun débordement horizontal hors zones clipées à 1440 et 390 sur 4 pages ; clics réels sur chaque lien d'en-tête (1440, 4 pages) : elementFromPoint = `<a>`, URL change ; bas de page 1440 : bandeau KYW, logo « Réalisé par », mention maquette visibles ; menu mobile `aria-expanded` OK ; reduced : loader masqué, hero, couches, bento et items visibles.
- Build OK : `scripts/q.sh ygf2-build node scripts/build-site.mjs sites/yang-guo-fu-portfolio`.

## Reste (phase 3, agent captures puis finition)
- Shoot complet (desktop, 390, reduced, clavier) et lecture de `QA-<étape>.md` ; vérifier la galerie épinglée (4 photos de 645 px, 1000×1058 en tête) et le défilement clavier vers les liens de la piste.
- Marquee : le « Œ » de « BŒUF » semble se chevaucher avec le B (glyph de repli ?) à confirmer en capture ; ajuster `letter-spacing` ou la police si confirmé.
- Espacement vertical entre les lignes de la liste « empile » (légende sous le titre, ambiguë visuellement) : à regarder en capture.
- RAPPORT.md à rédiger (placeholders : aucun ; champs `null` : e-mail, GPS, réseaux, avis, histoire, équipe).
- Non fait volontairement : `pnpm index` (session mère), `gabarits/UTILISATION.md` (protégé : ajouter « affiche : makimono, yang-guo-fu »), correction du gabarit `affiche` (protégé) : deux défauts structurels notés dans `data/usage/test-3/lecons-proposees/yang-guo-fu.md`.

## Pièges
- Grille sans `minmax(0, …)` + `overflow: clip` : aucun scrollWidth mais h1 démesuré ; mesurer la largeur du h1.
- Défilement de test : molette (`page.mouse.wheel`), pas `scrollTo` (Lenis).
- Un script de clics réels sur 4 pages dépasse 120 s en avant-plan : le lancer par q.sh en fond.

# Phase 3 sur 3 (QA, 01/12/2026) : terminée
- Corrigé : contraste des légendes `small` de la liste « empile » (ink). Rebuild OK (`scripts/q.sh ygf3-build node scripts/build-site.mjs sites/yang-guo-fu-portfolio`). Prix, Œ du marquee, pages malatang et venir vérifiés par capture/mesure ciblée. RAPPORT.md écrit.
- Reste : `pnpm index`, commit/publication par la session mère.
