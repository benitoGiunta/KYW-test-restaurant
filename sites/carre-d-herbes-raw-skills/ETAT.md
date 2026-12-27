# ETAT — carre-d-herbes · raw-skills · phase 1 sur 3 (27/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (carré potager 05, arches de lattes 02/04, tour de brique 06), choix motivé : **le carré potager** (`photos/05-parc-potager.jpg`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 1 avertissement « muted non référencé par un composant »), export `css-vars` → `src/styles/tokens.css` ; palette du lieu avec fichiers, deux voix (Jost / Libre Caslon Text, 50,3 Ko), table photo → emplacement, R1–R20 en Do's and Don'ts, 5 composants nommés, « Outils raw-skills » (O3, O6, O7, O8, O10 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, motifs, fonds, forme exclusive par page.
- Contenu : `src/data/site.ts` tiré de donnees.json seul. Pages : accueil, carte, maison, infos, 404 ; composants `Parcelle`, `Rang`, `Tige`, `Etiquette`, `Appel` ; pied du restaurant en `<section>` + `@kyw/footer`.
- Build OK (`scripts/q.sh crh-rs-build node scripts/build-site.mjs sites/carre-d-herbes-raw-skills`) et `verifier-livraison.mjs` : R19 complet (og 1200×630 composée par PIL, favicons, canonical, JSON-LD, 404, polices 50,3 Ko, AVIF/WebP).
- Tous les prix de donnees.json présents (comptage par grep : 38, 48, 55, 68, 69, 85, 89, 113, 15, 7, 22, 28, 10, 50/60/70 €).

## Reste (phases 2 et 3)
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
