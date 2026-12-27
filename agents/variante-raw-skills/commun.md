# Variante raw-skills : socle commun aux 3 phases

4e variante de production depuis l'approche 9 du développement (27/12/2026). C'est le harnais « D5 potentiel » de la R&D design du lot 2. Il a obtenu le meilleur jury des 6 approches testées (6,99 de moyenne, créativité 7 à 7,5) et a été préféré par le porteur à D3 et D4.

Le site est construit **de zéro**, sans gabarit. La direction est tirée d'un objet réel du lieu, et cet objet devient le système graphique du site.

## Ce que tu produis
Un site vitrine **de qualité studio** de 4 à 6 pages dans `sites/<slug>-raw-skills/` (sortie `dist/<slug>/raw-skills/`) :
- accueil ;
- carte, lisible et avec les prix réels ;
- histoire ou esprit du lieu ;
- infos pratiques : horaires, adresse, accès, contact et réservation réelle (téléphone, lien existant).

Contraintes :
- **Responsive** : 390 et 1440 px.
- **Accessible** : contraste AA, clavier, `prefers-reduced-motion`.
- **Rapide** : image principale prioritaire, AVIF/WebP via `astro:assets`.
- **Photos** : celles du dossier, et seulement celles-là.
- **Sans JS** : tout le contenu reste visible sans JS ni animation.

## Règles (prioritaires sur tes habitudes)
- **Faits uniquement depuis `data/restaurants/<slug>/donnees.json`** : noms, prix, horaires, adresse, téléphone, liens, plats, distinctions, fermetures.
  - `photos/`, `site-actuel/` et `dossier.md` servent seulement de **matière visuelle** (objets, matériaux, couleurs, enseigne, logo), jamais de source de faits.
  - **N'invente rien.** Ce qui manque est omis, ou dit en formule client (« Prix affichés sur place »).
  - **Aucun « à confirmer », « source », « non vérifié » ni note de méthode visible.**
- **Indépendance** : ne lis ni ne copie les autres variantes de ce restaurant (`sites/<slug>-portfolio|awwwards|legacy`), ni `gabarits/`.
- **Skills interdites pendant la construction** : `.claude/skills/awwwards`, `hallmark`, et toute skill anti-slop (Anti-Slop, frontend-design, Impeccable en génération, Taste, UI/UX Pro Max). Seules les skills du harnais ci-dessous sont permises. Le détecteur Impeccable sert seulement à mesurer.
- **CLAUDE.md** :
  - pied de page KYW (`@kyw/footer`, un seul logo, jamais surchargé dans la feuille du site) ;
  - `<meta name="robots" content="noindex">` sur chaque page ;
  - mention « Maquette KYW, certaines données sont illustratives », une seule fois par page, en bas ;
  - `scripts/q.sh <nom> <commande>` pour curl, npx et node ;
  - lectures sobres ;
  - Chromium préinstallé (`/opt/pw-browsers/chromium`), jamais `playwright install`.
- **Stack** :
  - Astro statique, HTML/CSS/JS vanilla, pas de React.
  - Aucune dépendance npm nouvelle, hormis un outil en ligne de commande lancé par `npx` (jamais ajouté au package.json).
  - Polices auto-hébergées en woff2 (R19).
  - Chemins internes relatifs à `import.meta.env.BASE_URL`.
  - `package.json` : nom `<slug>-raw-skills`, dépendance `"@kyw/footer": "workspace:*"`.
  - `astro.config.mjs` identique à celui des autres sites du dépôt : site et base injectés par `KYW_SITE` et `KYW_BASE`, sitemap. Le contrôle R19 se fait par script (`sites/<slug>-raw-skills/verifier-livraison.mjs`) lancé après le build.
  - Build : `scripts/q.sh <slug>-raw-skills-build node scripts/build-site.mjs sites/<slug>-raw-skills`.
- **Jamais** `pnpm-lock.yaml` dans un commit.

## Le harnais (tout est dans ce dossier)
- `agents/variante-raw-skills/regles.md` : le socle **R1 à R20**, obligatoire, et le **contrôle** (section C). En cas de conflit, il prime sur tout le reste.
- `agents/variante-raw-skills/outils.md` : la boîte à outils O1 à O12. Choisis-en 3 à 6, et justifie chaque outil retenu ou écarté.
- `agents/variante-raw-skills/skills/` : skills figées, avec leurs licences.
  - `website-art-direction` : direction ancrée dans le lieu.
  - `section-layout-systems`, avec `website-operating-rules/references/` : plan de sections.
  - `design-imagery-photography` : direction photo.

  Copie-les dans `~/.claude/skills/`, jamais dans le dépôt. Si l'outil Skill ne les voit pas, lis leur SKILL.md et applique-le à la lettre.
- **Socle D**, à télécharger au niveau utilisateur (`~/.claude/skills/`) par `scripts/q.sh dl-<nom> curl -sL https://codeload.github.com/<owner>/<repo>/tar.gz/<commit>`, dans un dossier temporaire neuf (`mktemp -d`) :
  - **Refero** : `referodesign/refero_skill` @ 89174b8, références embarquées, sans MCP.
  - **DESIGN.md** : `google-labs-code/design.md` @ 326ec86, puis `npx @google/design.md lint` et `export` en variables CSS.
  - **web-typography** : `wondelai/skills` @ 5702729, dossier `web-typography`.
  - **Modern Web Guidance** : `npx modern-web-guidance@latest search/retrieve`.
  - **Emil Kowalski** : `emilkowalski/skills` @ 3ee2f06 (emil-design-eng, improve-animations, choreograph, fix-layout-shift). « animate » et « review-animations » n'existent plus.

## Fichiers à tenir dans `sites/<slug>-raw-skills/`
- `DIRECTION.md` : audit, 3 directions, choix motivé, objet directeur avec son fichier photo.
- `DESIGN.md` : implementation principles, palette du lieu, R1 à R20 dans « Do's and Don'ts », composants de l'objet (R1), « Outils raw-skills ».
- `PLAN-SECTIONS.md` : pour chaque section, la forme du contenu et le motif.
- `CONTROLE.md` : tableau R1 à R20 (tenu ou échec, avec preuve), relecture R20.
- `ETAT.md` : fait, reste, décisions.
