# RAPPORT : oh-happy-food / portfolio (QA, 30/11/2026)

## Build
`scripts/build-site.mjs sites/oh-happy-food-portfolio` : exit 0, 7 pages, sitemap créé. Sortie : `dist/oh-happy-food/portfolio/`.

## QA : constats de QA-build.md et suites
- Audit : 0 FAIL ; 2 WARN (robots.txt, sitemap) = faux positifs connus sous `base`.
- Home et ateliers : 0 erreur console, 0 requête en échec, 0 violation axe, CLS 0, pas de débordement, FPS 60.
- « 404 » du QA-build (violation color-contrast, cible de 20 px) : réponse brute de `serve.mjs`, pas la vraie page. Vraie `404.html` mesurée en mobile 390 : h1 « Page arrachée », 0 débordement, 0 cible < 24 px, 0 erreur console.
- Lien d'évitement « non en premier » : faux positif connu.
- LCP mobile 3,7 s sous throttling (hero img) : non corrigé ; page de 2,1 Mo dont 1,95 Mo d'images.

## Corrections faites
1. Pied de page : le `<footer>` du site imbriquait celui du composant KYW (axe `landmark-no-duplicate-contentinfo`) ; il devient `<section aria-labelledby>`. Vérifié sur la 404 : axe 1 violation avant, 0 après.
2. Survol « collé » sur tactile : `.cell:hover` sous `@media (hover: hover)` (focus-visible conservé).

## Placeholders
`src/data/site.ts` : aucun élément `placeholder: true` (menus, équipe, photos, e-mail à `false`). À confirmer avec Gwen : e-mail de contact (gwen.evrard@gmail.com vs gwen@ohhappyfood.be sur le site actuel), baseline, partenaires, prix « à demander ». Mention « Maquette KYW, certaines données sont illustratives » présente.

## Points ouverts
- Poids des images du hero (`srcset`) et LCP mobile.
- Contraste du vert #2f6b2c sur papier : 43 à 55 éléments « à vérifier » par axe, 0 violation confirmée.
- 2 cibles de survol sans changement visible sur la home.
- `gabarits/UTILISATION.md` (cahier : oh-happy-food) : session mère.
