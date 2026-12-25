# R&D design · restaurant `__SLUG__` (lot 2) · D4, de zéro

Tu es une session imbriquée lancée par la session mère « KYWG - nouvelles skills ». Langue : français.
C'est de la **R&D**. Pour ce restaurant, D, D1, D2 et D3 existent déjà. Le porteur les a notés : D3 l'emporte. Il a ensuite accepté 21 suggestions tirées des versions non-D3 qu'il a aimées. **D4 = harnais D3 + `rd/design-lot2/d4.md`** (socle obligatoire et boîte à outils). Tu construis D4 **de zéro**, sans toucher à notre méthode de production.

## Règles (prioritaires sur agents/production)
- Ne suis PAS `agents/production/`. Respecte CLAUDE.md : pied de page KYW (`@kyw/footer`, un seul logo, jamais surchargé dans la feuille du site), `<meta name="robots" content="noindex">` sur chaque page, mention « Maquette KYW, certaines données sont illustratives » (une seule fois par page, en bas), hooks du dépôt (`scripts/q.sh <nom> <commande>` pour curl, npx et node, lectures sobres), Chromium préinstallé (`/opt/pw-browsers/chromium`, jamais `playwright install`).
- **Aveugle** : pendant la construction, ne lis ni ne copie AUCUN site existant de ce restaurant (`sites/__SLUG__-*`, `dist/__SLUG__*`, y compris D, D1, D2 et D3), ni `gabarits/`, ni un `DESIGN.md` existant. N'utilise PAS `.claude/skills/awwwards`, `hallmark`, ni aucune skill anti-slop (Anti-Slop, frontend-design, Impeccable en génération, Taste, UI/UX Pro Max). Seules les skills du harnais sont permises. `jury` et le détecteur Impeccable servent uniquement à mesurer, à la fin.
- **Faits uniquement depuis `data/restaurants/__SLUG__/donnees.json`** (noms, prix, horaires, adresse, téléphone, liens, plats, distinctions, fermetures). `photos/`, `site-actuel/` et `dossier.md` servent seulement de **matière visuelle** (objets, matériaux, couleurs, enseigne, logo), jamais de source de faits. **N'invente rien.** Ce qui manque est omis ou dit en formule client (« Prix affichés sur place »). **Aucun « à confirmer », « source », « non vérifié » ni note de méthode visible.**
- Lis `rd/design-lot2/d3.md`, `d4.md`, `PROMPT-D123.md` (section D3 et socle D) et `skills-d3/` sans rien y écrire. N'écris RIEN dans `data/`, `agents/`, `scripts/`, `gabarits/`, `packages/`, `.claude/`, `rd/`. Pas de `pnpm index`. **Pas de publication** (`scripts/publier.sh` interdit).
- Stack : Astro statique, HTML/CSS/JS vanilla (pas de React), aucune dépendance npm nouvelle hormis un outil en ligne de commande lancé par `npx` (jamais ajouté au package.json). Polices : Google Fonts auto-hébergées ou CDN Google Fonts. Chemins internes relatifs à `import.meta.env.BASE_URL` (jamais de chemin absolu en dur).
- Branche `claude/rd-antislop-lot2`. Commits en français à l'impératif. Ne commite que `sites/__SLUG__-design-d4-portfolio/` et `dist/__SLUG__-design-d4/` (jamais `pnpm-lock.yaml`). Push : `git pull --rebase origin claude/rd-antislop-lot2` puis `git push origin claude/rd-antislop-lot2`, jusqu'à 4 essais.

## Le brief (identique à D1, D2, D3)
Un site vitrine **de qualité studio** pour __SLUG__, de 4 à 6 pages : accueil, carte (lisible, prix réels), histoire/esprit, infos pratiques (horaires, adresse, accès, contact/réservation réelle : téléphone, lien existant). Responsive (390 et 1440 px), accessible (contraste AA, clavier, `prefers-reduced-motion`), rapide (image principale prioritaire, AVIF/WebP via `astro:assets` si possible). Utilise les vraies photos du dossier. Tout le contenu reste visible sans JS ni animation.

