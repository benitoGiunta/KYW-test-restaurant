# RAPPORT : brasserie-le-bovesse / portfolio (QA, construction phase 3)

## QA
- Captures et audit (agent captures, QA-build.md) : 0 erreur console, 0 violation axe sur accueil et carte, 0 FAIL audit (8 WARN : phrase répétée « Horaires du jour… » = bloc de pied de page, pas de robots.txt/sitemap sous base = faux positifs connus).
- 404 : la violation `color-contrast` et la cible 128×20 de QA-build viennent de la 404 brute de `serve.mjs` (faux positif documenté). Sur `/404.html` réelle : 0 violation axe.
- Corrigé : défilement/élargissement horizontal en émulation mobile (scrollWidth 396 carte/terrasse, 401 histoire à 390). Cause : débordement transitoire au chargement (calques fixes, rotations) qui élargissait la fenêtre de mise en page et restait. Correctifs dans `src/styles/base.css` (≤ 767 px) : `html { overflow-x: hidden }`, et la nav fixe centrée par `left/right + width: fit-content + margin-inline: auto` (au lieu de `left: 50%` + `translate`). Vérifié : scrollWidth = 390 sur les 7 pages (carte capturée en mobile : en-tête, nav basse centrée, aucun décalage).
- Non corrigé, volontaire : survol « sans changement » du lien d'évitement (faux positif), cibles couvertes au survol des objets du hero (voulu).
- Build final : `scripts/build-site.mjs` OK (7 pages), `pnpm index` OK.

## Placeholders
- Avis d'exemple (marqués illustratifs) faute d'avis réel.
- Coordonnées GPS (milieu de rue), horaires non recoupés (site officiel 9 h à minuit ; autres sources divergent).
- À emporter : modalités inconnues, aucun CTA de commande.
- Photos 02, 03, 04, 07, 08 : clients, vignettes d'ambiance sans légende nominative.
- `gabarits/UTILISATION.md` non mis à jour (gabarits/ interdit) : guinguette | brasserie-le-bovesse.

## Leçons structurelles
- Voir data/usage/test-4/lecons-proposees/brasserie-le-bovesse.md.
