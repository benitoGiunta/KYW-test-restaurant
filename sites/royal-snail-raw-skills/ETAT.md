# ETAT — royal-snail-raw-skills · phase 2 sur 3 (30/12/2026)

## Fait en phase 1
- Skills du harnais et socle D installés ; `DIRECTION.md` (choix **L'Oculus**, photo 03-table-salle.jpg) ; `DESIGN.md` (lint 0 erreur, export `src/styles/tokens.css`, 4 composants R1 : Oculus, Arc d'embrasure, Lunette, Mur percé ; R1–R22 ; outils O2, O6, O7, O8, O12) ; `PLAN-SECTIONS.md`.
- Pages accueil, carte, la-table, infos, 404 ; polices woff2 50,8 Ko ; og 1200×630, favicons, JSON-LD, canonical, noindex ; `verifier-livraison.mjs`.

## Fait en phase 2
- **R10 mouvement** (`src/styles/motion.css` + script inline en fin de `src/layouts/Base.astro`, détail dans DESIGN.md § Motion) :
  entrée en iris de l'oculus + texte décalé ; révélation au défilement (`[data-iris]`, `[data-monte]`, arc qui s'élargit, une fois par IntersectionObserver) ;
  signature « regarder par l'ouverture » (photo qui glisse dans l'oculus selon pointeur et défilement) ;
  transition de page cross-document `@view-transition` avec élément partagé `oculus` (600 ms, racine sortie 220 ms puis entrée dès 200 ms, en-tête fixe) ; arrivée par transition = pas d'iris en double (`pagereveal` → `html.vt-arrivee`).
- **Survols** : 70 liens mesurés sur 4 pages, 0 lien sous 2 propriétés (Playwright, getComputedStyle avant/après). Pied KYW non touché. Nav : page courante soulignée 1 px, survol 2 px + montée.
- **Reduced motion** : 0 animation, 0 élément caché sur 4 pages. **Sans JS** : rien n'est masqué (les 17 animations CSS d'entrée finissent visibles).
- **R17** à 390×844 : accueil = logo + nav, oculus 144–378, h1 bas 598, CTA « Réserver une table » bas 800 (< 844) ; pages intérieures : h1 ≤ 609, CTA d'en-tête toujours visible.
- **R4** : h1 accueil 90,7 px à 1440 (réduit de 126 px pour ne plus passer sur l'embrasure noire, illisible).
- **R22** : scrollWidth = largeur à 390/768/1280 sur les 5 pages et 390 → 800 → 390. Seul « dépassement » : `.citation__trou` (la-table), volontairement coupé par `overflow: hidden` de la section.
- Build OK ; `verifier-livraison.mjs` : OK R19. Numéro en grand une seule fois (infos), inchangé.

## Reste (phase 3)
- Contrôle section C complet et `CONTROLE.md` (R1–R22 tenu/échec + preuves), relecture R20 sur les captures de l'agent « captures ».
- Vérifier sur captures : transition de page image par image (Chromium seulement ; Firefox/Safari anciens = navigation normale), révélations bien déclenchées par le défilement du shoot.
- `pnpm index` laissé à la session mère.

## Décisions et hypothèses
- Restaurant gastronomique (réservation, pas de commande) : pas de CTA collant mobile ; le bouton « Réserver » de l'en-tête sticky en tient lieu.
- Transition sans Astro ClientRouter (aucun JS de routage) : `@view-transition` natif, placé sous `prefers-reduced-motion: no-preference`.
- Phase 1 : adresse n° 23, aucune note d'avis, Michelin en citation sans étoile, stratégie R7 typographique, fallback WebP.

## Pièges
- La photo d'un oculus porte une animation CSS `recul` en `backwards` (pas `both`) : sinon l'animation finie écrase la transform posée par JS.
- Mesures : `/tmp/…/rs2-mesure.mjs` (scratchpad, non commité) importe serve/launch de `.claude/skills/jury/scripts/`.
