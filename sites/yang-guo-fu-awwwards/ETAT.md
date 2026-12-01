# ETAT : Yang Guo Fu, variante awwwards, phases 1 et 2 (construction-2 faite)

## Fait
- Concept (Quatre gestes, verbe Piocher), DESIGN.md (brief, trois concepts, Concept Card, système, checklist 1 à 18).
- Scaffold Astro, engine verbatim (engine.md, astro.md, lignes `// GL` retirées), tokens/engine.css, polices (2 woff2), favicon, `og.png` provisoire (capture de l'accueil).
- `src/data/site.ts` (données réelles uniquement, aucun placeholder fictif), 5 pages : `/`, `/carte/`, `/a-propos/`, `/reservation/`, 404. Pied KYW, noindex, JSON-LD Restaurant.
- Build passe (`scripts/q.sh build pnpm build:site sites/yang-guo-fu-awwwards`), `dist/yang-guo-fu/awwwards/` écrit. Mesures Playwright à 1440, 1280, 1024, 390 : pas de débordement, h1 et display à gauche ≥ gutter, CTA du hero visible à 1440×900.

## Fait en phase 2 (construction-2, 01/12/2026)
- Module pilote `src/motion/bol.ts` (geste en cours → compteur collant, barre, geste actif, densité de vapeur ; repos = vapeur du bol, pointeur), `setup.ts` (transition « le bouillon monte », 0,75 s / 0,8 s), `menu.ts` (menu plein écran téléphone).
- Reveals : titres en `data-split="lines"`, photos en `clip` (prop `reveal` de `Photo.astro`), intro légère du hero, titres intérieurs et « 0 g » en `data-intro`.
- Hovers par rôle sous `(hover: hover)` + `:focus-visible` + `:active` ; lien du pied KYW souligné au survol.
- Contraste : section gestes et menu sur l’accent `#ee6a35` (l’accent profond `#c4491f` ne porte plus de texte : 3,7:1).
- Favicon PNG 32 px et `apple-touch-icon` 180 px (depuis `favicon.svg`).
- Vérifié par Playwright (1440 et 390, réduit) : aucune erreur console ni requête échouée, scrollWidth = fenêtre sur les 5 pages, compteur « Choisir » au geste 3, 0 texte caché après défilement et en réduit, menu (aria-expanded, focus piégé, Échap, retour du focus), transition accueil vers carte OK.
- Build passe ; DESIGN.md § Mouvement et checklist 19 à 47.

## Fait en phase 3 (01/12/2026)
- Corrections axe, cibles, crédit photos, OG ; shoot accueil bridé propre (voir RAPPORT.md). Build passe. Reste : critique jury neuf (pas d'outil Agent), recapture des pages intérieures.

## Ancien reste (phase 3)
- Shoot complet (agent captures) puis lecture de report.json : `idleMotion` (vapeur, 1 808 px en 1,5 s mesurés), `noHoverChange`, `smallTargets`, contraste, LCP, clavier ; points 35, 36, 44, 45, 47.
- OG recomposée, RAPPORT.md, crédit « Photos : Yangguofu Namur » au colophon (toujours à ajouter).
- Pile des sinogrammes sans police CJK ; contrôle visuel des tuiles à 390.

## Pièges
- `planche.py` coupe le bas des captures téléphone : le bas du menu (Appeler, Commande en ligne) est bien là (capture ciblée).
- La vapeur doit garder `opacity: 0` en CSS (motion) : c’est le ticker qui l’écrit ; jamais de `transform` CSS sur `.volute`.

## Décisions et hypothèses
- Pas de loader, pas de GL (motivés dans la Concept Card).
- Page « Le malatang » (`/a-propos/`) à la place d'une histoire : l'histoire de la maison est inconnue ; mention honnête dans la page.
- Dimanche « à confirmer » ; aucune réservation en ligne : CTA `tel:` et lien client `online_order/` ; pas d'e-mail (celui de restaurants.json est personnel).
- Aucun avis, note, distinction, prix de boisson ou liste d'ingrédients affichés (inconnus).
- Prix du bol minimum 13,96 € = 400 g × 3,49 € (calcul, pas donnée du client).
- Les photos sont des visuels de marque, crédit « Photos : Yangguofu Namur » à ajouter au colophon en phase 2 (`credit` exporté de `lib/photos.ts`).
