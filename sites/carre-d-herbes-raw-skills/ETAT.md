# ETAT — carre-d-herbes · raw-skills · phase 3 sur 3 faite (27/12/2026)

## Phase 3 (QA)
- Fait : CONTROLE.md, RAPPORT.md, corrections (liste R20 dans CONTROLE.md), build et livraison R19 OK.
- Reste : R8 (trop de tailles de texte) ; index et publication à faire par la session mère.
- Piège : compressHTML d'Astro remplace les U+00A0 écrites dans le gabarit par une espace : utiliser `&#160;`.


## Fait en phase 2 (mouvement, interactions, mobile, finitions)
- `src/styles/motion.css` (importé après site.css) + deux scripts inline de `Base.astro` (tête : `html.rv` si pas de reduced-motion, `html.vt` sur `pagereveal` avec transition ; fin de page : révélations au défilement par contrôle rAF des `getBoundingClientRect`, pas d'IntersectionObserver qui ratait les petites cibles en défilement rapide).
- R10 :
  - entrée (premier chargement seulement, coupée après une transition de page) : la parcelle de tête s'ouvre depuis le coin du bac (`clip-path` inset 42 % → 0, 950 ms), la photo se resserre (scale 1,1 → 1), étiquette / h1 / chapeau / actions montent en décalé (250 → 490 ms), la tige de la scène se trace (pathLength 1) ;
  - révélation liée à l'objet : chaque parcelle s'ouvre depuis son coin entaillé à l'entrée dans l'écran, les tiges se tracent, les cases des rangs de semis germent une à une (70 ms par case), les cases du tableau des tarifs et les services ouverts du semainier poussent ;
  - signature « planter un rang » : au survol d'un menu (accueil), ses cases se remplissent une à une en vert d'herbe puis le prix avance ; sur écran tactile, le rang se plante seul à l'entrée (la case entière ≥ 768 px, le numéro en mobile) ;
  - transition de page à élément partagé : `@view-transition { navigation: auto }` (CSS seul), `view-transition-name: tete` sur la parcelle de tête de chaque page (morph 560 ms), en-tête fixe (`entete`), ancienne page effacée en 200 ms puis nouvelle en 340 ms (pas de superposition, vu sur captures à 150 / 300 / 450 ms) ;
  - survols : script Playwright sur tous les liens visibles des 5 pages hors pied KYW → 0 lien sans 2 propriétés dont une de forme (nav : carré qui pivote + retrait, logo : translation + rotation + opacité, page courante comprise) ; `:active` des boutons à scale .97.
  - reduced-motion : `html.rv` jamais posé, keyframes et view-transition sous `no-preference`, règle globale existante ; sans JS tout est visible (aucun état caché hors `html.rv`).
- R17 : héros mobile de l'accueil 52svh → 42svh : à 390×844, logo (12–58), image (125–479), h1 (556–678, entier), CTA « Réserver par téléphone » (769–821) dans le premier écran ; pages intérieures : logo + bouton « Réserver » de l'en-tête + image + h1 entier au-dessus du pli. `scrollWidth` 390 partout.
- Mobile : rangs de semis restructurés sous 48rem (case = numéro 2,5 rem, plat écrit à côté, 2 colonnes) : plus de césure « Saint-Jacque/s », « Des-sert ».
- En-tête : fond crème plein (le 94 % laissait voir les titres crème des sections vertes sous l'en-tête).
- Typographie : apostrophes ’ (lettre’lettre), U+00A0 avant « € » et à l'intérieur des « », dans site.ts, pages, composants et layout.
- Build OK, `verifier-livraison.mjs` : R19 complet (polices 50,3 Ko). 0 erreur console sur les 5 pages.

## Reste (phase 3)
- Captures complètes 1440/390 par l'agent captures, contrôle C, `CONTROLE.md`, relecture R20.
- Pour les captures : les parcelles et rangs sous le pli ne sont révélés qu'au défilement (état de départ : coin de 30 % visible) ; capturer après un défilement complet, ou en reduced-motion pour l'état statique.
- À juger en phase 3 : en bureau, l'en-tête « Réserver » et le bouton « Réserver par téléphone » du héros sont deux boutons pleins dans le premier écran de l'accueil (R16 « un CTA principal par écran ») ; le h1 de l'accueil déborde volontairement d'une virgule sur la parcelle (R3, composé ensemble).
- `pnpm index` non lancé (fichiers partagés) ; pas de commit de `pnpm-lock.yaml`.

## Phase 1 (rappel)
### Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (carré potager 05, arches de lattes 02/04, tour de brique 06), choix motivé : **le carré potager** (`photos/05-parc-potager.jpg`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 1 avertissement « muted non référencé par un composant »), export `css-vars` → `src/styles/tokens.css` ; palette du lieu avec fichiers, deux voix (Jost / Libre Caslon Text, 50,3 Ko), table photo → emplacement, R1–R20 en Do's and Don'ts, 5 composants nommés, « Outils raw-skills » (O3, O6, O7, O8, O10 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, motifs, fonds, forme exclusive par page.
- Contenu : `src/data/site.ts` tiré de donnees.json seul. Pages : accueil, carte, maison, infos, 404 ; composants `Parcelle`, `Rang`, `Tige`, `Etiquette`, `Appel` ; pied du restaurant en `<section>` + `@kyw/footer`.
- Build OK (`scripts/q.sh crh-rs-build node scripts/build-site.mjs sites/carre-d-herbes-raw-skills`) et `verifier-livraison.mjs` : R19 complet (og 1200×630 composée par PIL, favicons, canonical, JSON-LD, 404, polices 50,3 Ko, AVIF/WebP).
- Tous les prix de donnees.json présents (comptage par grep : 38, 48, 55, 68, 69, 85, 89, 113, 15, 7, 22, 28, 10, 50/60/70 €).

### Reste noté en phase 1 (traité ci-dessus pour la phase 2)
- Phase 2 : R10 (entrée, révélation des carrés au défilement, interaction « planter » sur les rangs, view-transition sur `view-transition-name: tete` déjà posé sur la parcelle de tête de chaque page), survols à 2 propriétés à vérifier partout.
- Phase 3 / contrôle C : captures 1440/390 de chaque page (rien n'a été vu en navigateur dans cette phase), mesures R3/R4/R5/R8/R17/R18, `CONTROLE.md`, relecture R20.
- Points à vérifier en premier en navigateur : chevauchement h1/parcelle de l'accueil (1440×900, h1 ≥ 88 px), héros mobile (parcelle 52svh + h1 + CTA dans 844 px), semainier en mobile (cases en écriture verticale), sommaire collant de la carte sous l'en-tête mobile (top 6,6rem estimé), tableau des tarifs restacké en mobile.
- Apostrophes typographiques (’) et U+00A0 avant « € » / dans « » non traitées.
- `pnpm index` non lancé (fichiers partagés `dist/index.html` déjà modifiés par d'autres agents) ; pas de commit de `pnpm-lock.yaml`.

## Décisions et hypothèses
- Skills du harnais : la copie dans `~/.claude/skills/` et le socle D (Refero, web-typography) ont été refusés par le mode auto ; SKILL.md lus dans le dépôt, design.md utilisé par `npx` (lint + export).
- Notes Gault&Millau (13,5 ou 14) et Google (non vérifiée) non affichées (R14) ; Gault&Millau cité par un lien seulement.
- Fêtes : « Noël au restaurant » (25/12) passé, non affiché ; menu à emporter de Nouvel An affiché tant que la date de build ≤ 27/12/2026 (fin des commandes), sinon la section et son ancre disparaissent. Année 2026 supposée (page client `/fetes2026/`).
- Menus 4 et 5 assiettes : les rangs nomment Foie gras, Saint-Jacques, (Ris de veau), puis « Plat », « Dessert » (l'ordre exact n'est pas dans les données).
- Photos sources converties en WebP q88 dans `src/assets/photos` (Astro laissait les JPEG originaux orphelins dans `_astro/`, ce qui faisait échouer R19).
- Personnes des photos 15, 16, 17 jamais nommées ; plats des photos jamais nommés.
- Plan d'accès stylisé (Namur au nord, Profondeville au sud, Meuse, chaussée de Dinant) : schéma, pas une carte exacte.
