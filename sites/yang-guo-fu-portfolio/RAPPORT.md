# RAPPORT : yang-guo-fu / portfolio (phase 3, QA, 01/12/2026)

## QA
- Source : QA-build.md (shoot complet par l'agent captures), planche d'accueil lue ; captures ciblées refaites après correction.
- Audit : FAIL 0, WARN 2 (robots.txt, sitemap : faux positifs sous `base`). Console 0 erreur, 0 requête en échec, pas de débordement horizontal (1440 et 390, 4 pages), CLS ≤ 0,005, 60 fps.
- Corrigé : axe `color-contrast` sur les légendes `small` des items « empile » (crème sur vert 3,78:1) : couleur `--ink` (base.css). Vérifié en navigateur : `rgb(21, 17, 15)` sur fond vert.
- Vérifié sans défaut : prix « 3,49 € » complet en fin de course de la signature (1440 et 390 ; le « 3 » absent d'une capture mobile était un état intermédiaire du scrub) ; « BŒUF » du marquee et des cartes lisible (le doute d'ETAT.md est levé) ; pages malatang et venir : mention maquette présente, scrollWidth = largeur de fenêtre, h1 visible.
- Non corrigé : axe sur la 404 de `shoot.mjs` (réponse brute du serveur statique, hors site) ; 47 `contrastNeedsReview` d'accueil (texte sur images/aplats, non tranchables automatiquement).

## Placeholders
Aucun. Champs `null` (non prouvés par le dossier, rien rendu) : e-mail, GPS, réseaux sociaux, avis, histoire, équipe.

## Points ouverts
- `pnpm index` et publication : session mère. Gabarit `affiche` et `gabarits/UTILISATION.md` (protégés) : voir lecons-proposees.
