# ETAT : Yang Guo Fu, variante awwwards, phase 1 (construction-1)

## Fait
- Concept (Quatre gestes, verbe Piocher), DESIGN.md (brief, trois concepts, Concept Card, système, checklist 1 à 18).
- Scaffold Astro, engine verbatim (engine.md, astro.md, lignes `// GL` retirées), tokens/engine.css, polices (2 woff2), favicon, `og.png` provisoire (capture de l'accueil).
- `src/data/site.ts` (données réelles uniquement, aucun placeholder fictif), 5 pages : `/`, `/carte/`, `/a-propos/`, `/reservation/`, 404. Pied KYW, noindex, JSON-LD Restaurant.
- Build passe (`scripts/q.sh build pnpm build:site sites/yang-guo-fu-awwwards`), `dist/yang-guo-fu/awwwards/` écrit. Mesures Playwright à 1440, 1280, 1024, 390 : pas de débordement, h1 et display à gauche ≥ gutter, CTA du hero visible à 1440×900.

## Reste (phases 2 et 3)
- Animations : intro du hero (`data-intro`), narration collante des gestes, reveals (pour l'instant `data-split`/`data-reveal` cachent le texte tant qu'aucun défilement ne les déclenche), hovers avancés, curseur, transition de page, repos.
- QA navigateur complète (captures lazy blanches en `fullPage` : normal, à vérifier au défilement), axe, clavier, LCP, RAPPORT.md, OG recomposée.
- Vérifier la pile des sinogrammes sur machines sans police CJK ; contrôle visuel des tuiles et du mur à 390.

## Décisions et hypothèses
- Pas de loader, pas de GL (motivés dans la Concept Card).
- Page « Le malatang » (`/a-propos/`) à la place d'une histoire : l'histoire de la maison est inconnue ; mention honnête dans la page.
- Dimanche « à confirmer » ; aucune réservation en ligne : CTA `tel:` et lien client `online_order/` ; pas d'e-mail (celui de restaurants.json est personnel).
- Aucun avis, note, distinction, prix de boisson ou liste d'ingrédients affichés (inconnus).
- Prix du bol minimum 13,96 € = 400 g × 3,49 € (calcul, pas donnée du client).
- Les photos sont des visuels de marque, crédit « Photos : Yangguofu Namur » à ajouter au colophon en phase 2 (`credit` exporté de `lib/photos.ts`).
