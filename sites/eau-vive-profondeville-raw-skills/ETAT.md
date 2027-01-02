# ETAT · eau-vive-profondeville-raw-skills · fin de phase 3 (02/01/2027)

## Fait en phase 1 (voir git log)
Direction (déversoir en gradins, `06-cascade.jpg`), DESIGN.md, PLAN-SECTIONS.md, 5 pages statiques, composants Gradins / Lame d'eau / Bief / Niveaux, `verifier-livraison.mjs` (R19) branché au build.

## Fait en phase 2
- **Logo** : `00-logo-blanc.webp` du dossier est le logo d'une AUTRE marque (« My Groom Service », lu à l'image). Retiré de l'en-tête et de l'og.jpg. En-tête = nom « L'Eau Vive » en Instrument Serif (R16 : « sinon le nom en texte »). Fichier supprimé de `src/assets/`.
- **og.jpg** recomposé 1200×630 par Playwright (cascade + nom en Instrument Serif + bande de gradins), script hors dépôt.
- **Mouvement (R10)**, bloc « Phase 2 · mouvement » en fin de `src/styles/site.css` + script inline dans `Base.astro` (courbes Emil Kowalski `--ease-out` 0.23,1,0.32,1 / `--ease-in-out`) :
  - entrée : photo qui se pose (scale 1,07 → 1), seuil (`.scene__lame`) qui monte, surtitre / h1 / texte + CTA en cascade 0,35–0,65 s ; pages intérieures : photo du bief + texte ;
  - révélation au défilement liée à l'objet : chaque `.gradins--haut` dessine ses marches une à une (keyframes de clip-path `ev-gradins`, `ev-gradins-inverse`), les Niveaux montent marche après marche, l'échelle de crue (maison) trace ses repères ; IntersectionObserver une fois (`.est-vu`), états cachés seulement sous `html.motion` ;
  - interaction signature : **l'eau monte dans la marche** (Niveaux, accueil et carte) : au survol (pointeur fin) la lame striée remplit la marche et la marche se lève ; au premier passage, la crue monte puis redescend au repère (10 %) ;
  - transition de page à élément partagé : View Transitions entre documents (`@view-transition { navigation: auto }`), h1 nommé `titre-page` (groupe 0,6 s ; ancien titre sorti en 0,22 s, nouveau entré à 0,28 s : pas de superposition lisible), en-tête fixe `entete` ; `pagereveal` pose `html.vt` (le h1 ne rejoue pas son entrée), `pageswap` retire le nom d'un titre hors écran. Vérifié : `pagereveal.viewTransition` présent à 1440 et 390 ;
  - survols : ≥ 2 propriétés sur tous les liens hors pied KYW (mesure Playwright : 0 lien faible sur les 5 pages) ; `:active` scale 0,97 sur les boutons.
  - reduced-motion : pas de `html.motion`, 0 animation, pas de nom de VT (mesuré).
- **R16** : un seul bouton plein par écran (mesuré 390 / 768 / 1440 sur les 5 pages) : sur l'accueil le « Réserver » d'en-tête reste au trait tant que le CTA du héros est visible (IO → `.est-plein`) ; sur la 404, réservations au trait, « Retour à l'accueil » plein.
- **R17** : à 390×844, marque + image + CTA dans le premier écran sur les 4 pages (404 sans image, voulu), h1 entiers au-dessus du pli.
- Héros accueil : le voile ne couvrait pas la photo (photo positionnée peinte au-dessus) → `.scene__voile { position: relative }` + ombre de texte : texte lisible sur la cascade.
- En-tête mobile 97 px : `--h-entete` (4,2rem / 6,05rem) règle l'index collant de la carte (était caché sous l'en-tête), `scroll-padding-top` et `scroll-margin-top`.
- R22 : aucun débordement horizontal à 390 / 768 / 1440. R21 : 0 glyphe d'icône Unicode dans dist.
- Build OK : « [R19] livraison complète : 5 pages, polices 40 Ko ».

## Fait en phase 3
- QA complète : CONTROLE.md (R1 à R22), RAPPORT.md (corrections, manques). Build final OK.

## Reste
- Rien de bloquant. Logo réel à obtenir. Contraste du pied KYW sur la 404 (paquet partagé).
- Socle D non téléchargé hormis Emil Kowalski (skills copiées dans `~/.claude/skills/`) ; DESIGN.md non passé au lint.

## Pièges
- Jamais de `grid-template-columns` en style en ligne : il écrase la règle mobile.

## Décisions
- Pas de CTA collant mobile : restaurant gastronomique à réservation, pas de commande (le « Réserver » d'en-tête est sticky).
- Mouvement tout en CSS + script inline (aucune dépendance) ; textes jamais cachés à l'opacité hors séquence d'entrée CSS, qui se joue aussi sans JS.

## Publication (02/01/2027)
- Build de contrôle OK (`scripts/build-site.mjs`, noindex et pied KYW présents) ; `scripts/index.mjs` OK : la ligne du restaurant pointe vers `eau-vive-profondeville/raw-skills/`.
- dist/index.html de la branche portait des marqueurs de conflit (`<<<<<<< Updated upstream`) : la régénération les supprime et est committée avec ce lot.
- Restent hors lot (modifications d'autres sessions, non commitées) : `data/restaurants/eau-vive-profondeville/` (photo 08 supprimée, dossier.md), `pnpm-lock.yaml`, `dist/portfolio/cdm.json`.
