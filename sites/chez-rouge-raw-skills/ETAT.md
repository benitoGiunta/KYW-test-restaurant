# ETAT · Chez Rouge raw-skills · fin de phase 2 (30/12/2026)

## Fait en phase 1 (inchangé)
DIRECTION.md, DESIGN.md, PLAN-SECTIONS.md ; pages accueil, carte, maison, infos, 404 ; données lues depuis `donnees.json` ; livraison R19 (og 1200×630, favicons, canonical, JSON-LD, noindex, polices 39,9 Ko) ; `verifier-livraison.mjs`.

## Fait en phase 2
- **Mouvement R10** (détail dans DESIGN.md § Motion) :
  - entrée de l'accueil (façade qui se pose, texte en cascade, h1 sans fondu) ; entrée des pages intérieures et de la 404 (la photo ou l'assiette d'ouverture tombe sur la table) ;
  - révélation au défilement liée à l'objet : feuilles, assiettes, coupures, plan, photos et rubriques arrivent droites et se posent de biais (`src/scripts/mouvement.ts`, `data-pose` posé seulement sous le pli, `.posee` par IntersectionObserver, saut d'ancre géré) ; filet tracé sous les titres de rubrique ;
  - signature « prendre la feuille » : la feuille se redresse, se soulève et suit la souris ; l'assiette tourne ; `:focus-within` redresse la feuille au clavier ;
  - transition de page entre documents (`@view-transition`), h1 partagé (`view-transition-name: titre`), en-tête fixe, 550 ms, sans superposition (contrôlé sur 3 images à 120 / 300 / 480 ms, accueil → carte) ;
  - survols : 84/84 liens changent au moins 2 propriétés (mesure Playwright), pied du restaurant compris ; pied KYW intact.
  - reduced-motion : pas de `html.motion`, aucun `data-pose`, aucune animation, `@view-transition { navigation: none }` (mesuré).
- **R16** : bouton plein « Réserver une table » dans l'ouverture de chaque page (carte, maison, infos ajoutés) ; bouton d'en-tête en contour (secondaire) ; numéro en très grand une seule fois (infos) ; en-tête sticky au logo réel. Pas de CTA collant mobile (bistrot à réservation, pas de commande).
- **R17** (mesuré à 390×844) : logo, image et CTA dans le premier écran de chaque page, h1 entier (accueil : h1 517–657, CTA 770–818).
- **R18** : h1 des pages intérieures entre 208 et 313 px à 1440×900.
- **R22** : aucun débordement à 360, 390, 768, 1280 et 1440 sur les 5 pages.
- Build OK (`scripts/q.sh chez-rouge-raw-skills-build node scripts/build-site.mjs sites/chez-rouge-raw-skills`) ; `verifier-livraison.mjs` OK.

## Reste (phase 3)
- Contrôle section C complet (captures 1440 / 390 de chaque page par l'agent captures), CONTROLE.md R1 à R22, relecture R20.
- Vérifier sur captures : premier écran mobile de l'accueil (photo 58svh + h1 sur 3 lignes, CTA à 770 px : juste), rendu des feuilles « non posées » sur les captures pleine page (décalées de 2,5 rem et droites tant qu'elles ne sont pas entrées dans l'écran : si l'agent captures ne défile pas, elles paraissent droites).
- R15 : boissons développées à l'accueil ET sur la carte (noté en phase 1) : garder une seule version développée.
- Désormais 2 boutons « Réserver une table » sur l'accueil (héros + fin) : conforme (un par écran), à confirmer en relecture.
- `pnpm index` et publication : par la session de lot.

## Décisions et hypothèses (phase 2)
- Pas de GSAP ni de bibliothèque : CSS (keyframes, transitions sur `translate` / `rotate` / `scale`) + 50 lignes de TS vanilla ; aucune dépendance ajoutée.
- Transitions entre documents natives (pas d'Astro ClientRouter) : navigateurs sans support = navigation normale.
- Skills Emil Kowalski non téléchargées (refus du mode auto en phase 1) : principes appliqués de métier (courbes ease-out, durées 200–900 ms, entrées en cascade courtes, aucune animation sur une action répétée au clavier).
- Hypothèses d'en-tête : à 390 px, le bouton d'en-tête reste masqué (logo + 3 liens remplissent la largeur) ; le CTA mobile est celui de l'ouverture.
