# ETAT — royal-snail-raw-skills · phase 1 sur 3 (30/12/2026)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) ; socle D téléchargé (Refero, design.md, web-typography, skills d'Emil Kowalski).
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur des objets réels (ouverture ronde, spirale de l'écu, comptoir doré), élimination du comptoir (générique), choix **L'Oculus** (photo 03-table-salle.jpg, aussi 05).
- `DESIGN.md` : lint `@google/design.md` = 0 erreur (3 avertissements « couleur non référencée par un composant », sans effet) ; export css-vars → `src/styles/tokens.css`. Contient implementation principles, palette avec fichiers photo, deux voix (Cormorant Garamond / Instrument Sans), table photo → emplacement, 4 composants R1 (Oculus, Arc d'embrasure, Lunette, Mur percé), R1–R22 en Do's and Don'ts, « Outils raw-skills » (retenus O2, O6, O7, O8, O12 ; écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page (★).
- Pages statiques : accueil, carte, la-table, infos, 404. Données importées de `donnees.json` dans `src/site.ts`.
- Polices auto-hébergées, sous-ensemble latin par pyftsubset (variables, 50,8 Ko au total), préchargées.
- og:image 1200×630 composées (oculus), favicon.svg/.ico, apple-touch-icon, JSON-LD Restaurant (champs sûrs), canonical, noindex.
- Build OK (`scripts/q.sh royal-snail-raw-skills-build node scripts/build-site.mjs sites/royal-snail-raw-skills`) ; `verifier-livraison.mjs` : OK R19 (+ R21 glyphes, mentions de méthode, mention KYW unique, un h1). 19 prix sur 19 sur la carte ; numéro en grand une seule fois (infos).

## Reste (phases 2 et 3)
- Mouvement R10 : iris d'ouverture de l'oculus, révélation de l'arc au défilement, interaction signature (lunettes), view-transition `oculus` partagé, reduced-motion.
- Contrôle section C (captures 1440/390, R3 boîtes du premier écran, R4 taille du h1 ≥ 88 px, R5 naturalWidth, R17 héros mobile 390×844, R22 largeurs 390/768/1280) ; `CONTROLE.md` à écrire (non fait en phase 1, aucun navigateur).
- Points à vérifier en capture : hauteur de la scène d'accueil à 1440×900 (oculus `min(58vw, 820px, 100svh-110px)`), chevauchement h1/oculus, en-tête mobile sur deux lignes, arc `.arc-haut` des menus, index collant de la carte en mobile (débordement horizontal contenu dans `.carte__index`).
- `pnpm index` non lancé (dist/index.html partagé, laissé à la session mère).

## Décisions et hypothèses
- Adresse : n° 23 (valeur de donnees.json ; le 22 du site n'est pas repris). Horaires : ceux retenus dans donnees.json, sans statut « ouvert » (R14).
- Aucune note d'avis affichée (notes marquées incertaines) ; Guide Michelin repris en grande citation (texte de `presse[0].titre`), sans mention d'étoile.
- Aucune photo de plat : stratégie R7 « système typographique fort ». Photos hôtel (chambres, wellness, séminaire) et doublon 12 écartés.
- Logo source 222 px : en-tête = emblème blanc 13 dans une lunette noire + nom en HTML.
- « Signature de la maison » = plats listés dans `specialites`.
- Le JPG de repli des `<picture>` est remplacé par WebP (`fallbackFormat`) pour tenir « AVIF/WebP seulement ».
