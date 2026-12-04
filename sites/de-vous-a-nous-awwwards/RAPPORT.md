# RAPPORT : de-vous-a-nous · awwwards · phase 3 (QA)

## Corrections (vérifiées par shoot ciblé de l'accueil et audit)
- Contraste axe (2 nœuds `.doux` sur le pied sombre, 2,33:1) : `.pied .doux` prend `--c-salle-muted` (8,1:1). Axe : 0 violation.
- Texte masqué en réduit (`.curtain__mot`, rideau décoratif aria-hidden) : `#curtain` en `display: none` sous `prefers-reduced-motion`. `reduced.hiddenText` = 0, `moving` = false.
- Meta description de l'accueil ramenée sous 160 caractères.

## Résultat
- Build OK, audit : 0 FAIL, 7 WARN. Console 0 erreur, 0 requête échouée, 0 débordement.
- Poids : accueil ~742 Ko, JS 60 Ko gz, images 593 Ko au total, aucune police ttf/otf.

## WARN justifiés
- « Photos : De Vous à Nous. » répété : crédit imposé (page + colophon/pied). Horaires répétés sur la réservation : bloc d'aide + liste.
- « no sitemap » / « no robots.txt » : racine de QA temporaire ; `sitemap-index.xml` présent dans dist, noindex porté par le meta.
- Faux positifs connus : `skipLinkFirst: false`, cible « la page d'accueil » (404 brute de serve.mjs, sans le gabarit du site).

## Non fait
- Pas de critique jury indépendant (pas d'outil Agent) : aucun score donné. Pages histoire et réservation non capturées en planche (audit seulement).
- 404 : `.kyw-footer__note` 4,36:1 vient du paquet partagé `packages/kyw-footer` (non modifié).

## Placeholders
- Baseline « Cuisine française de chef » (neutre, d'après type_cuisine) ; 0 « lorem », « example.com », « TODO » détecté.
