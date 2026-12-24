# ETAT · paermentier-avocate-legacy (fin phase 1, 2026-12-24)

## Fait
- AUDIT.md, DESIGN.md, comp.md, tokens (marque), toutes les pages (/, /mentions/, 404), contenu dans src/data/site.ts, police auto-hébergée, favicon, og.jpg (recadrage de la comp c2), build OK vers dist/paermentier-avocate/legacy/, noindex et mention KYW sur les 3 pages.

## Reste (phase 2 et 3)
- Rendu navigateur : sloplint --render (--url), captures 375 / 1280 / 1440 / 1920, contraste et pli à confirmer (le stamp les annonce d'après le calcul).
- Vérifier : nav à 375 (ordre noms / ancres / téléphone), téléphone et hero dans le premier écran mobile, esperluette et marges des aplats en grand écran.
- Motion (au plus un reveal), états des contrôles, hero-review et finish-review, RAPPORT.md, refaire og.jpg depuis la page réelle.
- Sloplint statique après correction non relancé ; WARN 49 (nom en nav), F15 (gaps) et NOTE 58 (h1 = les deux noms et les années) à traiter ou justifier.

## Décisions et hypothèses
- Thème « brand » : turquoise et prune du site actuel ; pas de deal.
- Le mot « spécialisée » est retiré ; aucun barreau écrit (non prouvé par source officielle).
- Aline Comps gardée à Malonne (présentée par le site) ; son siège de La Bruyère ne figure que dans les mentions (BCE). Présence à vérifier avec le cabinet.
- Ne pas écrire « association ».
