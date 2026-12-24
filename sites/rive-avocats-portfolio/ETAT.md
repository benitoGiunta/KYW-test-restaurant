# ETAT : rive-avocats portfolio (phase 1 sur 3, 2026-12-24)

## Fait
- Gabarit d02 copié et adapté (src/data/site.ts réécrit, toutes les pages), 14 pages, build OK dans
  dist/rive-avocats/portfolio/. Liens et assets internes vérifiés, noindex et mention maquette partout.
- DESIGN.md, ligne dans data/avocats/UTILISATION-gabarits.md.

## Reste
- Phase 2 : mouvement ; vérifier la découpe des phrases (lib/phrase.ts) sur les nouvelles phrases, surtout les longues ;
  og.jpg à revoir à l'œil.
- Phase 3 : QA navigateur (mobile 390 : en-tête avec symbole + nom, rangée d'équipe, arches à initiales, photo de Namur
  en arche verticale), audit, grep déontologie §9, RAPPORT.md, commit.
- Grep §9 : les seules occurrences restantes sont des encodages d'URL (%20) sur contact.

## Décisions et hypothèses
- Site du cabinet Rive Avocats (et non d'une page personnelle de Rosalie Dognies).
- Aucun barreau prouvé : « avocate » seul. Pas de numéro général : lignes Richir et Velle.
- Lisa Signore listée (page Richir), sans fiche ; composition de l'équipe à confirmer par le cabinet.
- Gribomont en initiales (deux photos différentes sur le site) ; photo duo non légendée non utilisée.
- BCE 1013654255 attribué à Rosalie Dognies seulement ; aucun tarif, TVA non citée.
- Phrases « je » : formulations d'interface des situations listées par le cabinet (à faire valider).
- Formulaire sans envoi (mailto), mise en garde exacte de la déontologie §4.
- Vue aérienne de Namur : photo du site actuel, auteur non indiqué.
