# RAPPORT : pizza-mania-florennes-portfolio (phase 3, QA, 11/12/2026)

Gabarit : Affiche. Build final : OK (5 pages, `scripts/build-site.mjs`).
Note : `QA-build.md` (agent « captures ») était absent ; QA ciblée faite directement (script Playwright maison, axe-core, audit.mjs, captures fenêtre).

## Résultats
- 5 pages x 2 largeurs (1440, 390) : aucun débordement horizontal, aucune erreur console, aucune réponse >= 400, aucune image cassée, 1 h1, `lang="fr"`, `noindex, nofollow`, mention Maquette KYW et pied KYW présents, aucun tiret cadratin.
- `audit.mjs` : 0 FAIL, 6 WARN (phrase des horaires répétée en-tête/pied ; robots.txt/sitemap sous `base` : faux positifs connus). Page la plus lourde ~186 Ko.
- Clics réels d'en-tête en 1440 (après intro ~4 s) : accueil, carte, avis, commander naviguent ; lien Takeaway non couvert.
- Bas de page : bande « À table ! », colonnes, mention maquette, logo KYW visibles (accueil, /carte/, 390).

## Corrections de cette passe
1. axe `aria-prohibited-attr` (SplitText posait un aria-label sur p/div) : `aria: 'none'` dans `src/engine/reveal.ts`.
2. axe `landmark-no-duplicate-contentinfo` : le pied du site passe de `<footer>` à `<div class="footer">` (seul `kyw-footer` reste contentinfo).
3. axe `color-contrast` des `.lead` (crème sur vert 3,78 ; encre sur rouge 4,29) : `.lead` en graisse 700 (texte large, seuil 3:1).
4. Légende de la signature : « La Mania, la signature de la maison » (était « la pizza la Mania… »).
Vérifié : axe rejoué sur accueil, /commander/, /avis/ en 390 (plus que l'item ci-dessous), build refait.

## Point ouvert (accepté)
- axe `color-contrast` sur la liste « Ça s'empile » : items pas encore allumés à opacité 0,32 (état transitoire du scrub, allumés à 100 % au passage). Choix d'art direction ; en reduced motion tous les items sont à 100 %.

## Placeholders
- Définition humoristique du nom « Pizza Mania » (`definition`, placeholder: true).
- Ordre et regroupement des pizzas « del mondo » dans la bande ; plat signature en 5 couches dessiné en SVG (couches tirées de la carte, prix 15 €).
- Pas de photos (seul le logo existe), pas d'e-mail, d'histoire, d'équipe, de note Google : non affichés. Avis : 4 extraits Takeaway réels.
- Le reste vient du dossier (carte 75 lignes, horaires, adresse, BCE).

## Leçons structurelles
Voir `data/usage/test-4/lecons-proposees/pizza-mania-florennes.md` (mode figé, `agents/` non modifié).
