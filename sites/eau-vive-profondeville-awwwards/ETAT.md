# ETAT : L'Eau Vive, variante awwwards, construction-1 (phase 1 sur 3)

## Fait
- DESIGN.md : brief, 3 concepts notés, choix « La ride », Concept Card, système, plan de composition, checklist (points 1 à 18).
- Scaffold Astro 5, engine copié de la variante atelier-de-bossime (identique au socle, sans GL), tokens.css et site.css propres, polices Zodiak et Switzer.
- Contenu src/data/site.ts (aucun placeholder, tout vient du dossier), photos src/lib/photos.ts (29 photos, alt par `sujet`).
- Pages : /, /carte/, /histoire/, /reservation/, 404 ; en-tête, pied composé + KywFooter ; JSON-LD Restaurant ; favicon SVG/PNG, apple-touch, OG composée.
- Build passe (`scripts/q.sh build pnpm build:site sites/eau-vive-profondeville-awwwards`), 5 pages. Vérifications rapides : aucune requête échouée, pas de scroll horizontal (1440 et 390), hero mesuré à 4 viewports.

## Reste (phases 2 et 3)
- Motion : transition « goutte » (clip-path circle depuis le clic), rides émises au clic, état de repos (anneau toutes les 6 s), hovers par rôles, révélations (data-reveal / data-split), aperçu rond au survol des plats de la carte, mur de ronds animé. `src/motion/setup.ts` est un stub.
- QA navigateur complète (shoot/audit/axe, LCP), contrôle du hero à 1280x720 (CTA à 727 px, 7 px sous la flottaison avant correctif `29svh`, à revérifier), « Details » point 9, RAPPORT.md, `pnpm index`, publication.
- Possibles retouches : vide sous le hero sur très grand écran, 404 sans loader.

## Décisions et pièges
- Pas de loader, pas de GL (justifié dans le DESIGN.md). Header en absolu (non sticky), menu mobile remplacé par une nav de trois liens.
- Contenus douteux non corrigés : carte du PDF (bloc Black Angus aux colonnes mélangées, lecture à confirmer), année de reprise (1992 ou 1994) non citée, parking inconnu, Gault&Millau non repris, avis non repris.
- Les chemins `/eau-vive-profondeville/awwwards/fonts/...` sont écrits en dur dans tokens.css.
