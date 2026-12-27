# R&D design · restaurant `__SLUG__` (lot 2) · D5 potentiel, de zéro

Tu es une session imbriquée lancée par la session mère « KYWG - nouvelles skills ». Langue : français.
C'est de la **R&D**. Pour ce restaurant, D, D1, D2, D3 et D4 existent déjà. **D5 potentiel = harnais D3 + `rd/design-lot2/d5.md`** (D4 + les 15 conclusions « Vers 9 » : socle R1–R20 et boîte à outils). Le but est de viser 9 au jury. Tu construis D5 **de zéro**, sans toucher à notre méthode de production.

## Règles (prioritaires sur agents/production)
- Ne suis PAS `agents/production/`. Respecte CLAUDE.md : pied de page KYW (`@kyw/footer`, un seul logo, jamais surchargé dans la feuille du site), `<meta name="robots" content="noindex">` sur chaque page, mention « Maquette KYW, certaines données sont illustratives » (une seule fois par page, en bas), hooks du dépôt (`scripts/q.sh <nom> <commande>` pour curl, npx et node, lectures sobres), Chromium préinstallé (`/opt/pw-browsers/chromium`, jamais `playwright install`).
- **Aveugle** : pendant la construction, ne lis ni ne copie AUCUN site existant de ce restaurant (`sites/__SLUG__-*`, `dist/__SLUG__*`, y compris D, D1, D2, D3 et D4), ni `gabarits/`, ni un `DESIGN.md` existant. N'utilise PAS `.claude/skills/awwwards`, `hallmark`, ni aucune skill anti-slop (Anti-Slop, frontend-design, Impeccable en génération, Taste, UI/UX Pro Max). Seules les skills du harnais sont permises. `jury` et le détecteur Impeccable servent uniquement à mesurer, à la fin.
- **Faits uniquement depuis `data/restaurants/__SLUG__/donnees.json`** (noms, prix, horaires, adresse, téléphone, liens, plats, distinctions, fermetures). `photos/`, `site-actuel/` et `dossier.md` servent seulement de **matière visuelle** (objets, matériaux, couleurs, enseigne, logo), jamais de source de faits. **N'invente rien.** Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). **Aucun « à confirmer », « source », « non vérifié » ni note de méthode visible.**
- Lis `rd/design-lot2/d3.md`, `d4.md`, `d5.md` (d5.md prime), `PROMPT-D123.md` (section D3 et socle D) et `skills-d3/` sans rien y écrire. N'écris RIEN dans `data/`, `agents/`, `scripts/`, `gabarits/`, `packages/`, `.claude/`, `rd/`. Pas de `pnpm index`. **Pas de publication** (`scripts/publier.sh` interdit).
- Stack : Astro statique, HTML/CSS/JS vanilla (pas de React), aucune dépendance npm nouvelle hormis un outil en ligne de commande lancé par `npx` (jamais ajouté au package.json). Polices : Google Fonts auto-hébergées ou CDN Google Fonts. Chemins internes relatifs à `import.meta.env.BASE_URL` (jamais de chemin absolu en dur).
- Branche `claude/rd-antislop-lot2`. Commits en français à l'impératif. Ne commite que `sites/__SLUG__-design-d5-portfolio/` et `dist/__SLUG__-design-d5/` (jamais `pnpm-lock.yaml`). Push : `git pull --rebase origin claude/rd-antislop-lot2` puis `git push origin claude/rd-antislop-lot2`, jusqu'à 4 essais.

## Le brief (identique à D1, D2, D3)
Un site vitrine **de qualité studio** pour __SLUG__, de 4 à 6 pages : accueil, carte (lisible, prix réels), histoire/esprit, infos pratiques (horaires, adresse, accès, contact/réservation réelle : téléphone, lien existant). Responsive (390 et 1440 px), accessible (contraste AA, clavier, `prefers-reduced-motion`), rapide (image principale prioritaire, AVIF/WebP via `astro:assets` si possible). Utilise les vraies photos du dossier. Tout le contenu reste visible sans JS ni animation.

