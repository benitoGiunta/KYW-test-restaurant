# ETAT : Pizza Mania awwwards, fin de phase 1
## Fait
Brief, 3 concepts, DESIGN.md (Concept Card, système, checklist 1 à 18), site.ts (40 pizzas + reste de la carte), moteur copié de sanga, tokens, site.css, Header, Footer, 5 pages (`/`, `/carte/`, `/a-propos/`, `/reservation/`, 404), favicon, og.png, apple-touch. Build OK (`scripts/q.sh build pnpm build:site sites/pizza-mania-florennes-awwwards`), mesures hero faites aux 4 viewports, pas de débordement horizontal.
## Reste (phases 2 et 3)
Signature : aperçu des ingrédients au curseur sur l'index, vignettes au toucher ; hovers et repos (respiration du 40) ; reveals SplitText ; menu téléphone (la nav tient aujourd'hui sur une 2e ligne) ; QA navigateur (jury, axe, Lighthouse), 404 vérifiée sous base, OG à refaire proprement, pied, `RAPPORT.md` final, `pnpm index`.
## Décisions
Aucun loader ni GL (concept typographique, pas de photo). Pas de photo de stock. Page `/reservation/` = « Commander » (pas de réservation de table). `.hero__40` a sa propre taille ; `.pied__tel` aussi (téléphone 12 caractères).
