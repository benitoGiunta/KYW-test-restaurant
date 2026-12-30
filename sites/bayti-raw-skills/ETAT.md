# Bayti · raw-skills · état après la phase 2 (30/12/2026)

## Fait en phase 1 (rappel)
- DIRECTION.md (objet directeur : le carreau vert émaillé, `photos/27-olives-fond-carrelage-vert.jpg`), DESIGN.md (lint design.md, tokens CSS, R1 à R22, 5 composants : carreau, joint/calepinage, photo posée, émail, mur), PLAN-SECTIONS.md.
- Pages : accueil, carte, maison, infos, 404 ; données de `donnees.json` via `src/data.js` ; 34 prix du comptoir sur la carte.
- Livraison : og:image 1200×630 (4), favicon svg/ico, apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices 51,6 Ko, `verifier-livraison.mjs`.

## Fait en phase 2
- **R19 réparé** : les 15 JPEG originaux ne sont plus émis dans `_astro/` (cause : `Pose.astro` lisait `img.width` sur l'import ; au build, tout accès à une propriété marque l'original comme référencé. Lecture sur `img.clone`). `dist/bayti/raw-skills/` passe de 21 à 12 Mo. `verifier-livraison.mjs` : « OK R19 ».
- **Mouvement R10** (`src/styles/mouvement.css`, `src/scripts/mouvement.js`, aucune dépendance) :
  - entrée « le Mur se carrelle » (accueil, 404) : photo qui se pose (scale 1,06 → 1), joints tracés de gauche à droite (clip-path), carreau du titre qui monte, lignes en cascade (560 à 780 ms) ; pages intérieures : la photo de tête se pose dans son carreau. CSS seul, aucune attente JS.
  - révélation au défilement liée à l'objet : dans chaque `.calepinage` de `main`, le joint est là d'abord et les carreaux s'y posent un à un (opacité, translate, scale ; vagues de 60 ms, plafond 7). États cachés seulement sous `html.motion` + `[data-pose]` posé par JS : sans JS ou en reduced motion, tout est visible.
  - interaction signature « la lumière glisse sur l'émail » : sous le pointeur fin, chaque carreau de calepinage s'incline (± 2,5°) et son reflet radial suit la main ; au clavier, le reflet s'allume au `:focus-within`.
  - transition de page à élément partagé : `@view-transition { navigation: auto }` (navigations entre documents, sans ClientRouter), `view-transition-name: titre-tete` sur le h1 de chaque page (560 ms), en-tête fixe (`entete`, sans animation) ; l'ancien titre sort (200 ms) avant que le nouveau entre (300 ms après 260 ms) : jamais deux titres lisibles ensemble.
  - survols : bouton (fond + joint en `box-shadow` + soulèvement + flèche), liens (épaisseur + décalage du soulignement + flèche, couleur kraft dans l'en-tête et le pied), index du comptoir (petit carreau qui pivote en losange). Mesure Playwright : 81 liens sur 4 pages, 0 sous 2 propriétés. Pied KYW non visé (`:is(main, .entete, .pied)`).
  - reduced motion : entrée, révélation, inclinaison et transition de page coupées (règle globale + `@view-transition` sous `no-preference` + pas de classe `motion`). Aucune boucle infinie.
- **R17 / R22 mesurés (Playwright, 390×844)** : accueil h1 414 → 644 px, CTA principal et image dans le premier écran ; aucun h1 coupé au pli sur les 5 pages ; carte : débordement 637 px corrigé (`.comptoir__corps` en `minmax(0, 1fr)`, index à `min-width: 0`) ; scrollWidth = largeur à 390, 768 et 1280 sur les 5 pages.
- **R16** : en-tête sticky avec « Bayti » en texte HTML et « Réserver » (reste visible en mobile, tient lieu de CTA collant ; Bayti n'est pas un restaurant de commande en ligne). Numéro en très grand une seule fois (infos).
- Build : `scripts/q.sh bayti-raw-skills-build node scripts/build-site.mjs sites/bayti-raw-skills` passe.

## Reste (phase 3)
- Captures complètes (agent captures) puis QA R1 à R22 et `CONTROLE.md` (tableau tenu / échec + preuve), relecture R20.
- Vérifier la transition de page image par image dans un vrai navigateur : les captures Playwright prises pendant la navigation montrent l'état final, pas les couches `::view-transition` (non concluant ici, aucune superposition vue).
- Carte à 1440 : au premier écran, le bas de la section « Menu 8 services » montre le joint vide tant que les carreaux ne sont pas posés (seuil 15 % par carreau) ; à juger sur capture, sinon poser d'office les carreaux déjà à moins de 120 px du bas de l'écran.
- `pnpm index` non lancé (régénère `dist/index.html` partagé) : à faire en fin de chaîne.

## Décisions et hypothèses
- Signature : « carreau qui se retourne » (prévu en phase 1) remplacé par « la lumière glisse sur l'émail » : un retournement cache le contenu d'une face (contraire à « tout le contenu reste visible ») ; le reflet sur la glaçure vient directement des photos 27 à 32.
- Pas de GSAP ni de bibliothèque : CSS + IntersectionObserver + view transitions natives (Chromium 126+, Safari 18.2+ ; ailleurs, navigation normale).
- Le carrelage vert est traité comme matière des photos, jamais affirmé comme « le comptoir » dans le texte. Note Google 4,9 seule ; « +150 avis » omis. Pas de statut ouvert/fermé.
- Photos : WebP seul via `<Image>`, 4 largeurs + native.
- `pnpm-lock.yaml` jamais commité.
