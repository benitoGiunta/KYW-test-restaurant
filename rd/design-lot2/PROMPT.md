# R&D design · restaurant `__SLUG__` (lot 2) · 4 sites de zéro (A, B, C, D)

Tu es une session imbriquée lancée par la session mère « KYWG - nouvelles skills ». Langue : français.
C'est de la **R&D** : on compare des skills de design en construisant **de zéro** 4 sites du même restaurant, sans toucher à notre méthode de production. Même cadre que la R&D anti-slop (`rd/antislop-lot2/PROMPT.md`).

## Règles (prioritaires sur agents/production)
- Ne suis PAS `agents/production/`. Respecte CLAUDE.md pour : pied de page KYW (`@kyw/footer`, un seul logo), `<meta name="robots" content="noindex">` sur chaque page, mention « Maquette KYW, certaines données sont illustratives », hooks du dépôt (`scripts/q.sh <nom> <commande>` pour curl/npx, lectures sobres), Chromium préinstallé (`/opt/pw-browsers/chromium`, jamais `playwright install`).
- **Aveugle** : ne lis ni ne copie AUCUN site existant de ce restaurant (`sites/__SLUG__-*`, `dist/__SLUG__*`), ni `gabarits/`, ni `DESIGN.md` existants. N'utilise PAS les skills du dépôt `.claude/skills/awwwards`, `hallmark`, ni aucune skill anti-slop (Anti-Slop, frontend-design, Impeccable en génération, Taste, UI/UX Pro Max). Seules les skills de l'approche concernée sont permises (`jury` et le détecteur Impeccable servent uniquement à mesurer, à la fin).
- Sources autorisées : `data/restaurants/__SLUG__/` (`donnees.json`, `dossier.md`, `photos/`, `site-actuel/`) et le composant `packages/kyw-footer` (pour savoir l'intégrer). **N'invente aucun fait** (prix, horaires, plats, adresses, avis, chiffres) ; ce qui manque est omis ou marqué « à confirmer ».
- N'écris RIEN dans `data/`, `agents/`, `scripts/`, `gabarits/`, `packages/`, `.claude/`. Pas de `pnpm index`. **Pas de publication** (`scripts/publier.sh` interdit).
- Stack : Astro statique, HTML/CSS/JS vanilla (pas de React), aucune dépendance npm nouvelle hormis ce que la skill exige pour un outil en ligne de commande lancé par `npx` (jamais ajouté au package.json). Polices : Google Fonts auto-hébergées ou CDN Google Fonts. Chemins internes relatifs à `import.meta.env.BASE_URL` (jamais de chemin absolu en dur : la base est injectée par le build).
- Branche `claude/rd-antislop-lot2`. Commits en français à l'impératif ; ne commite que `sites/__SLUG__-design-{a,b,c,d}-portfolio/` et `dist/__SLUG__-design-{a,b,c,d}/` (jamais `pnpm-lock.yaml`). Push : `git pull --rebase origin claude/rd-antislop-lot2` puis `git push origin claude/rd-antislop-lot2`, jusqu'à 4 essais.

## Le brief commun (identique pour A, B, C, D)
Un site vitrine **de qualité studio** pour __SLUG__, de 4 à 6 pages : accueil, carte (lisible, prix réels), histoire/esprit, infos pratiques (horaires, adresse, accès, contact/réservation réelle : téléphone, lien existant). Responsive (390 et 1440 px), accessible (contraste AA, clavier, `prefers-reduced-motion`), rapide (image principale prioritaire, AVIF/WebP via `astro:assets` si possible). Utilise les vraies photos du dossier. Même temps de soin pour les 4.

## Les 4 approches (une seule skill-set par site)
| Site | Dossier | Skills autorisées |
|---|---|---|
| A | `sites/__SLUG__-design-a-portfolio` | **Refero skill** (referodesign/refero_skill), références embarquées gratuites ; pas d'abonnement |
| B | `sites/__SLUG__-design-b-portfolio` | **Skills d'Emil Kowalski** (emilkowalski/skills : emil-design-eng, animate, review-animations, fix-layout-shift, et les autres du dépôt utiles à un site) |
| C | `sites/__SLUG__-design-c-portfolio` | **Trio** : Google **DESIGN.md** (google-labs-code/design.md ; écris le DESIGN.md du restaurant, `npx @google/design.md lint`, `export` en variables CSS) + **web-typography** (wondelai/skills, dossier `web-typography`) + **Modern Web Guidance** (GoogleChrome/modern-web-guidance ; `npx modern-web-guidance@latest search/retrieve`) |
| D | `sites/__SLUG__-design-d-portfolio` | **Portfolio complet**, dans cet ordre : Refero (direction) → DESIGN.md + web-typography (système) → Modern Web Guidance (implémentation) → Emil (mouvement et finition) |

(Le suffixe `-portfolio` n'est qu'une contrainte de nommage de `scripts/build-site.mjs` ; la sortie est `dist/__SLUG__-design-X/portfolio/`.)

### Installation des skills
Au niveau utilisateur (`~/.claude/skills/`), jamais dans le dépôt : télécharge chaque dépôt par `curl -sL https://codeload.github.com/<owner>/<repo>/tar.gz/<branche>` (via q.sh, dans un dossier temporaire neuf ; essaie `main` puis `master`), lis son README et installe comme il le décrit pour Claude Code. Si l'outil Skill ne les voit pas, **lis leurs SKILL.md et applique-les à la lettre**. Note la version (commit via `git ls-remote` ou date).

### Parallélisme et isolement
Lance si possible les 4 constructions en parallèle avec l'outil Agent (un sous-agent par site, `run_in_background`), chacun ne recevant que le brief, ses skills et les sources autorisées ; sinon fais-les l'une après l'autre. Chaque site part d'un squelette Astro minimal neuf : `package.json` (nom unique `__SLUG__-design-x-portfolio`, dépendance `"@kyw/footer": "workspace:*"`), `astro.config.mjs` identique à celui des autres sites du dépôt (site/base injectés par `KYW_SITE`/`KYW_BASE`, sitemap), puis `pnpm install` (sans commiter le lockfile ; si le lien `node_modules/@kyw/footer` manque, crée-le). Construis avec `pnpm build:site sites/__SLUG__-design-x-portfolio`.

## Mesures (pour chacun des 4 sites)
1. **Impeccable** (mêmes réglages que l'anti-slop) : `DO_NOT_TRACK=1 scripts/q.sh imp-__SLUG__-dx npx -y impeccable@4.13.20 detect --json --no-config dist/__SLUG__-design-x/portfolio/` → pages, total, slop, quality, top 5 antipatterns.
2. **jury** (`.claude/skills/jury/SKILL.md`, mesure seulement) sur le build local servi par `serve.mjs` : note globale et les 4 notes Design, Usability, Creativity, Content, plus LCP, CLS et erreurs axe de l'accueil. Le critique doit rester aveugle au code (sous-agent frais, comme la skill l'exige).
3. Pour référence, **jury** aussi sur la variante existante `dist/__SLUG__/awwwards/` (mesure seule, sans rien modifier).
4. Une capture d'accueil desktop (1440) par site, gardée dans `sites/__SLUG__-design-x-portfolio/apercu.png` (≤ 400 Ko).

## Compte rendu
Commit + push, puis **un seul message** à la session mère via `send_message` (session_id `@parent`), d'abord ce JSON valide :
```json
{"slug":"__SLUG__","commit":"<hash>","skills":{"refero":"<version>","emil":"<version>","designmd":"<version>","web_typography":"<version>","mwg":"<version>"},
 "reference_awwwards":{"jury":{"global":0,"design":0,"usability":0,"creativity":0,"content":0}},
 "sites":{
  "A":{"pages":0,"impeccable":{"total":0,"slop":0,"quality":0,"autres":0,"top":["antipattern:n"]},"jury":{"global":0,"design":0,"usability":0,"creativity":0,"content":0,"lcp_ms":0,"cls":0,"axe":0},"direction":"une phrase : le parti pris visuel","apport_skill":["…3 puces max : ce que la skill a réellement changé…"],"alertes":["…"],"duree_min":0},
  "B":{…},"C":{…},"D":{…}},
 "bloquants":["…"]}
```
puis 4 lignes maximum : quel site est le meilleur et pourquoi, ce que chaque skill a réellement apporté, ce qui a coûté ou déçu.
Si tu es bloqué, envoie quand même le message avec ce que tu as et la cause dans `bloquants`.
