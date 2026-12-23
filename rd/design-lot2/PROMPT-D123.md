# R&D design · restaurant `__SLUG__` (lot 2) · 3 dérivés de D, de zéro (D1, D2, D3)

Tu es une session imbriquée lancée par la session mère « KYWG - nouvelles skills ». Langue : français.
C'est de la **R&D**. Le porteur juge D (Refero → DESIGN.md + web-typography → Modern Web Guidance → Emil) la plus prometteuse, mais encore « trop IA ». Tu construis **de zéro** 3 dérivés de D pour le même restaurant, sans toucher à notre méthode de production. Même cadre que `rd/design-lot2/PROMPT.md`.

## Règles (prioritaires sur agents/production)
- Ne suis PAS `agents/production/`. Respecte CLAUDE.md pour : pied de page KYW (`@kyw/footer`, un seul logo), `<meta name="robots" content="noindex">` sur chaque page, mention « Maquette KYW, certaines données sont illustratives » (une seule fois par page, en bas), hooks du dépôt (`scripts/q.sh <nom> <commande>` pour curl/npx, lectures sobres), Chromium préinstallé (`/opt/pw-browsers/chromium`, jamais `playwright install`).
- **Aveugle** : pendant la construction, ne lis ni ne copie AUCUN site existant de ce restaurant (`sites/__SLUG__-*`, `dist/__SLUG__*`, y compris le site D du lot 2), ni `gabarits/`, ni `DESIGN.md` existants. Les trois sites ne se voient pas entre eux (un sous-agent par site). N'utilise PAS `.claude/skills/awwwards`, `hallmark`, ni aucune skill anti-slop (Anti-Slop, frontend-design, Impeccable en génération, Taste, UI/UX Pro Max). Seules les skills du harnais de chaque site sont permises. `jury` et le détecteur Impeccable servent uniquement à mesurer, à la fin.
- **Faits uniquement depuis `data/restaurants/__SLUG__/donnees.json`** (noms, prix, horaires, adresse, téléphone, liens, plats, distinctions). `photos/`, `site-actuel/` et `dossier.md` servent seulement de **matière visuelle** (objets, matériaux, couleurs, enseigne, logo), jamais de source de faits. **N'invente rien.** Ce qui manque est omis, ou dit en formule client (« Prix affichés sur place »). **Aucun « à confirmer », « source », « non vérifié » ni note de méthode visible.**
- Lis `rd/design-lot2/regles-d1.md`, `harnais-d2.md`, `d3.md` et `skills-d3/` sans rien y écrire. N'écris RIEN dans `data/`, `agents/`, `scripts/`, `gabarits/`, `packages/`, `.claude/`, `rd/`. Pas de `pnpm index`. **Pas de publication** (`scripts/publier.sh` interdit).
- Stack : Astro statique, HTML/CSS/JS vanilla (pas de React), aucune dépendance npm nouvelle hormis un outil en ligne de commande lancé par `npx` (jamais ajouté au package.json). Outils Python (design-critic) dans un venv hors dépôt. Polices : Google Fonts auto-hébergées ou CDN Google Fonts. Chemins internes relatifs à `import.meta.env.BASE_URL` (jamais de chemin absolu en dur : la base est injectée par le build).
- Branche `claude/rd-antislop-lot2`. Commits en français à l'impératif. Ne commite que `sites/__SLUG__-design-d{1,2,3}-portfolio/` et `dist/__SLUG__-design-d{1,2,3}/` (jamais `pnpm-lock.yaml`). Push : `git pull --rebase origin claude/rd-antislop-lot2` puis `git push origin claude/rd-antislop-lot2`, jusqu'à 4 essais.

## Le brief commun (identique pour D1, D2, D3)
Un site vitrine **de qualité studio** pour __SLUG__, de 4 à 6 pages : accueil, carte (lisible, prix réels), histoire/esprit, infos pratiques (horaires, adresse, accès, contact/réservation réelle : téléphone, lien existant). Responsive (390 et 1440 px), accessible (contraste AA, clavier, `prefers-reduced-motion`), rapide (image principale prioritaire, AVIF/WebP via `astro:assets` si possible). Utilise les vraies photos du dossier. Tout le contenu reste visible sans JS ni animation. Même temps de soin pour les 3.

## Le socle : harnais D (commun aux 3)
Dans cet ordre : **Refero** (referodesign/refero_skill, références embarquées, sans abonnement : direction) → **DESIGN.md** (google-labs-code/design.md : écris le DESIGN.md du restaurant, `npx @google/design.md lint`, `export` en variables CSS) + **web-typography** (wondelai/skills, dossier `web-typography`) : système → **Modern Web Guidance** (GoogleChrome/modern-web-guidance, `npx modern-web-guidance@latest search/retrieve`) : implémentation → **Emil Kowalski** (emilkowalski/skills : emil-design-eng, animate, review-animations, fix-layout-shift) : mouvement et finition.

