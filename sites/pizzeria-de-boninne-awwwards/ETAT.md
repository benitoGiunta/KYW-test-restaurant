# ETAT construction-1 : pizzeria-de-boninne, awwwards (30/11/2026)
## Fait
Brief, 3 concepts, Concept Card, système (DESIGN.md) ; scaffold Astro, engine verbatim (sans GL), polices Zodiak + Switzer ; `site.ts` et `carte.ts` (86 plats réels générés depuis donnees.json) ; pages `/`, `/carte/`, `/histoire/`, `/reservation/`, 404 en mise en page statique ; `scripts/q.sh build` passe (5 pages) ; mesures Playwright 1440, 1280, 1024, 390 : aucun débordement horizontal, h1 et CTA du hero dans le viewport, `.display` à gauche >= gutter, aucune requête en échec.
## Reste (phases 2 et 3)
Mouvement : arche qui s'ouvre et grandit, braise du pied qui palpite, transitions (curtain brique), `setupMotion` vide ; `data-split`/`data-reveal` posés seulement sur h1 et média du hero ; aperçu au curseur sur la carte ; `public/og.png` (og.mjs) ; QA navigateur, axe, audit, RAPPORT.md, points 42 à 63 de la checklist ; sitemap/robots à vérifier ; `pnpm index` et publication hors de cette phase.
## Décisions et hypothèses
Loader non, GL non. Pas de section équipe, d'avis ni d'e-mail (inconnus). Une seule photo (probable stock) recadrée en trois cadrages, créditée « illustrative ». « 12 ans » vient du site actuel : constante `ANNEES`. Prix de la carte sur place ; emporter et livraison (PDF non transcrits) non vérifiés. Facebook : seul réseau connu. Terrasse non mentionnée (à confirmer). Nom du restaurant masqué visuellement sous 30 rem dans l'en-tête (arche seule, nom en `aria-label`).
## Pièges
`scripts/q.sh` obligatoire même pour font.mjs ; un script Playwright maison sans argument de chemin a écrit dans `undefined/` (supprimé).
