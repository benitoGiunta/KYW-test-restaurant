# ETAT · don-dino · raw-skills · fin de phase 2 (27/12/2026)

## Fait (phase 1)
- `DIRECTION.md`, `DESIGN.md`, `PLAN-SECTIONS.md` ; direction « Le trait de l'enseigne » (logo `photos/13-logo-don-dino.png`).
- Pages : accueil, carte (115 plats, 12 rubriques `details`), maison, infos (numéro géant unique), 404 de marque ; données via `src/site.ts`.

## Fait (phase 2)
- **R10 mouvement** (fin de `src/styles/site.css`, bloc « Phase 2 ») :
  - entrée : le trait vert se trace depuis le bord gauche (stroke-dashoffset, `pathLength="1"`), le h1 monte, le filet rouge sort à droite, le paraphe se pose ; sur l'accueil, voile, chapeau, actions et adresse suivent (≤ 1,5 s au total) ;
  - révélation au défilement liée à l'objet : chaque h2 reçoit son trait puis son filet, chaque liste de lignes trace ses filets en cascade (`--i` posé par `Ligne.astro`), le filet de sortie des appels se tire (IntersectionObserver, une fois, script en fin de `Base.astro`) ; ouvrir une rubrique de la carte trace ses filets ;
  - interaction signature : la ligne survolée (ou touchée) s'allume, le trait vert court sur le filet rouge qui s'épaissit, le prix glisse et passe au vert ;
  - transition de page : `@view-transition { navigation: auto }` (cross-document, sans JS), `view-transition-name: titre-page` sur chaque h1 et `logo` sur le logo d'en-tête ; groupe 550 ms, ancien titre éteint en 200 ms avant l'arrivée du nouveau (pas de superposition) ; arrivée par transition = pas de seconde entrée du h1 (`pagereveal` → `html.vt`) ;
  - survols : tous les liens changent au moins 2 propriétés (mesuré : 95 liens sur 5 pages, 0 sous 2) ; pied du restaurant compris, pied KYW intact ; `:active` 0,97 sur les boutons ;
  - reduced motion : `html.motion` n'est jamais posé, transitions de page coupées (`navigation: none`) ; mesuré : 0 animation, h1 opacité 1, filets tous tracés.
- **R11** : filtre JS de la carte (champ masqué sans JS, état « n plats trouvés », état vide en rouge, rubriques sans résultat grisées dans l'index) ; une ancre d'index ouvre sa rubrique. Hauteur mobile de la carte à l'ouverture : 5 339 px (< 6 000).
- **R16** : sur l'accueil, le bouton d'en-tête passe en contour (la scène porte le seul bouton plein) ; pas de CTA collant mobile (restaurant à réservation, pas de commande).
- **R17** (390×844) : logo, image, CTA et h1 entier dans le premier écran sur accueil, carte, maison, infos ; 404 sans photo (voulu : page de service, logo + CTA présents).
- **R18** (1440) : h1 en haut à 169 (carte), 110 (maison), 272 (infos), 270 (404).
- **Correction structurelle** : `Photo.astro` passait la classe à `<img>` (Astro `Picture`), si bien que toutes les règles `.x img` étaient mortes et que les photos prenaient la hauteur de leur attribut (h1 de la page infos à 1 011 px). Classe passée par `pictureAttributes` + `img { height: auto }`.
- Paraphe : `transform-origin: 0 100%` (il ne mord plus la première lettre du titre, accueil et 404).
- Build OK (`scripts/q.sh dd-rs2-build node scripts/build-site.mjs sites/don-dino-raw-skills`) ; `node verifier-livraison.mjs ../../dist/don-dino/raw-skills` → R19 tenu (5 pages, polices 46 Ko) ; 0 erreur console ; aucun débordement horizontal à 390 et 1440.

## Reste (phase 3)
- Captures complètes (agent captures), dont la transition de page image par image : mes captures Playwright à 120 / 300 / 520 ms montrent l'ancienne page qui s'éteint puis la nouvelle en place, sans superposition, mais pas le glissement du titre (instants trop espacés).
- R20 relecture composant par composant, `CONTROLE.md` (tableau R1 à R20), contrastes R8 (paraphe vert sur photo).
- Page infos à 1440 : colonne de texte courte face à la photo (~150 px de vide au-dessus et au-dessous du h1) ; à juger sur capture.
- `pnpm index` : laissé à la session mère.

## Décisions et hypothèses
- Skills Emil Kowalski non téléchargées (copie vers `~/.claude/skills/` refusée en phase 1) : principes appliqués de mémoire (transform/opacity, sortie forte `cubic-bezier(.23,1,.32,1)`, bascule `cubic-bezier(.77,0,.175,1)` pour ce qui se déplace, interactions ≤ 250 ms, aucune boucle).
- Transitions de page en CSS natif (`@view-transition`) plutôt qu'avec le ClientRouter d'Astro : sans JS, et les navigateurs sans prise en charge font une navigation normale.
- Phase 1 : note Google, presse, desserts et boissons omis ; photo 09 sans nom ; h1 d'accueil sans copie du logo ; plan d'accès sans route numérotée.