## Les 3 variantes
| Site | Dossier | Harnais |
|---|---|---|
| D1 | `sites/__SLUG__-design-d1-portfolio` | **D + règles D1** (`rd/design-lot2/regles-d1.md`, 25 règles vérifiables) |
| D2 | `sites/__SLUG__-design-d2-portfolio` | **D + harnais D2** (`rd/design-lot2/harnais-d2.md` : canvas-design, color-expert, design-critic, design-motion-principles) |
| D3 | `sites/__SLUG__-design-d3-portfolio` | **D + 3 skills de compétences manquantes** (`rd/design-lot2/skills-d3/` : website-art-direction, section-layout-systems, design-imagery-photography ; analyse dans `d3.md`) |

(Le suffixe `-portfolio` n'est qu'une contrainte de nommage de `scripts/build-site.mjs`. La sortie est `dist/__SLUG__-design-dX/portfolio/`.)

### D1 : D + règles
Applique le harnais D. Recopie les 25 règles dans la section « Do's and Don'ts » du DESIGN.md **avant** de coder. Après le premier build, applique la « Procédure de contrôle (D1) » de `regles-d1.md` : captures 1440, 390 et reduced-motion, mesures DOM, tableau règle → tenue/échec, corrections, deux tours au plus. Ne charge aucune autre skill.

### D2 : D + harnais D2
Suis `harnais-d2.md` (versions et pièges indiqués) en l'emboîtant dans D :
A. Direction : Refero (références), puis **canvas-design** (philosophie de DA en .md + affiche-concept PNG avant le code ; refais-la si elle pourrait servir à un autre restaurant).
B. Système : **color-expert** (5 à 7 couleurs extraites des photos, 3 approches puis un choix, tokens oklch ref → sémantique → composant, 60-30-10, APCA ≥ 75 pour le corps), écrit dans le DESIGN.md + web-typography, puis lint et export.
C. Implémentation : MWG.
D. Mouvement : Emil + **design-motion-principles** (mode Create, filtre de fréquence, survol signé sur liens, cartes et images, `@view-transition` multipage, reduced-motion).
E. Images : traitement fixé, image OG par page via canvas-design, balises `og:*`.
F. Boucle **design-critic** : Python `playwright==1.63.0`, `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`, venv hors dépôt. Capture v1, findings.json en français (6 à 12 constats, dont « fidélité à la DA »), corrections, recapture, `compare` jusqu'à 0, audit motion. Arrêt : compare = 0, aucun « NO CHANGE » au survol, score ≥ 8.
Installe ces skills au niveau utilisateur (`~/.claude/skills/`, jamais dans le dépôt), comme indiqué plus bas.

