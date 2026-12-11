# ETAT.md : atelier-terroirs awwwards, phase 1 (construction-1)

## Fait
- DESIGN.md (brief, 3 concepts, Concept Card, système, checklist 1 à 18).
- Scaffold Astro, engine verbatim (sans GL), Base.astro, Header, Footer « Sel & Poivre », KywFooter, tokens, site.css.
- Contenu : `src/data/site.ts` + `plats.json` (32 plats de donnees.json, prix numériques), `src/lib/photos.ts` (15 photos du client).
- Pages : `/`, `/carte/`, `/a-propos/` (La maison), `/reservation/`, 404. `pnpm build:site` passe ; noindex et pied KYW présents.
- Mesures 1440, 1280, 1024, 390 : h1 et CTA dans la flottaison à 1280×720, `.display` left ≥ gutter, aucune requête en échec, pas de défilement horizontal.

## Reste
- Phase 2 : tour de moulin (signature), révélations `data-split` / `data-reveal` (toujours avec `data-intro` pour le hero), hovers (CTA, nav, index, lignes de carte, aperçu curseur), repos (graine du logo), transition de page ; `motion/setup.ts` est vide.
- Phase 3 : QA navigateur (planches, axe, clavier, reduced motion), OG composée, sélection, RAPPORT.md, points 42 à 63.
- Index (accueil) et carte : pas d'aperçu image au survol (aucune photo de plat).

## Décisions et hypothèses
- Pas de loader, pas de GL (voir Concept Card). Pas de page histoire : `/a-propos/` (« La maison ») car histoire, chef et équipe sont inconnus.
- Adresse Floreffe (BCE) ; horaires du site client ; « Spécialité à la trancheuse » omise (prix et contenu illisibles) ; photos de vins possiblement fournies par les domaines (à confirmer, crédit global « Photos : L’Atelier Terroirs »).
- Aucun contenu `placeholder: true`. Téléphone affiché 081 840 625 (+32 81 840 625). Accessibilité PMR des salles : reprise du site client.
- Les images de public/ : `og.png` est une capture du hero.
