# ETAT · le-ponti-2 raw-skills · fin de phase 3 (construction-3, 01/01/2027)

## Fait en phase 1 (voir DIRECTION.md, DESIGN.md, PLAN-SECTIONS.md)
Direction « Les trois arches » (pont du logo), composants Arche / Tablier / Travée / Clé, 5 pages (accueil, carte, maison, infos, 404), R19 par `verifier-livraison.mjs`, 99/99 prix.

## Fait en phase 2
- Skills Emil Kowalski (commit 3ee2f06) copiées dans `~/.claude/skills/` : emil-design-eng, improve-animations, choreograph, fix-layout-shift (courbes et règles appliquées ; timeline dans DESIGN.md § Mouvement).
- **R10** (`src/styles/site.css` § Phase 2, `src/scripts/mouvement.ts`) :
  - entrée : les arches de la scène se lèvent (clip-path) en vague 0 / 120 / 240 ms, photo qui se pose, double trait tracé ; arche de tête des pages intérieures idem (`arche--entree`, posé par `prioritaire`) ; h1 immobile ;
  - révélation au défilement : Tablier (trait or tracé + arches qui descendent), Arches, travées, piles du menu, espaces (observation du parent, voir Pièges) ;
  - signature « l'arche s'ouvre » : cintre surbaissé → plein cintre + clé de voûte or qui descend (signatures, duo, photos de tête, travées), pointeur fin seulement ;
  - transition de page à élément partagé : `@view-transition` + `view-transition-name: titre` sur chaque h1, 550 ms, aucune double exposition (vérifié : `pagereveal.viewTransition` = true, image à 120 ms propre) ;
  - survols à 2 propriétés : boutons, liens, nav (lève + arche bordeaux, page courante comprise), logo, pied restaurant (soulignement qui descend + couleur), index, filtre. Pied KYW intact.
- **États et interactions** : en-tête « défilé » (ombre ; sur l'accueil le bouton Réserver passe de contour à plein après la scène → un seul bouton plein par écran, R16) ; presse scale(.97) ; carte : filtre (R11, > 60 lignes ; état vide, Effacer, `aria-live`), index qui suit la lecture (lien actif, défilement horizontal en mobile), clic d'index qui ouvre la rubrique, rubriques en hauteur mesurée (`interpolate-size`).
- **Mobile R17** : accueil réordonné photo → h1 → trait → CTA (`display: contents` sur `.scene__pont`) : à 390×844 photo 132-496, h1 bas 582, CTA bas 640.
- **Finitions** : h1 infos réduit (94 px) pour que le numéro (115 px) reste le seul effet > 100 px de la page (R8) ; maison : h1 bas 478 px à 1440×900 (R18) ; DESIGN.md (pierre = fond d'élément, section Mouvement) et PLAN-SECTIONS.md (plus de fond « pierre ») corrigés.
- **Contrôles faits** (scripts du scratchpad, serveur arrêté) : build exit 0 ; `verifier-livraison.mjs` R19 complet (polices 44,7 Ko) ; `scrollWidth` = largeur et aucun élément hors bord à 390, 768, 1280, 1440 sur les 5 pages ; 0 glyphe d'icône Unicode ; reduced motion : 0 animation, 0 élément caché, pas de reveal ; sans JS : 0 élément caché, filtre absent ; 0 erreur console ; filtre « gorgonzola » → 4 plats, « zzzz » → état vide, Effacer → 99/99.

## Fait en phase 3 (construction-3)
QA terminée : CONTROLE.md (R1 à R22, R20) et RAPPORT.md écrits. Corrections : horaires mobiles, plan d'accès, titre d'appel, répétitions (R15), débordements à 360, `sizes` des photos recadrées, hauteur des arches (R3). Build final et verifier-livraison passent.

## Reste
Rien de bloquant. Contraste du pied partagé sur la 404 (paquet @kyw/footer, hors site).

## Pièges
- `img.decode()` sur une image `lazy` hors écran ne se résout jamais : passer `loading='eager'` avant.
- Chromium ignore une cible IntersectionObserver coupée par son propre `clip-path` : `mouvement.ts` observe le parent (ou le SVG du Tablier) ; ne pas « simplifier » en observant la cible.
- Le survol de la nav sur la page courante ne change que `transform` + couleur de bordure du `::after` : un contrôleur qui ne lit que l'opacité du `::after` compte 1 propriété (faux positif).
- Le serveur de contrôle a tourné sur le port 4871 (arrêté par `kill <PID>`).

## Décisions et hypothèses
- Restaurant de réservation (pas de commande) : pas de CTA collant mobile ; le bouton Réserver de l'en-tête collant en tient lieu.
- Pas de Lenis ni GSAP : CSS + un module TS d'environ 110 lignes (aucune dépendance ajoutée).
- Aucun commit (mode test) ; `pnpm-lock.yaml` non touché ; rien modifié dans agents/.
