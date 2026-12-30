# ETAT · bergerie-lives · raw-skills · fin de phase 1 (30/12/2026)

## Fait
- DIRECTION.md (audit, 3 directions, choix : **la verrière**, objet `05-veranda-salon.jpg`), DESIGN.md (principes, palette, typo, composants R1, table photo, R1–R20, outils), PLAN-SECTIONS.md.
- Paquet Astro : `package.json`, `astro.config.mjs` (identique aux autres sites), `src/data.ts` (tout depuis donnees.json), `Base.astro` (méta, OG, JSON-LD, en-tête sticky, pied du domaine + KywFooter), composant `Travee.astro`, `site.css` (Travée, Faîtage, Meneau, Carreaux).
- Pages : accueil, sejourner, recevoir, esprit, infos, 404. Mise en page statique, sans JS.
- Polices Cormorant 600 + Figtree 400–700 (42,5 Ko), favicon SVG/PNG, apple-touch-icon, og.png 1200×630, robots.txt.
- Build OK : `scripts/q.sh bergerie-lives-raw-skills-build node scripts/build-site.mjs sites/bergerie-lives-raw-skills` ; R19 OK : `node sites/bergerie-lives-raw-skills/verifier-livraison.mjs dist/bergerie-lives/raw-skills`.

## Reste (phases 2 et 3)
- R10 : séquence d'entrée, révélation des meneaux au défilement, interaction signature (ex. vitres qui s'allument au survol), transition de page avec élément partagé (`view-transition-name` sur la Travée de tête), coupée en reduced motion.
- QA navigateur (aucune capture faite) : R3 (vides à 1440×900 de la scène), R4 (h1 ≥ 88 px), R5 (naturalWidth/affichage : la façade 2000 px est affichée à ~62 vw ; Travée de la cérémonie et du jardin à 1408 px pour 2400 px de source), R8 (un seul effet > 100 px par page : sur L'esprit, h1 à 120 px ET « 2017 » à 256 px → réduire l'un), R17 (héros mobile), contrastes, survols.
- Vérifier le rendu des meneaux (`.travee__meneaux` : dégradés en `background-size` par vitre) et du pignon à 390 px.
- og.png composée avec DejaVu Serif (fontTools absent) : la recomposer en Cormorant (capture HTML Playwright) en phase 3.
- DESIGN.md : `npx @google/design.md lint` / `export` non lancés (socle D non installé).
- CONTROLE.md (tableau R1–R20) : phase 3.
- `18-table-fleurs.jpg` et `20-plan-de-table-roues.jpg` copiées dans `src/assets` sans usage : utiliser ou supprimer.

## Décisions et hypothèses
- Lieu requalifié : pas un restaurant (donnees.json). Pas de page carte ; deux pages d'offre (Séjourner, Recevoir). R11/R12 sans objet, R13 porté par les 3 offres.
- Aucune donnée « à confirmer » affichée (propriétaires, XIXe siècle, capacités, chambres, note Booking). Horaires null → « Accueil et visites sur demande, par téléphone ou par e-mail ». Journée piscine 20 € (dossier seulement) non affichée.
- JSON-LD `@type: ["Restaurant", "BedAndBreakfast"]` : Restaurant exigé par la liste R19 du harnais ; à discuter (le lieu n'en est pas un).
- `<Image format="avif">` au lieu de `<Picture>` : Picture et toute lecture de `src.width` font copier le JPEG original dans dist (échec R19). Ne jamais lire `src.width` dans un composant.
- Skills du harnais : copie dans `~/.claude/skills/` et téléchargements du socle D refusés par le mode auto ; SKILL.md lus et appliqués depuis `agents/variante-raw-skills/skills/`.
- Mention « Maquette KYW… » : portée par le composant KywFooter (une fois par page).