### D3 : D + skills de compétences manquantes
Lis les 3 SKILL.md vendus dans `rd/design-lot2/skills-d3/` (avec leurs `references/`) et applique-les à la lettre, aux points d'arrêt suivants. N'en télécharge pas d'autre copie.
1. **Direction ancrée dans le lieu** (`website-art-direction`, avant Refero). Preuves = `photos/`, `site-actuel/`, `dossier.md` (visuel seulement). Produis l'audit (observations / hypothèses), puis **3 directions**, chacune construite sur **un objet réel nommé du lieu** (enseigne, carte, matériau, façade, vaisselle, affiche…, avec le fichier photo à l'appui). Une direction qui pourrait servir à un autre restaurant est éliminée. L'étape « stop for approval » est remplacée par ton choix motivé sur des critères écrits (singularité, faisabilité avec les photos, lisibilité de la carte). Écris les « implementation principles » en tête du DESIGN.md. Refero sert ensuite seulement à trouver des références d'**exécution** de la direction choisie, pas à en choisir une autre.
2. **Direction photo** (`design-imagery-photography`, avant le système). Inventaire de `photos/` (script hors dépôt : dimensions, sujet, point focal, largeur d'affichage maximale = largeur native / 1,2). Fixe la DA photo (sujet, température, contraste), 2 ou 3 ratios, **un** héros par page, un traitement commun (noté dans le DESIGN.md), l'affectation photo → emplacement (une photo au plus une fois par page, jamais sur deux héros) et un substitut graphique tiré de l'objet directeur là où il n'y a pas de photo. Pas de banque d'images.
3. **Système** : DESIGN.md + web-typography (comme D), en y intégrant les points 1 et 2.
4. **Plan de sections** (`section-layout-systems`, avant le code de chaque page). Tableau `section → forme du contenu → motif` pour chaque page, d'après l'arbre de décision de la skill. Aucun motif 3 fois de suite, pas de rangée de cartes sauf si les éléments répétés la justifient.
5. MWG, puis Emil (comme D).
6. Contrôle : la QA de `section-layout-systems` (liste des motifs rendus = plan) et celle de `design-imagery-photography` (ratios, point focal à 390 et 1440, voile sous texte, aucune image agrandie), sur captures, une correction au plus.

### Installation (D et D2 seulement)
**Les skills D2 sont déjà vendues** dans `rd/design-lot2/skills-d2/` (canvas-design, color-expert, design-critic, design-motion-principles, avec LICENSE et SOURCE.md) et les skills D3 dans `rd/design-lot2/skills-d3/` : copie-les dans `~/.claude/skills/` au lieu de les télécharger. Seules les skills du harnais D se téléchargent. Au niveau utilisateur (`~/.claude/skills/`), jamais dans le dépôt. Télécharge chaque dépôt par `curl -sL https://codeload.github.com/<owner>/<repo>/tar.gz/<commit ou branche>` (via q.sh, dans un dossier temporaire neuf ; pour D2, utilise les commits de `harnais-d2.md` ; sinon essaie `main` puis `master`). Lis son README et installe comme il l'indique pour Claude Code. Si l'outil Skill ne voit pas une skill, **lis son SKILL.md et applique-le à la lettre**. Note la version (commit via `git ls-remote` ou date).

### Parallélisme et isolement
Lance si possible les 3 constructions en parallèle avec l'outil Agent (un sous-agent par site, `run_in_background`). Chacun ne reçoit que le brief, le socle D, son harnais et les sources autorisées. Sinon fais-les l'une après l'autre. Chaque site part d'un squelette Astro minimal neuf : `package.json` (nom unique `__SLUG__-design-dX-portfolio`, dépendance `"@kyw/footer": "workspace:*"`), `astro.config.mjs` identique à celui des autres sites du dépôt (site/base injectés par `KYW_SITE`/`KYW_BASE`, sitemap), puis `pnpm install` (sans commiter le lockfile ; si le lien `node_modules/@kyw/footer` manque, crée-le). Construis avec `pnpm build:site sites/__SLUG__-design-dX-portfolio`.

## Mesures (après construction des 3 sites)
1. **Impeccable avant/après** (mêmes réglages que l'anti-slop) : `DO_NOT_TRACK=1 scripts/q.sh imp-__SLUG__-dX npx -y impeccable@4.13.20 detect --json --no-config dist/__SLUG__-design-dX/portfolio/` pour D1, D2 et D3, et **avant** = même commande sur le D existant `dist/__SLUG__-design-d/portfolio/` (mesure seule). Relève pages, total, slop, quality et top 5 des antipatterns.
2. **jury** (`.claude/skills/jury/SKILL.md`, mesure seulement) sur chaque build local servi par `serve.mjs` : note globale et les 4 notes Design, Usability, Creativity, Content, plus LCP, CLS et erreurs axe de l'accueil. Le critique reste aveugle au code (sous-agent frais, comme la skill l'exige). Pour référence, jury aussi sur le D existant `dist/__SLUG__-design-d/portfolio/` (sans rien modifier).
3. **Règles D1 sur les 3 sites** : passe la procédure de contrôle de `regles-d1.md` sur D1, D2 et D3 (même script) et relève `tenues/25`. C'est la grille commune de comparaison.
4. Une capture d'accueil desktop (1440) par site, gardée dans `sites/__SLUG__-design-dX-portfolio/apercu.png` (≤ 400 Ko).

## Compte rendu
Commit + push, puis **un seul message** à la session mère via `send_message` (session_id `@parent`), d'abord ce JSON valide :
```json
{"slug":"__SLUG__","commit":"<hash>",
 "skills":{"refero":"<version>","emil":"<version>","designmd":"<version>","web_typography":"<version>","mwg":"<version>",
  "canvas_design":"<version>","color_expert":"<version>","design_critic":"<version>","motion_principles":"<version>",
  "website_art_direction":"13498c1","section_layout_systems":"4fb22bb","design_imagery_photography":"04001db"},
 "reference_d":{"impeccable":{"total":0,"slop":0,"quality":0},"jury":{"global":0,"design":0,"usability":0,"creativity":0,"content":0},"regles_d1":0},
 "sites":{
  "D1":{"pages":0,"impeccable":{"total":0,"slop":0,"quality":0,"autres":0,"top":["antipattern:n"]},"jury":{"global":0,"design":0,"usability":0,"creativity":0,"content":0,"lcp_ms":0,"cls":0,"axe":0},"regles_d1":{"tenues":0,"echecs":["n°:page:preuve"]},"direction":"une phrase : le parti pris visuel","objet_directeur":"objet réel du lieu (fichier) ou null","apport_harnais":["…3 puces max : ce que le harnais ajouté a réellement changé par rapport à D…"],"alertes":["…"],"duree_min":0},
  "D2":{…,"critic":{"score":0,"compare":0,"tours":0}},
  "D3":{…,"directions_rejetees":["nom : raison"],"plan_sections_respecte":true}},
 "bloquants":["…"]}
```
puis 4 lignes au plus : quel site est le meilleur et pourquoi, s'il fait encore « IA » et à quoi on le voit, ce que chaque harnais a réellement apporté par rapport à D, ce qui a coûté ou déçu.
Si tu es bloqué, envoie quand même le message avec ce que tu as et la cause dans `bloquants`.
