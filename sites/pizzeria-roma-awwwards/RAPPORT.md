# RAPPORT QA : Pizzeria Roma, awwwards (construction-3)

Self-score, non indépendant : pas d'outil Agent en session, aucun critique jury lancé ; la QA s'appuie sur les mesures de QA-build.md et sur une capture ciblée après correction.

## Corrections
- Cibles tactiles du pied (liens « Carte », « Histoire », « Réservation », adresse, téléphone, réseaux : 16 à 21 px de haut) : `display:inline-block`, `padding-block:.4rem`, `min-height:24px` (bloc « QA phase 3 » de `src/styles/site.css`). Vérifié : `smallTargets` vide sur l'accueil (desktop et mobile) et sur la 404 réelle.

## Mesures après rebuild (capture ciblée accueil + 404.html)
- 0 erreur console, 0 requête échouée, 0 violation axe (404 réelle : 0 ; la violation « color-contrast » de QA-build venait de la 404 brute de serve.mjs, faux positif connu).
- `reduced.hiddenText` 0, `moving` false ; `idleMotion` true ; `settledMs` 2287 ; LCP mobile accueil 960 ms, carte 1876 ms (< 2500) ; CLS 0 à 0,002.
- Audit : 0 FAIL ; WARN robots.txt et sitemap = racine de QA (meta noindex partout, robots du dépôt) ; WARN « phrase répétée » sur la réservation : horaires affichés dans la page et dans le pied commun, répétition voulue (information pratique), non corrigée.
- Meta robots présent sur toutes les pages ; aucun tiret cadratin ni demi-cadratin.

## Non fait
- Passes jury (critique neuf) : impossibles sans outil Agent. Scores ≥ 8 non prouvés.
- Pas d'OG régénérée ni de capture des pages histoire et réservation en phase 3 (couvertes par QA-build : carte seulement).

## Placeholders
Aucun élément marqué `placeholder: true` dans `src/data/site.ts` (grep vide) ; aucun lorem, example.com ou TODO. Données issues de donnees.json/dossier.md ; « Voir sur le plan » et liens réseaux viennent du dossier.
