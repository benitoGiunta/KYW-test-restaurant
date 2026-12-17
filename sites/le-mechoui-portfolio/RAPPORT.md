# RAPPORT le-mechoui · portfolio (QA construction-3, 17/12/2026)

## QA
- Build : `pnpm build:site sites/le-mechoui-portfolio` passe (5 pages). Captures et audit : agent « captures » (QA-build.md) : 0 erreur console, 0 requête en échec, CLS <= 0,005, LCP mobile <= 1,1 s, 0 FAIL audit, aucun piège clavier.
- Corrigé : contraste des `cite` des avis (4,21 -> encre, > 4,5) ; note du pied KYW sur la 404 (4,36 -> #3f4c51 sur #F3F2EF) ; théière du manifeste qui touchait le titre en mobile (déplacée en coin, vérifiée par capture 390 px : plus de recouvrement).
- Non corrigé, assumé : `robots.txt` en `Disallow: /` (maquette noindex, voulu) donc pas de sitemap référencé ; phrase « Horaires à confirmer… » répétée (en-tête de marquee + pied) : WARN sans gravité ; skip-link pas en premier arrêt de tabulation selon l'audit (présent dans Base.astro, non retesté faute de budget).
- Non vérifié : 320/360 px, reduced motion mobile, `contrastNeedsReview` axe (26 accueil, 14 carte).

## Placeholders
- Horaires : « à confirmer » (accueil, pied, commander, marquee).
- Fixe : numéro relevé resto.be / Yelp, marqué « à confirmer ».
- Aucune photo de plat : cartes-plats illustrées au trait (objets SVG).
- Données illustratives signalées par la mention « Maquette KYW ».
