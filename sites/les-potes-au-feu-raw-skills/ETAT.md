# ETAT · les-potes-au-feu · raw-skills · fin de phase 2 (01/01/2027)

## Fait en phase 1 (rappel)
Direction « les assiettes de couleur » (objet directeur `25-plat-boeuf-confit-michelin.jpg`), DIRECTION.md, DESIGN.md (lint design.md OK, tokens exportés), PLAN-SECTIONS.md, 4 pages + 404 statiques, pied restaurant + `@kyw/footer`, R19/R21 vérifiés par `verifier-livraison.mjs`.

## Fait en phase 2
- Skills Emil Kowalski (emil-design-eng, improve-animations, choreograph, fix-layout-shift @ 3ee2f06) dans `~/.claude/skills/` ; courbes reprises : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` ; survols sous `(hover: hover) and (pointer: fine)` ; `:active` à `scale(.97)` ; décalages non uniformes ; jamais `scale(0)`.
- `src/styles/mouvement.css` + `src/scripts/service.js` (vanilla, aucune dépendance) ; classe `html.motion` posée dans `<head>` seulement si `prefers-reduced-motion: no-preference`.
- **R10 mouvement signé** :
  - séquence d'entrée (accueil) : l'assiette rouge est « servie » (glisse de la droite en tournant, sans fondu pour ne pas retarder le LCP), puis étiquette, h1, chapeau, actions décalés (250 / 340 / 520 / 640 ms), puis trait doré tracé. Pages intérieures : assiette de tête servie, traits d'ouverture tracés ; carte : les 4 assiettes du menu servies une à une (nouvel élément `.ouverture__assiettes`, décoratif, `aria-hidden`).
  - révélation au défilement liée à l'objet : `.a-servir` → `.servi` (IntersectionObserver, une fois) : assiettes qui arrivent en tournant (70°), traits qui se tracent, marlis qui pivotent, lignes du menu / horaires / frise qui montent ; décalage `70 ms × rang + 14 ms × rang²`. Rien n'est caché si l'élément est déjà à l'écran au chargement, ni sans JS.
  - interaction signature « tourner l'assiette » : l'assiette du héros suit le pointeur (±9°, lissée rAF) ; au survol, les assiettes de la rangée, des signatures et du duo tournent de -24° (angle du trait de l'assiette 25), montent et reçoivent le trait doré (`::after`) ; lignes du menu : la petite assiette tourne. Mobile : dans les rangées horizontales, chaque assiette tourne en passant (`animation-timeline: view(inline)`, CSS seul).
  - transition de page à élément partagé (`@view-transition { navigation: auto }`, cross-document) : `view-transition-name: titre` sur le h1, `assiette-tete` sur l'assiette de tête (accueil → duo des Potes → salle d'infos → 404), en-tête fixe ; 560 ms ; ancien titre effacé en 160 ms avant l'arrivée du nouveau (220 ms) ; racine : sortie 180 ms puis entrée à 160 ms ; canevas `html` en ardoise pour éviter un éclair crème. Vérifié image par image (120 / 260 / 420 ms) : aucune superposition de textes.
  - survols : mesure Playwright sur tous les liens de l'en-tête, du contenu et du pied restaurant (84 liens, 5 pages) : 0 lien à moins de 2 propriétés changées (nav : soulignement + montée, aussi sur la page courante ; logo : rotation + échelle ; liens de texte : épaisseur + décalage + couleur). Pied KYW non touché.
  - reduced-motion : tout coupé (règle globale + blocs `no-preference`, pas de VT) ; mesure : 0 élément caché dans `main` après défilement.
- **R16 états** : un seul bouton plein par écran : le « Réserver » de l'en-tête passe en contour quand un bouton « Réserver » de la page est visible (IntersectionObserver), redevient plein sinon ; ombre de l'en-tête collant au défilement. Numéro en très grand : une seule fois (infos). Pas de CTA collant mobile (restaurant à réservation, pas de commande) : le CTA de l'en-tête collant est toujours dans l'écran.
- **Mesures (1440×900, 390×844, 768, 1280)** : h1 112 px sur les 4 pages (404 : 56 px, affiche-l) ; h1 intérieurs à 219–311 px du haut (R18 < 500) ; aucun débordement horizontal à 390 / 768 / 1280 ; à 390×844 : logo (bas 69 px), CTA d'en-tête (bas 60 px), h1 entier (bas 687 px accueil, 303–559 ailleurs), image du héros dès 65 px (accueil), 429 px (Potes), 450 px (infos) ; carte : pas de photo en tête (R5, pas de héros photo sur deux pages), les 4 assiettes du menu servent d'image d'objet.
- Finitions : trait doré du héros déplacé (ne barre plus « Voir le menu ») ; « à Namur » insécable dans le h1.
- Build OK ; `verifier-livraison.mjs` : OK R19/R21 (polices 52,3 Ko).

## Reste (phase 3)
- `CONTROLE.md` : tableau R1–R22 (tenu / échec + preuve) et relecture R20 sur les captures complètes de l'agent « captures ».
- À regarder sur ces captures : rangée d'assiettes à 390 (rotation au défilement horizontal), duo de portraits en mobile (chevauchement), tableau horaire à 390, lisibilité du h1 sur l'assiette entre 960 et 1200 px, R22 390 → 800 → 390.
- `pnpm index` non lancé (session mère).

## Décisions et hypothèses (phase 2)
- Pas de GSAP ni de bibliothèque : CSS (keyframes, transitions, scroll-driven) + 60 lignes de JS.
- Transition de page cross-document native (Chrome/Edge ; les autres navigateurs naviguent sans transition, contenu intact).
- L'assiette du héros n'est pas animée en opacité (LCP) ; seules translation et rotation.
- Voir aussi les décisions de phase 1 (note Google non affichée, frise 2019 / 2020 / 2026, Jost variable unique, plan d'accès abstrait).