## Le harnais D4
Dossier `sites/__SLUG__-design-d4-portfolio` (sortie `dist/__SLUG__-design-d4/portfolio/`). Dans cet ordre :
1. **Direction ancrée dans le lieu** : `website-art-direction`, exactement comme D3 (audit, 3 directions sur un objet réel nommé avec sa photo, élimination de toute direction transposable, choix motivé). Refero ensuite, pour l'exécution seulement.
2. **Direction photo** : `design-imagery-photography`, comme D3 (inventaire, DA photo, ratios, un héros par page, affectation). S4 de d4.md s'y ajoute : nourriture pleine en couleur dans le premier écran, aucun objet vide en image principale.
3. **Système** : DESIGN.md (`npx @google/design.md lint` puis `export` en variables CSS) + web-typography. Y écrire les implementation principles, la palette tirée du lieu (S2, avec le fichier photo), **les 17 règles du socle** dans « Do's and Don'ts », et la section **« Outils D4 »** (choix de 3 à 6 outils de la boîte, avec une raison par outil retenu ou écarté).
4. **Plan de sections** : `section-layout-systems`, comme D3 (tableau section → forme du contenu → motif ; aucun motif 3 fois de suite). Le plan doit loger le socle (S11 plats nommés, S12 horaires, S13 fin d'appel, S14 pied) et les outils retenus.
5. **Implémentation** : Modern Web Guidance, puis **mouvement** avec Emil Kowalski (emil-design-eng, animate, review-animations, fix-layout-shift). S16 : survols mesurables et `@view-transition`.
6. **Contrôle** : QA de `section-layout-systems` et de `design-imagery-photography` (comme D3), puis **contrôle D4** (d4.md, section C : tableau S1–S17, deux tours de correction au plus).

Installation : copie les skills D3 depuis `rd/design-lot2/skills-d3/` dans `~/.claude/skills/` (jamais dans le dépôt). Les skills du socle D (Refero, DESIGN.md, web-typography, MWG, Emil) se téléchargent comme indiqué dans `PROMPT-D123.md` (section Installation, via `scripts/q.sh`). Si l'outil Skill ne voit pas une skill, lis son SKILL.md et applique-le à la lettre.

Squelette : Astro minimal neuf, `package.json` (nom `__SLUG__-design-d4-portfolio`, dépendance `"@kyw/footer": "workspace:*"`), `astro.config.mjs` identique à celui des autres sites du dépôt (site/base injectés par `KYW_SITE`/`KYW_BASE`, sitemap), puis `pnpm install` (sans commiter le lockfile ; si le lien `node_modules/@kyw/footer` manque, crée-le). Build : `pnpm build:site sites/__SLUG__-design-d4-portfolio`.

## Mesures (après construction)
1. **Impeccable** : `DO_NOT_TRACK=1 scripts/q.sh imp-__SLUG__-d4 npx -y impeccable@4.13.20 detect --json --no-config dist/__SLUG__-design-d4/portfolio/`. Relève pages, total, slop, quality et top 5 des antipatterns.
2. **jury** (`.claude/skills/jury/SKILL.md`, mesure seulement) sur le build local : note globale, Design, Usability, Creativity, Content, plus LCP, CLS et erreurs axe de l'accueil. Le critique reste aveugle au code (sous-agent frais).
3. **Règles D1** : procédure de contrôle de `regles-d1.md` sur D4 (même script que pour D1–D3), relève `tenues/25`.
4. Une capture d'accueil desktop (1440) dans `sites/__SLUG__-design-d4-portfolio/apercu.png` (≤ 400 Ko).

## Compte rendu
Commit + push, puis **un seul message** à la session mère via `send_message` (session_id `@parent`), d'abord ce JSON valide :
```json
{"slug":"__SLUG__","commit":"<hash>",
 "D4":{"pages":0,"impeccable":{"total":0,"slop":0,"quality":0,"top":["antipattern:n"]},
  "jury":{"global":0,"design":0,"usability":0,"creativity":0,"content":0,"lcp_ms":0,"cls":0,"axe":0},
  "regles_d1":{"tenues":0,"echecs":["n°:page:preuve"]},
  "socle_d4":{"tenus":0,"echecs":["S n°:page:preuve"]},
  "outils_retenus":["O n° : raison"],"outils_ecartes":["O n° : raison"],
  "direction":"une phrase : le parti pris visuel","objet_directeur":"objet réel du lieu (fichier)",
  "directions_rejetees":["nom : raison"],"plan_sections_respecte":true,
  "alertes":["…"],"duree_min":0},
 "bloquants":["…"]}
```
puis 3 lignes au plus : ce que le socle et les outils ont changé, s'il fait encore « IA » et à quoi on le voit, ce qui a coûté ou déçu.
Si tu es bloqué, envoie quand même le message avec ce que tu as et la cause dans `bloquants`.
