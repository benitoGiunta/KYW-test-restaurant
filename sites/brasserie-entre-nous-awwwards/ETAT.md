# ETAT : Brasserie Entre Nous (awwwards), fin de la phase 1 (construction-1)

## Fait
- Concept « Entre nous » (deux voix face à face, interstice, verbe se pencher), Concept Card, système (palette, typo, grille, plan de composition), checklist 1 à 18 : `DESIGN.md`.
- Scaffold Astro 5 + engine verbatim (sans GL), tokens, `site.css`, `Base.astro` (head complet, JSON-LD Restaurant, noindex, KywFooter), `Header`, `Footer` (pied composition finale), `Photo`.
- Contenu : `src/data/site.ts`, `src/data/carte.json` (46 plats, 6 chapitres, prix numériques, poids et portions séparés).
- Pages statiques complètes : `/`, `/carte/`, `/a-propos/`, `/reservation/`, `404`. Favicon SVG, `og.png` (rendu du hero), robots, sitemap.
- Build OK (`scripts/q.sh build pnpm build:site sites/brasserie-entre-nous-awwwards`). Mesures Playwright à 1440x900, 1280x720, 1024x768, 390x844 : pas de débordement horizontal sur les 5 pages, `.display` jamais sous la gouttière, CTA du hero au-dessus de la flottaison.

## Reste (phases 2 et 3)
- Phase 2 : `src/motion/setup.ts` est un stub. Construire la signature « se pencher » (axe `wdth` d'Archivo piloté par la distance à l'axe, un pilote, idle de respiration), le rideau de transition (`#curtain`, `.curtain__nom`), les révélations (`data-split`, `data-reveal` pas encore posés sur les pages), hovers (déjà en CSS pour `.btn`, `.nav-lien`, `.mur`). Prévoir que les mots du hero ne dépassent pas l'axe quand wdth monte (repos 90 %, ENTRE mesure ~632 px de large à 1440).
- Phase 3 : QA navigateur complète, axe, vitals, clavier, jury, détails 7 vers 8 (point 9 de la checklist), points 42 à 63, DESIGN.md à compléter.
- Photos : une seule image de banque d'images ; les pages sont composées pour tenir sans autre photo. En ajouter via `photos.mjs` seulement si la revue le demande, créditée et marquée.

## Décisions
- Pas de loader, pas de GL (voir Théâtre). Pas de menu burger : trois liens en ligne suffisent à 390 px.
- Horaires du site, adresse Rue des Carmes 83 (RAPPORT.md).
- Tons de section : `papier` (horaires, services, coordonnées) et `email` (bandeau de réservation).
- Pièges : un `.display` en capitales affiche « 9 H » : `.voix__big` et `.band__tel` repassent en bas de casse.
