# ETAT · bergerie-lives · raw-skills · fin de phase 2 (30/12/2026)

## Fait en phase 1
- DIRECTION.md (direction **la verrière**, objet `05-veranda-salon.jpg`), DESIGN.md, PLAN-SECTIONS.md.
- Paquet Astro, `src/data.ts` (tout depuis donnees.json), `Base.astro` (méta, OG, JSON-LD, en-tête sticky, pied du domaine + KywFooter), `Travee.astro`, `site.css`.
- Pages : accueil, sejourner, recevoir, esprit, infos, 404. Polices 42,5 Ko, favicon, apple-touch-icon, robots.txt.

## Fait en phase 2
- **R10, mouvement signé** (CSS + un script Astro de ~40 lignes dans `Base.astro`, tout sous `prefers-reduced-motion: no-preference`) :
  - séquence d'entrée : la photo de tête se pose (scale 1,06 → 1, 1,4 s), les meneaux « poussent » (épaisseur `--m` de 0 à `--meneau`, propriété enregistrée par `@property`), puis surtitre, chapeau et actions montent en cascade (0,35 / 0,5 / 0,65 s). Le h1 n'est jamais masqué (LCP).
  - révélation au défilement liée à l'objet : chaque vitre d'une travée s'éclaire de gauche à droite (masque répété par vitre, `--vitre` 0 → 100 %, 1,1 s) ; classe `.a-voir` posée par JS seulement sur les travées sous le pli (sans JS : rien de masqué, vérifié).
  - interaction signature : au survol (pointeur fin), la vitre sous le curseur s'éclaire, les autres passent dans l'ombre (`.travee__lueur`, `--i` écrit seulement au changement de vitre). Mesure : vitres voisines −33 %, vitre survolée +9 %.
  - transition de page : `@view-transition { navigation: auto }`, élément partagé `view-transition-name: verriere` sur la travée de tête (560 ms), en-tête fixe (`entete`), texte de l'accueil nommé (`scene-texte`) pour ne pas passer sous la photo pendant la transition ; racine : sortie 220 ms, entrée 380 ms décalée de 160 ms.
  - survols : ≥ 2 propriétés sur tous les liens (mesuré : logo 2, nav 3, boutons 2 à 5, liens 5, téléphone 3) ; logo d'en-tête (pignon qui se lève + couleur), téléphone (translation), boutons (pignon par clip-path + fond) ; `:active` des boutons ; focus des boutons en contour intérieur (le clip-path masquait le contour extérieur).
  - reduced motion : 0 animation, aucun `.a-voir`, `view-transition-name: none`, lueur coupée (vérifié).
- **R16** : le CTA d'en-tête se masque (opacité, sans décalage de mise en page) tant qu'un appel principal de la page ou du pied est à l'écran → un seul CTA plein par premier écran sur les 6 pages (mesuré 390 et 1440). Numéro en très grand une seule fois (infos). Lieu sans commande : pas de CTA collant mobile.
- **R17** (390×844, mesuré) : accueil titre sorti du chevauchement de la photo (photo 3:2, CTA à 791 px) ; 404 vitre réduite (CTA à 652 px). Toutes les pages : marque, image (ou plan sur infos) et CTA dans le premier écran, aucun h1 coupé, `scrollWidth` = 390.
- **R8** : h1 de L'esprit plafonné à 96 px (l'année « 2017 » porte seule l'effet > 100 px).
- **R19** : og.png recomposée en Cormorant/Figtree par capture Playwright (façade à travers la verrière, 1200×630). `verifier-livraison.mjs` : OK (code 0).
- Photos inutilisées `18-table-fleurs.jpg` et `20-plan-de-table-roues.jpg` retirées de `src/assets`.
- Build : `scripts/q.sh bergerie-lives-raw-skills-build node scripts/build-site.mjs sites/bergerie-lives-raw-skills` OK. Aucune erreur console.

## Reste (phase 3)
- Shoot complet par l'agent captures, puis QA : contrastes, R3, R4, R5 (rapport naturalWidth / affichage), clavier.
- CONTROLE.md (tableau R1–R20 avec preuves, relecture R20).
- DESIGN.md : `npx @google/design.md lint` / `export` non lancés (socle D non installé, refusé en mode auto en phase 1) ; y ajouter la section mouvement ci-dessus.
- og.png pèse 638 Ko (PNG photo) : envisager une quantification si un contrôle le demande.

## Décisions et hypothèses
- Lieu requalifié : pas un restaurant. Pas de page carte ; deux pages d'offre (Séjourner, Recevoir). R11/R12 sans objet.
- Aucune donnée « à confirmer » affichée. Horaires null → « Accueil et visites sur demande, par téléphone ou par e-mail ».
- JSON-LD `@type: ["Restaurant", "BedAndBreakfast"]` (Restaurant exigé par R19 du harnais).
- `<Image format="avif">` au lieu de `<Picture>` ; ne jamais lire `src.width` dans un composant (copie du JPEG original dans dist).
- Skills Emil Kowalski non téléchargées (téléchargements refusés en mode auto en phase 1) : principes appliqués de mémoire (courbes de sortie, durées < 600 ms pour l'interface, transform/opacity seulement, aucune boucle infinie, pas de tween de `letter-spacing`).
- La révélation n'échelonne pas les vitres une à une (un seul masque répété) : toutes s'éclairent ensemble, choix assumé.
