# Rapport · Lunch Garden Jambes · variante raw-skills

## Livré
5 pages (accueil, carte, maison, infos, 404) dans `dist/lunch-garden/raw-skills/`. Build et `verifier-livraison.mjs` passent. Tableau R1 à R22 : `CONTROLE.md`.

## QA
- 0 erreur console, 0 débordement, 0 contraste sous AA, aucun texte sous 15 px.
- Plan de sections : motifs rendus conformes (PLAN-SECTIONS.md mis à jour).
- Photos : aucune agrandie, point focal vérifié sur capture.
- Ajouts : `twitter:card`. Reste le WARN robots.txt (site sous chemin de base, noindex) ; le sitemap est généré.
- Non refait en phase 3 : captures image par image de la transition (contrôlées en phase 2), mesure WPO.

## Ce qui manque, dit en formule client
- « Prix affichés sur place » pour les plats sans prix connu.
- Pas de réservation en ligne : « Sans réservation pour les familles » ; groupes dès 15 personnes par formulaire.

## Placeholders
Aucun contenu fictif dans les pages ; seule la mention « Maquette KYW, certaines données sont illustratives ».

## À savoir
- Rebuild à faire après le 03/01/2027 pour retirer le vol-au-vent de gibier ; les horaires de fête affichés (24, 25, 31 décembre, 1er janvier) sont passés à la date de build, à revoir avant mise en ligne réelle.
