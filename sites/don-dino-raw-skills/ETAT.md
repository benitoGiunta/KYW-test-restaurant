# ETAT · don-dino · raw-skills · fin de phase 1 (27/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (logo, four Cuppone, tireuses), choix motivé : **« Le trait de l'enseigne »** (logo `photos/13-logo-don-dino.png`).
- `DESIGN.md` : front matter de jetons, implementation principles, palette du lieu avec fichiers (R9), deux voix (Yellowtail + Libre Franklin, 46 Ko auto-hébergés), 5 composants de l'objet (trait-entree, filet-rouge, ligne-de-carte, paraphe, cartouche) et leurs pages, table photo → emplacement (R5, 05 écartée), R1 à R20 en Do's and Don'ts, « Outils raw-skills » (O2, O7, O8, O12 retenus ; les autres écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, formes exclusives (scène, familles repliables, fiche d'identité, grille horaire + plan).
- Pages statiques : accueil, carte (115 plats, 12 rubriques en `details`, index collant, sélection illustrée), maison, infos (numéro géant unique, grille horaire, plan SVG schématique), 404 de marque.
- Données : `src/site.ts` lit `data/restaurants/don-dino/donnees.json` (prix formatés fr-BE, descriptions normalisées, « carbonnara » → « carbonara »).
- Build OK (`scripts/q.sh don-dino-raw-skills-build node scripts/build-site.mjs sites/don-dino-raw-skills`) ; `node verifier-livraison.mjs dist/don-dino/raw-skills` → R19 tenu (5 pages, polices 46 Ko). 116 prix sur la carte (115 + rappel des moules dans la sélection).

## Reste (phases 2 et 3)
- R10 : séquence d'entrée (le trait vert qui se trace), révélation du filet au défilement, interaction signature (filet qui s'allume sur la ligne survolée), transition de page avec `view-transition-name` sur le h1, survols à 2 propriétés sur tous les liens (pied compris : aujourd'hui couleur de soulignement seulement), filtre JS de la carte (R11 : aujourd'hui index d'ancres).
- QA navigateur : R3 (premier écran 1440×900), R4 (h1 accueil 120 px), R5 (naturalWidth), R8 contrastes (paraphe vert sur photo, `--vert-texte` sur bois), R11 hauteur mobile < 6 000 px, R17 héros 390×844 (en-tête mobile à 2 lignes : vérifier que le CTA tient au pli), R18, R20 ; `CONTROLE.md` à écrire.
- `pnpm index` non lancé (dist/index.html déjà modifié par d'autres sessions dans l'arbre) ; à faire par la session mère.

## Décisions et hypothèses
- Skills du harnais et socle D (Refero, design.md lint/export, web-typography, Emil Kowalski) : copie/téléchargement vers `~/.claude/skills/` refusés par le mode auto ; SKILL.md du harnais lus sur place, `npx @google/design.md lint` non lancé (DESIGN.md écrit au format à front matter, jetons reportés à la main dans `site.css`).
- Note Google omise (1033 contre 350 avis, contradictoire), presse omise (aucun article), desserts et boissons omis (« carte sur place »), pas de statut ouvert/fermé.
- Photo 09 (homme à la pizza) légendée sans nom (identité non confirmée) et non placée à côté de la citation de Dino.
- Le h1 de l'accueil ne reprend pas le nom en manuscrit (R4 : jamais une copie du logo) : « Pizzas, pâtes et brasserie à Naninne ».
- Plan d'accès : schéma sans nom de route numérotée (non prouvé).
