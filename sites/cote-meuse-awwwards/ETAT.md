# ETAT, Côté Meuse awwwards (fin phase 1)
## Fait
Concept « Trois ponts » et DESIGN.md (brief, 3 concepts, Concept Card, système, checklist 1 à 18) ; `site.ts` ; 5 pages (accueil, carte, histoire, réservation, 404) en mise en page statique ; Base, Header, Footer, Photo ; moteur copié (bayti) ; polices Cabinet Grotesk + Switzer ; favicon, OG provisoire ; build OK, hero mesuré à 4 viewports (CTA dans la flottaison).
## Reste (phases 2 et 3)
Jauge des ponts (signature), révélations et `data-split`, hover, état de repos, transition finale ; QA navigateur complète (mobile 390, tablette), axe, LCP ; OG recomposée par og.mjs ; points 42 à 63 de la checklist ; RAPPORT.md final ; `pnpm index` non lancé en phase 1.
## Décisions
Pas de loader ni de GL ; ponts = `.tone-jour|teck|cale` redéfinissant `--c-*` ; menu mobile sans overlay (3 liens visibles) ; pas de prix à l'unité ; formulaire `mailto:` seulement ; `.hero__titre` sur une ligne en desktop, deux lignes en mobile.
## Pièges
`@font-face` en `/cote-meuse/awwwards/fonts/…` ; ne pas ajouter `padding: X 0` sur `.wrap` ; serveur de contrôle arrêté.
