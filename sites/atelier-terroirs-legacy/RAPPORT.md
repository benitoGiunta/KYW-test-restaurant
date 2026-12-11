# L’Atelier Terroirs · variante legacy · 2026-12-11

## QA phase 3
- Build : OK (9 pages, noindex et pied KYW sur toutes), `pnpm index` passé.
- Corrigé : prix des tuiles (« 24 € », « 29 € ») coupés sur deux lignes à 375 px : `white-space: nowrap` + taille réduite sous 480 px (vérifié par capture ciblée à 375).
- Corrigé : contraste du pied KYW (axe color-contrast sur 404, 4,36:1) : surcharge `#3f4c51` dans `page.css` (non revérifié par axe).
- Contrôle Playwright à 320/375/1280 sur 8 pages : 0 débordement horizontal, 0 bouton replié, 0 prix coupé.
- Non fait faute de budget : sweep sloplint complet, finish review en sous-agent, entrée `.hallmark/log.json`, 72 cases DESIGN.md. WARN d’audit non traités (og:image, twitter:card, saut h1 vers h3 sur salles et partenaires-vignerons, robots.txt, sitemap).
- Lien d’évitement présent en premier dans le body ; `skipLinkFirst false` jugé faux positif, non vérifié.

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Couverts 1 à 20 | réservation | sans source | capacité réelle |
| État ouvert/fermé | horaires | absent (coupures inconnues) | horaires de service réels |
| Photographies | salles, événements | illustratives | photos du client |
