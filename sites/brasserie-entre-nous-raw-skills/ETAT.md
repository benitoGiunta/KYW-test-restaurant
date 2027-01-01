# ETAT · brasserie-entre-nous-raw-skills · construction-2 (phase 2 sur 3), 01/01/2027

## Fait (phase 1)
- `DIRECTION.md`, `DESIGN.md`, `PLAN-SECTIONS.md` ; objet directeur : la vignette de carte manuscrite (`carte-img/le-coin-du-boucher.png`).
- Pages accueil, carte, maison, infos, 404 ; faits limités à `donnees.json` ; polices 58,4 Ko ; og ×4, favicon, apple-touch-icon ; 45/45 prix (R12).

## Fait (phase 2)
- **Mouvement R10** (`src/styles/mouvement.css`, `src/scripts/mouvement.js`, tableau de chorégraphie dans `DESIGN.md` § Mouvement signé) :
  - entrée : h1 qui se pose, trait de feutre qui s'écrit, action qui suit, photo d'accueil qui recule (CSS, état final = repos) ;
  - révélation liée à l'objet : les points de suite de chaque vignette se tracent à l'entrée à l'écran (écarts décroissants) ; sauces écrites une à une ; repli au défilement rapide (une vignette sautée est écrite aussi) ;
  - signature : survol (souris) ou toucher (doigt) d'une ligne de carte = cercle de feutre autour du prix + points rouges (carte et vignette de l'accueil, `data-entourer`) ;
  - transition de page cross-document (`@view-transition`) avec élément partagé `titre-page` sur chaque h1, 550 ms, ancien titre éteint avant l'allumage du nouveau ; en-tête nommé (immobile) ; arrivée par VT = pas de 2e entrée du h1 (`pagereveal` → `html.par-vt`) ;
  - survols : 5 pages contrôlées par script, 0 lien sous 2 propriétés ou sans propriété de forme (pied KYW exclu et intact).
- **États** : index collant de la carte qui marque la rubrique lue (`aria-current`) et la recentre ; cercle au toucher (un seul à la fois).
- **Reduced motion** : 0 animation (`getAnimations()`), pas de `html.motion`, h1 opaque, points de suite tracés ; `@view-transition` seulement sous `no-preference`.
- **Mobile** : h1 intérieurs `min(3rem, 10.6vw)` sous 40 rem (le souligné insécable débordait : carte 428 px, infos 413 px) ; index collant à 5 rem (collé à l'en-tête de 81 px). À 390×844, accueil : en-tête (marque) 0-81, h1 472-620, CTA 644-698, image en fond : R17 tenu. Aucun débordement à 390, 768, 1280 sur les 5 pages.
- Restaurant de réservation (pas de commande) : pas de CTA collant mobile (R16).
- Build OK (`scripts/q.sh brasserie-entre-nous-raw-skills-build node scripts/build-site.mjs sites/brasserie-entre-nous-raw-skills`) ; `verifier-livraison.mjs` : OK R19 ; 0 erreur console.
- Contrôle ciblé : script `/tmp/claude-0/s/391675288253/scratchpad/ben-raw2-controle.mjs` (survols, h1, 390, tap, VT, reduced) et `ben-raw2-deborde.mjs` (largeurs) ; scratchpad non durable.

## Reste (phase 3)
- Contrôle C complet après les captures de l'agent « captures » : R3 (vides du premier écran 1440), R4 (h1 accueil 135 px, le plus gros ?), R5 naturalWidth, R8 contrastes, R9 fonds, R11 hauteur mobile de la carte, R20 relecture, R22 recadrages ; `CONTROLE.md`.
- Vérifier à l'œil la transition accueil → carte image par image (captures à 120 et 320 ms lisibles : ancienne page en fondu, nouvelle page nette, pas de double texte).
- `index aria-current` vide tant que la première rubrique n'atteint pas la bande centrale (normal en haut de page).

## Décisions et hypothèses
- Phase 1 : voir `DESIGN.md` et `DIRECTION.md` (aucune photo du lieu, R7 typographique + une photo d'illustration marquée ; adresse et horaires du site officiel ; Kalam plutôt que Caveat pour le poids).
- Phase 2 : skills Emil Kowalski téléchargées @3ee2f06 dans `~/.claude/skills/` (emil-design-eng, choreograph, improve-animations, fix-layout-shift) ; courbes reprises telles quelles. Transition de page native (cross-document), sans ClientRouter ni dépendance.
- Le lien de la page en cours garde l'état actif ; son survol n'ajoute que le soulèvement (faux positif « survol faible » évité par un soulèvement + épaississement).