## Le harnais D5
Dossier `sites/__SLUG__-design-d5-portfolio` (sortie `dist/__SLUG__-design-d5/portfolio/`). Dans cet ordre :
1. **Direction ancrée dans le lieu** : `website-art-direction`, exactement comme D3 (audit, 3 directions sur un objet réel nommé avec sa photo, élimination de toute direction transposable, choix motivé). Critère de choix supplémentaire : l'objet doit pouvoir devenir un système de composants (R1). Refero ensuite, pour l'exécution seulement.
2. **Direction photo** : `design-imagery-photography`, comme D3 (inventaire, DA photo, ratios, un héros par page, affectation). R5, R6 et R7 de d5.md s'y ajoutent : classement par qualité, produit ou lieu en héros, stratégie sans photo.
3. **Système** : DESIGN.md (`npx @google/design.md lint` puis `export` en variables CSS) + web-typography. Y écrire les implementation principles, la palette tirée du lieu (R9, avec le fichier photo), **les 20 règles R1–R20** dans « Do's and Don'ts », les **composants du système de l'objet (R1)**, et la section **« Outils D5 »** (choix de 3 à 6 outils de la boîte, avec une raison par outil retenu ou écarté).
4. **Plan de sections** : `section-layout-systems`, comme D3 (tableau section → forme du contenu → motif ; aucun motif 3 fois de suite). Le plan respecte R2 (pas de charpente commune, une scène pleine page par accueil, une forme exclusive par page) et loge R11, R13, R15, R16 et les outils retenus.
5. **Implémentation** : Modern Web Guidance, puis **mouvement** avec Emil Kowalski (emil-design-eng, animate, review-animations, fix-layout-shift). R10 : séquence d'entrée, révélation, interaction signature, transition avec élément partagé, survols sur 2 propriétés. Puis R19 (liste de livraison).
6. **Contrôle** : QA de `section-layout-systems` et de `design-imagery-photography` (comme D3), puis **contrôle D5** (d5.md, section C : tableau R1–R20 et relecture R20, deux tours de correction au plus).

Installation : copie les skills D3 depuis `rd/design-lot2/skills-d3/` dans `~/.claude/skills/` (jamais dans le dépôt). Les skills du socle D (Refero, DESIGN.md, web-typography, MWG, Emil) se téléchargent comme indiqué dans `PROMPT-D123.md` (section Installation, via `scripts/q.sh`). Si l'outil Skill ne voit pas une skill, lis son SKILL.md et applique-le à la lettre.

Squelette : Astro minimal neuf, `package.json` (nom `__SLUG__-design-d5-portfolio`, dépendance `"@kyw/footer": "workspace:*"`), `astro.config.mjs` identique à celui des autres sites du dépôt (site/base injectés par `KYW_SITE`/`KYW_BASE`, sitemap), puis `pnpm install` (sans commiter le lockfile ; si le lien `node_modules/@kyw/footer` manque, crée-le). Build : `pnpm build:site sites/__SLUG__-design-d5-portfolio`.

## Mesures (après construction)
1. **Impeccable** : `DO_NOT_TRACK=1 scripts/q.sh imp-__SLUG__-d5 npx -y impeccable@4.13.20 detect --json --no-config dist/__SLUG__-design-d5/portfolio/`. Relève pages, total, slop, quality et top 5 des antipatterns.
2. **jury** (`.claude/skills/jury/SKILL.md`, mesure seulement) sur le build local : note globale, Design, Usability, Creativity, Content, plus LCP, CLS et erreurs axe de l'accueil. Le critique reste aveugle au code (sous-agent frais).
3. **Règles D1** (mesure seulement, le socle D5 prime) : procédure de contrôle de `regles-d1.md` sur D5 (même script que pour D1–D4), relève `tenues/25`.
4. Une capture d'accueil desktop (1440) dans `sites/__SLUG__-design-d5-portfolio/apercu.png` (≤ 400 Ko).

## Compte rendu
Commit + push, puis **un seul message** à la session mère via `send_message` (session_id `@parent`), d'abord ce JSON valide :
```json
{"slug":"__SLUG__","commit":"<hash>",
 "D5":{"pages":0,"impeccable":{"total":0,"slop":0,"quality":0,"top":["antipattern:n"]},
  "jury":{"global":0,"design":0,"usability":0,"creativity":0,"content":0,"lcp_ms":0,"cls":0,"axe":0},
  "regles_d1":{"tenues":0,"echecs":["n°:page:preuve"]},
  "socle_d5":{"tenus":0,"echecs":["R n°:page:preuve"]},"composants_objet":["nom : où"],"strategie_sans_photo":null,
  "outils_retenus":["O n° : raison"],"outils_ecartes":["O n° : raison"],
  "direction":"une phrase : le parti pris visuel","objet_directeur":"objet réel du lieu (fichier)",
  "directions_rejetees":["nom : raison"],"plan_sections_respecte":true,
  "alertes":["…"],"duree_min":0},
 "bloquants":["…"]}
```
puis 3 lignes au plus : ce que le socle D5 a changé par rapport à D4, s'il fait encore « IA » et à quoi on le voit, ce qui a coûté ou déçu.
Si tu es bloqué, envoie quand même le message avec ce que tu as et la cause dans `bloquants`.
