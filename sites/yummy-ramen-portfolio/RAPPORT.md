# RAPPORT yummy-ramen / portfolio (QA, phase 3)

## QA
- Build final : OK (6 pages, `dist/yummy-ramen/portfolio/`). Audit : 0 FAIL, 4 WARN connus (faux positifs sitemap/robots sous base ; horaires répétés Venir + pied, voulu).
- Planches lues : accueil et 404 (QA-build). Accueil : hero, carte, menus, galerie, Venir, pied KYW visibles, aucun défaut visuel.
- « 404 » axe color-contrast (QA-build) : faux positif, c'est la 404 brute de `serve.mjs`. Vérifiée sur `/yummy-ramen/portfolio/404.html` (capture ciblée) : 0 violation axe serious, 0 erreur.
- Corrigé : lien `.link` dont le survol ne changeait que la couleur (colorOnly x2 sur « Voir toute la carte ») : épaisseur du soulignement 1 px à 2 px au survol (`src/styles/base.css`), présente dans le CSS buildé.
- Non corrigé, voulu : « La carte » sans changement au survol sur la page carte (lien de la page courante).
- LCP mobile carte 2064 ms, accueil 1184 ms : acceptable ; hero 1000 px agrandi, léger flou connu (seule photo de qualité).

## Placeholders
- Photos illustratives (gyozas, tempura, yakitori : légendes « photo illustrative »).
- Horaires du site actuel, affichés « à confirmer » ; état ouvert/fermé calculé dessus.
- Plan schématique sans repère local ; e-mail `null` ; Uber Eats et TGTG sans lien ; avis Fanny (Takeaway, 04/10/2026) tiré du dossier.

## Points ouverts
- Correction du survol vérifiée par lecture du CSS buildé, pas par un nouveau shoot (shoot > 2 min).

## Leçons structurelles
- Voir data/usage/test-3/lecons-proposees/yummy-ramen.md.
