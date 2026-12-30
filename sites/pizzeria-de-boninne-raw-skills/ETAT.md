# ETAT — pizzeria-de-boninne · raw-skills · construction phase 3 (30/12/2026)

## Fait (phase 1)
- Skills du harnais + Refero, web-typography, DESIGN.md (lint 0/0, export CSS).
- `DIRECTION.md` (objet directeur : médaillon central de `photos/05-logo.png`), `DESIGN.md`, `PLAN-SECTIONS.md`.
- Pages : accueil, carte (86 lignes, 10 familles `<details>`, index collant, filtre), maison, infos (numéro géant unique), 404 de marque. Ornements = découpes réelles du logo, og.png 1200×630, favicons.

## Fait (phase 2)
- Skills Emil Kowalski (emilkowalski/skills @ 3ee2f06 : emil-design-eng, improve-animations, choreograph, fix-layout-shift) copiées dans `~/.claude/skills/`.
- **R10, mouvement** dans `src/styles/mouvement.css` (détail dans DESIGN.md › Motion) :
  - entrée de l'accueil : médaillon qui tourne d'une part (−45° → 0), rinceaux qui se déploient, h1 en trois segments ;
  - révélation au défilement des Parts (CSS scroll-driven), huit valeurs de la maison posées l'une après l'autre (timeline `--huit`) ;
  - signature de la carte : part tomate de la roue qui vise la famille survolée ou focalisée, mini-roue de l'index collant qui avance de 45° par famille lue, puce active en or ; les ancres ouvrent la famille ; `<details>` animés (`::details-content`) ;
  - transition de page cross-document, éléments partagés `titre` (h1 de toutes les pages) et `medaillon` (accueil ↔ carte), en-tête fixe, 520 ms, titres successifs, jamais superposés (vérifié image par image).
  - Le script `pagereveal` (en tête) pose `html.vt` : pas de séquence d'entrée pendant une transition.
  - Tout est coupé sous `prefers-reduced-motion` (règle globale de site.css + `@view-transition` sous `no-preference`). Aucune boucle infinie.
- **Survols** : 101 liens testés à 1440 (Playwright, getComputedStyle), 0 à moins de 2 propriétés (logo, puces d'index, lien de la page courante corrigés). Pression `scale(0.97)` sur les boutons.
- **R16** : CTA d'en-tête et du pied en bouton cerclé (`bouton--fantome`, « Appeler » / « Réserver une table ») : un seul bouton plein par écran. En-tête sticky avec le logo réel, donc CTA collant en mobile aussi. Numéro géant seulement sur infos.
- **R17** : à 390×844, la marque, la photo et le CTA sont dans le premier écran de l'accueil (CTA bas 524 px, pli 795 px au-dessus de la barre basse). Aucun h1 n'est coupé, sur aucune page.
- **R22, correction** : le composant Médaillon écrivait `--d` en style en ligne, ce qui écrasait les tailles responsives (débordements 390 : carte 465, infos 402, 404 432). Il écrit maintenant `--d-defaut`. La grille « Crée ta pizza » passe en `minmax(0, 1fr)` en mobile. Résultat : 0 débordement à 390, 768 et 1280 sur les 5 pages. Le bureau 1440 n'a pas changé (tailles identiques).
- **R19** : `verifier-livraison.mjs` contrôle aussi les dimensions réelles d'og.png (1200×630). OK, polices 45 Ko.
- Build OK : `scripts/q.sh pizzeria-de-boninne-raw-skills-build node scripts/build-site.mjs sites/pizzeria-de-boninne-raw-skills`.

## Fait (phase 3)
- QA R1 à R22 (`CONTROLE.md`), corrections, `RAPPORT.md`, build et contrôle de livraison OK.

## Reste
- Publication et `pnpm index` (hors de cette passe).
- Facultatif : remesurer LCP et axe après les corrections ; photos réelles du client.

## Décisions et hypothèses
- Carte publiée = carte sur place ; les tarifs à emporter ne sont pas affichés.
- Aucune photo libre ajoutée. « Depuis 12 ans » en constante `ANS`. Aucun avis, aucune note, aucun statut ouvert/fermé.
- Le CTA d'en-tête dit « Appeler » (réserver ou commander par téléphone : restaurant de commande), avec un texte accessible complet.
- Pas de `pnpm index`, pas de push ni de publication dans cette phase.
