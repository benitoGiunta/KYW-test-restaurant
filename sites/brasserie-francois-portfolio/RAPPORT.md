# RAPPORT — brasserie-francois-portfolio (phase 3 QA)

## QA
- Lu : planche accueil (desktop et mobile) et QA-build.md. Aucune erreur console, aucun débordement, axe 0 violation sur accueil et carte, 0 FAIL à l'audit.
- Corrigé : 3 meta descriptions trop longues (accueil, brunch, salle), toutes sous 160 caractères ; vérifié dans dist/ après rebuild.
- Non corrigé, faux positifs : « 404 » du shoot = réponse brute de serve.mjs (la vraie 404.html : 0 violation axe, capture ciblée) ; WARN robots/sitemap (sitemap-index.xml présent) ; phrases « répétées » = bandeau d'en-tête en deux copies.
- Build final : `pnpm build:site` passe (7 pages).

## Placeholders
Aucun placeholder de contenu. Illustratifs signalés : aperçus photo liés à 5 plats (alt vides), notes Petit Futé / Google à confirmer, geo null.

## Points ouverts
- gabarits/UTILISATION.md non mis à jour (gabarits/ interdit).
