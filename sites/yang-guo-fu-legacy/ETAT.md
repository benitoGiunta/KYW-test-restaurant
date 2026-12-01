# ETAT · Yang Guo Fu legacy · phase 1 (construction-1) · 2026-12-01

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.*`), approche conservée, deal/draw/scaffold/stamp, deux comps (`comp.md`), `DESIGN.md` (Picks, thème, composants, sur-utilisation 1 à 5).
- Contenu : `src/data/site.ts` (tout vient du dossier ; dimanche en `fill`). Pages : `/` (hero Counter, Malatang, Composer, Bouillons, Sauces, bande photo, Horaires) et `/contact/` (infos, horaires, carte Google en iframe, affiche). Pied index columns + KywFooter, noindex, Base.astro avec fonts Google (Yeseva One, Archivo, Archivo Narrow, Noto Serif SC par `text=`).
- Photos WebP dans `public/photos/` (01 hero, 02 crevettes non utilisée, 03 bande, 04 affiche en contact, 05 à 08 bouillons). Build `pnpm build:site sites/yang-guo-fu-legacy` OK (2 pages). sloplint src : 0 FAIL réel (FAIL 34 = faux positif, la règle est dans base.css), waivers 8 et 37.

## Reste (phases 2 et 3)
- Aucune capture ni QA navigateur faite : mise en page jamais vue en rendu (hero 1280 x 800, ticket de prix, glyphes, table à 375, grille 4 puis 2 puis 1).
- Nav : bandeau puis barre qui se rétracte, menu sous 60rem (aujourd'hui liens masqués par `nth-child`), jour courant dans les horaires, un seul reveal, barre de commande sticky (draw), états hover/active vérifiés.
- sloplint `--render`, `--kept`, revue du hero, gates judgées, RAPPORT.md, `pnpm index`, entrée de journal à compléter (Sweep).
- Photo 02 (crevettes) non placée ; photo 10 (sauce) et vignettes d'étapes non reprises.

## Décisions et hypothèses
- Thème Solstice dusk, accent = orange du logo (rgb 224 92 40 lu dans 09-logo.png) ; filtre sépia du scaffold retiré.
- `Commande en ligne` pointe vers https://yangguofubelgium.be/online_order/ (le lien d'origine était relatif) ; carte Google reprise de contact.php ; lien EN vers le site d'origine.
- Dimanche : non affiché comme fermé, slot `fill` (1 sur 2 permis). Pas de prix d'ingrédient ni de boisson, pas d'avis ni de réseaux (null au dossier).
- Deux lignes reformulées (gate 19) : tirets cadratins de l'intro du malatang remplacés par deux points et virgules ; « 3.49€ / 100g » devient « 3,49 € / 100 g ».
- Capture des comps non discriminante (c1 et c2 se lisent pareil sans polices) : choix c1 argumenté en texte.
