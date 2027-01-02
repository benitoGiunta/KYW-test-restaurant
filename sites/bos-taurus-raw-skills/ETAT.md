# ETAT · bos-taurus · raw-skills · fin de phase 3 (01/01/2027)

## Fait
- Harnais : skills du dossier copiées dans `~/.claude/skills/` ; socle D téléchargé (Refero @89174b8, design.md @326ec86, web-typography @5702729) dans `~/.claude/skills/`.
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels, choix **le mur de cubes signé** (`photos/16-vache-mur-signatures.jpg`, `22-salle-cave.jpg`).
- `DESIGN.md` (front matter design.md : couleurs, typo, espacements, composants) : principes, palette du lieu avec fichiers, deux voix (Cormorant 600 / Work Sans variable), composants R1 (Mur, Carreau, Arête, Inscription, Cube-prix), table photo → emplacement, R1 à R22 en Do's and Don'ts, « Outils raw-skills » (O1, O7, O9, O10, O12 retenus).
- `PLAN-SECTIONS.md` : sections des 5 pages, formes exclusives par page.
- Site Astro : `src/data.ts` (tout depuis donnees.json, normalisation œ / ’ / insécables / prix fr-BE), `layouts/Base.astro` (og, canonical, JSON-LD Restaurant, favicons, noindex, pied complet + `@kyw/footer`), `components/Carreau.astro`, pages accueil, carte (24 lignes, index collant, côtes à l'os en Cube-prix), maison (photo de l'objet en entier, provenances en nid d'abeilles), infos (numéro en très grand, seule occurrence ; plan stylisé SVG), 404.
- Polices auto-hébergées sous-ensemble latin (pyftsubset, venv du scratchpad) : 50,9 Ko. Motif `public/cubes.svg` généré par script ; `og.png` 1200 × 630 composé (PIL).
- Build OK (`scripts/q.sh bos-taurus-raw-skills-build node scripts/build-site.mjs sites/bos-taurus-raw-skills`) ; `verifier-livraison.mjs` : R19 complet.

## Fait en phase 2
- Skills Emil Kowalski (emilkowalski/skills @3ee2f06 : emil-design-eng, improve-animations, choreograph, fix-layout-shift) copiées dans `~/.claude/skills/` ; courbes `--ease-out` / `--ease-in-out` de emil-design-eng.
- `src/styles/mouvement.css` (importé par Base) + `src/scripts/mur.ts` (script Astro en fin de body) + script inline de tête (`html.motion` hors reduced motion, `html.arrivee-vt` à l'arrivée par transition, via `pagereveal`).
- **Entrée** (accueil, chargement direct) : le Carreau de tête se pose (clip-path d'un petit hexagone au cube entier, 760 ms, photo 1,1 → 1), puis l'Inscription se colle au mur (rotation −5° → 0, 560 ms, départ 200 ms). Pages intérieures : Inscription seule. Pas d'entrée après une transition de page.
- **Révélation au défilement liée à l'objet** : chaque Carreau non prioritaire (`data-revele`) s'ouvre comme un cube posé dans le mur (hexagone/losange qui s'agrandit, rect qui monte), une fois (IntersectionObserver) ; nid des provenances rempli alvéole par alvéole à rythme inégal.
- **Interaction signature « le mur se signe »** : sur chaque `.mur` nu, le cube du motif sous le pointeur s'éclaire (calage sur la grille isométrique 64 × 110,85 px) et laisse une traînée ; clic/toucher = cube signé qui reste (14 au plus, trait cuivre). Pas sur Inscription, Carreau, liens.
- **Transition de page à élément partagé** (MPA native, `@view-transition { navigation: auto }` sous no-preference) : `#titre` et `.carreau[data-tete]` morphent 560 ms (ease-in-out) ; en-tête fixe pendant la transition ; ancien titre sorti en 120 ms avant l'entrée du nouveau (180 ms) ; carreau en fondu enchaîné. Image par image vérifiée à 140 / 300 / 460 ms (figée par `getAnimations()` au `pagereveal`).
- **Survols** : 90 liens mesurés sur 5 pages, 0 sous 2 propriétés (boutons : clip-path en face de cube hexagonale + fond + flèche ; liens : couleur, épaisseur et décalage du soulignement + flèche ; logo : cube tourné de 60° + couleur ; index de carte : petit cube tourné). `:active` scale 0,97. Survols sous `(hover: hover) and (pointer: fine)`, focus clavier équivalent. Pied KYW non touché.
- **R16** : CTA d'en-tête passé en `bouton--filet` (contour crème) pour n'avoir qu'un bouton plein par écran (mesuré : ≤ 1 à 390, 768, 1440). Numéro géant : toujours une seule occurrence (infos). Restaurant à table, pas de commande : pas de CTA collant mobile (décision).
- **Mobile / R22** : carte à 390 débordait (scrollWidth 1162 : grille `1fr` élargie par l'index nowrap) → `minmax(0, 1fr)` ; images en attente de révélation (scale 1,12) élargissaient la page de 1 px → `.carreau { overflow: clip }`. scrollWidth = largeur sur les 5 pages à 390, 768, 1440.
- **R17** (390 × 844, accueil) : marque, image (123–426), h1 (425–534), CTA (640–695) dans le premier écran ; padding bas de la scène porté à 4,5 rem pour que le h2 suivant ne soit plus coupé au pli.
- **Reduced motion** : pas de `html.motion`, pas de view transition, durées à 0, couche de cubes masquée ; 0 élément caché mesuré.
- `og.png` quantifié (800 → 296 Ko). `verifier-livraison.mjs` contrôle aussi R21 (glyphes) et la présence de la transition + reduced motion. Build OK, R19 OK, 0 erreur console.

## Fait en phase 3
- QA, corrections (RAPPORT.md), CONTROLE.md, relecture R20, build final OK et R19 OK.
- Piège : un IntersectionObserver posé sur un élément fermé par clip-path ne se déclenche pas ; observer le parent.

## Reste
- `pnpm index` et commit (non faits, phase de test).

## Décisions
- Note Google non affichée (marquée « à confirmer » dans donnees.json, R14). Règles de maison du dossier (paiement, cuissons) non reprises : elles ne sont pas dans donnees.json.
- Pas de photo plein cadre : sources 1400 px (affichage max 930 px, R5) ; les photos passent dans des Carreaux hexagonaux.
- Une photo n'illustre un plat que si son sujet (photos/index.json) le montre : seules les croquettes ont une photo sur l'accueil ; burger et tagliata en texte.
- Horaires : une phrase (mêmes heures du mardi au samedi), pas de tableau (R15).
- Nom en texte HTML dans l'en-tête (aucun fichier logo disponible).
- Astro copie les JPG d'origine dans `_astro/` quand un composant lit `src.width` : les largeurs du srcset sont fixes (480 à 1360).
- Phase 2 : transition MPA native plutôt que ClientRouter d'Astro (aucun JS de routage, pas de rideau qui masque l'élément partagé) ; le CTA d'en-tête reste visible sur chaque page mais en contour.

## Publication (agent publication, 2027-01-01)
- Build de contrôle OK (`sites/bos-taurus-raw-skills` → `dist/bos-taurus/raw-skills/`), `scripts/index.mjs` OK.
- REVUE-2 PUBLIABLE (0 F0, 0 F1) : variante raw-skills publiée. Variantes non publiables : aucune.
- Reste : vérification locale (serve dist, grep kyw-footer) après push.
