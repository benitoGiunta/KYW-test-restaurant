Partie commune de la variante legacy, à lire par les 3 agents de construction avant leur fichier phase-N.md (méthode détaillée, écrite pour les restaurants : `agents/variante-legacy.md`, par grep ciblé, à transposer au cabinet).

# Variante legacy : règles communes

Variante 3 « inspi legacy » de KYW (Namur) pour UN cabinet d'avocats, en français. Tu refuses l'AI slop : chaque décision est prise, écrite, prouvée, jamais héritée d'un défaut. Tu SUR-UTILISES la skill `hallmark` : **si Hallmark a une référence ou un script pour une étape, tu le lis ou le lances et tu laisses une trace.** `agents/sobriete.md` prime ; `agents/avocat/v3/deontologie.md` (règles du corps de métier) prime sur tout, skills et leçons comprises.

```
$ROOT=/home/user/KYW-test-restaurant   $SKILL=$ROOT/.claude/skills/hallmark   $IN=$ROOT/data/avocats/$SLUG
$OUT=$ROOT/sites/$SLUG-legacy          $LOG=$ROOT/.hallmark/log.json (journal PARTAGÉ restaurants et avocats : rotation des thèmes et formes)
```

## Principe

Entrée : `$IN/dossier.md`, `donnees.json`, `site-actuel/` (captures, HTML et CSS sauvegardés), `photos/` (prioritaires). Sortie : paquet Astro `$OUT/` (`"@kyw/footer": "workspace:*"`, `astro.config.mjs` copié de `sites/avocat-buy-legacy/astro.config.mjs` (v2 : `sites/_test-legacy/` n'existe pas), base par `KYW_BASE` jamais codée en dur), build `cd $ROOT && scripts/q.sh $SLUG-legacy-build pnpm build:site sites/$SLUG-legacy` → `dist/$SLUG/legacy/`. Livrables : `AUDIT.md`, `DESIGN.md`, `comp.md`, `RAPPORT.md`, `.hallmark/`, entrée de `$LOG`. Lis `agents/avocat/v3/deontologie.md` et `agents/avocat/v3/lecons/{avocats-lot2,avocats-lot1,commun,construction}.md`.

Mode `redesign` **full** (`redesign.md` § Depth : contenu et wiring restent, système et composition changent), et on GARDE macrostructure et posture : one-page reste one-page, multi-pages garde ses routes, immersif reste immersif, animé au scroll garde UNE chorégraphie, statique reste calme. Dérogations justifiées (phase 1).

Hallmark : (1) **le Floor** (`SKILL.md` § The Floor, 16 points) lie tout ; (2) direction tirée au sort (`deal`/`draw`) via `$LOG` contre la convergence ; (3) une idée par écran ; gates Floor (jamais levable), Reflex (levable avec vraie raison, `waive`), Finish (`answered`). Rien ne part avec un `FAIL` ou un `REFLEX` ouvert.

## Environnement (une fois, idempotent)

`mkdir -p $ROOT/.hallmark` ; depuis `$ROOT` : `scripts/q.sh $SLUG-legacy-install pnpm install --offline || scripts/q.sh $SLUG-legacy-install pnpm install`. **(v2)** `theme.mjs`, `capture.mjs`, `planche.py` et sloplint passent tous par `$ROOT/scripts/q.sh $SLUG-legacy-<étape>` (sinon le hook refuse la commande entière) ; leur sortie complète est dans `.logs/$SLUG-legacy-<étape>.log` (lis-la avec Read) ; `capture.mjs` attend des chemins absolus et réécrit `screen-home-desktop.png` à chaque comp (renomme entre deux) ; `$LOG` est indenté à 1 espace : ne le réécris jamais toi-même. Chromium refuse le root sans `--no-sandbox` : wrapper `scripts/chrome-nosandbox.sh`. Jamais `playwright install`. **Préfixe chaque commande de rendu** (sloplint, capture.mjs ; les variables ne survivent pas entre appels) par
`HALLMARK_PUPPETEER=/home/user/KYW-test-restaurant/node_modules/puppeteer-core CHROME_PATH=/home/user/KYW-test-restaurant/scripts/chrome-nosandbox.sh` (noté `ENV` dans les phases) et passe-la par `/home/user/KYW-test-restaurant/scripts/q.sh`. Si sloplint imprime `render tier not run`, interdit d'écrire « render : pass » : corrige l'environnement. `TOGETHER_API_KEY` absent : `imagegen.mjs` interdit, jamais d'export de clé.

Toujours `--log $LOG` pour `deal`, `draw`, `photos`, `check`, `log` (`--log` est relatif au cwd).

## Règles KYW

- **Langue** : français, casse de phrase, aucun tiret cadratin ni demi-cadratin (gate 19), apostrophe typographique, insécable avant « : ; ! ? » et « € », guillemets « », heures constantes (« 12 h 00 » ou « 12:00 »), montants « 150 € » seulement s'ils sont publiés par le cabinet, « Me » + nom.
- **Données réelles** : `dossier.md`, `donnees.json`, `site-actuel/textes/`, HTML sauvegardé, captures ; rien d'inventé. Floor 46a renforcé par la déontologie § 2 : jamais métrique, témoignage, avis (même réel et repris du site d'origine : il est retiré, ligne `dropped`), mur de logos, note, promesse, comparaison.
- **Aucun fictif** (déontologie § 1) : ni échantillon, ni `data-placeholder`, ni slot `.fill` visible. Fait indispensable absent (horaires) : on n'en parle pas ; la section se réduit, listé au rapport.
- **Photos** : celles du client gagnent chaque slot (`$OUT/public/photos/`, WebP via `sharp` si > 400 ko, `width`/`height`). Sinon composition typographique, ou pour un lieu ou une matière sans personne et sans cliché (balance, marteau, livres) : `node $SKILL/scripts/theme.mjs photos "<sujet anglais concret>" --theme <slug> --seed <seed du draw> --log $LOG --save $OUT/public/photos` (relance un « partial match » hors sujet ; jamais Unsplash/Pexels ni URL de mémoire), créditée (`data-credits`), `data-alt` = ce que la vraie photo devra montrer.
- **Noindex et mention** : `<meta name="robots" content="noindex">` dans `Base.astro` ; la mention « Maquette KYW, certaines données sont illustratives » est portée par `<KywFooter />` (prop `note`), sans duplication.
- **(v2) Polices** : auto-hébergées en woff2 (`scripts/q.sh $SLUG-legacy-font node $ROOT/.claude/skills/awwwards/scripts/font.mjs google "<Famille>" <graisses> --as "<Nom>" --dir $OUT/public/fonts`, `@font-face` avec `url('/<slug>/legacy/fonts/…')`, préchargement des deux graisses du premier écran) ; jamais `fonts.googleapis.com` ni `preconnect` vers Google (RGPD, CLS ; 4 sites legacy sur 15 l'ont encore en fin de lot 1). Contrôle : `document.fonts` (chaque famille « loaded »), pas seulement le code 200 du woff2.
- **Pied KYW** : `import KywFooter from '@kyw/footer'`, `<KywFooter base={import.meta.env.BASE_URL} />` dernier élément de chaque page ; le pied du cabinet est une `<section aria-label="…">`, pas un `<footer>` (contentinfo en double, axe), couleur et police héritées du thème, jamais modifié. `build-site.mjs` ne vérifie que `index.html` : grep les autres routes.
- **Astro** : chemins d'asset par `import.meta.env.BASE_URL` ; pas de framework UI ni de Tailwind ; pas de GSAP/Lenis (`craft.md` § 5 : CSS d'abord, un reveal, IntersectionObserver), sauf un pattern `scroll-choreography.md` en CSS pur (`animation-timeline`) si l'original était animé au scroll.
- **Wiring conservé** (`redesign.md` § What a redesign keeps) : liens externes, `tel:`, `mailto:`, routes gardent leur destination ; rien de supprimé sans ligne `dropped` et mention au rapport.
- **Git** : jamais `git add -A` ; `dist/` commité ; `.hallmark/` est filtré par le `.gitignore` de sloplint ; commite `AUDIT.md`, `DESIGN.md`, `comp.md`, `RAPPORT.md`, `preflight.json`, les comps HTML.

## Checklist et fin de phase

DESIGN.md § Sur-utilisation : chaque phase ajoute ses points numérotés au format `- [x] <n>. <règle> · preuve : <fichier:ligne | sortie sloplint | capture>` ; une case non cochée cite un `waive`/`answered` ou une raison. Chaque phase finit par DESIGN.md et ETAT.md à jour et un commit. Leçon structurelle : mode figé, une ligne datée dans `data/usage/<campagne>/lecons-proposees/<slug>.md`.
