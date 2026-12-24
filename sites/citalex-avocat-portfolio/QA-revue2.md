# QA revue 2 — citalex-avocat / portfolio

Build : `scripts/build-site.mjs sites/citalex-avocat-portfolio`, exit 0, 21 pages, sortie `dist/citalex-avocat/portfolio/`.
Serveur local : `serve.mjs dist --port 4501`, HTTP 200 sur `/citalex-avocat/portfolio/`. Serveur arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` (PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers). Résumé : `.shots-citalex-avocat-portfolio-revue2/summary.json`.
Audit : `audit.mjs http://127.0.0.1:4501/citalex-avocat/portfolio/`, journal `.logs/citalex-avocat-portfolio-revue2-audit.log`.

## Pages capturées

La capture a produit 3 dossiers (l'audit a parcouru 20 pages). Planches-contact : `scripts/planche.py` a été lancé, les options `--colonnes` et `--largeur` n'ont pas été lues (traitées comme fichiers), les planches ont été produites en 1920 × 5280 px, 19 images chacune.

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil `/citalex-avocat/portfolio/` | `.shots-citalex-avocat-portfolio-revue2/home/` | `.shots-citalex-avocat-portfolio-revue2/home/planche.png` |
| fiche matière `/matieres/` | `.shots-citalex-avocat-portfolio-revue2/citalex-avocat-item/` | `.shots-citalex-avocat-portfolio-revue2/citalex-avocat-item/planche.png` |
| 404 | `.shots-citalex-avocat-portfolio-revue2/404/` | `.shots-citalex-avocat-portfolio-revue2/404/planche.png` |

## Chiffres (report.json / summary.json)

| Indicateur | accueil | matières (item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes « à vérifier » (axe) | 156 | 71 | 0 |
| LCP bureau (ms) | 84 (h1) | 56 (h1) | 24 (p) |
| LCP mobile (ms) | 908 (p) | 880 (span.ligne__detail) | 216 (p) |
| CLS bureau | 0,022 | 0 | 0 |
| CLS mobile | 0,001 | 0,002 | 0 |
| FPS bureau / mobile (captures) | 60 / 60 | 60 / 60 | 60 / 60 |
| Débordement horizontal | non | non | non |
| Cibles tactiles < seuil | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Texte masqué en mouvement réduit | 0 | 0 | 0 |
| Mouvement en mouvement réduit | non | non | non |
| Focus visible absent | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Piège clavier | non | non | non (le focus quitte la page après « Réalisé par ») |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 1 | 2 (« la page d'accueil », « Réalisé par ») |
| Arrêts clavier relevés | 12 | 12 | 3 |

Remarques de capture : la capture de l'accueil relève « colorOnly » = 2 ; le lien d'évitement « Aller au contenu » est le premier arrêt clavier de l'accueil et de la fiche matière, mais le champ `skipLinkFirst` vaut `false` dans les deux rapports.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 28 WARN** (20 pages parcourues).
- WARN « phrase répétée 2 fois » sur 14 pages : « 10h30 à 12h00, 14h00 à 17h00 » (13 pages : avocats Véronique Dancot et Géraldine Ledoux, huit matières, etc.) ; « Durant les vacances scolaires, le cabinet travaille à bureau fermé les » (page `/rendez-vous/`).
- WARN `site` : pas de `robots.txt`, pas de `sitemap`.
- Page la plus lourde : `/citalex-avocat/portfolio/avocats/`, environ 315 Ko ; 3 HTML, 7 JS (gz), 5 CSS (gz), fonts 142, images 158.
- Le build produit `sitemap-index.xml` dans `sites/citalex-avocat-portfolio/dist` ; l'audit remonte pourtant « no sitemap » (WARN) : écart à vérifier.

## Limites

- La capture n'a couvert que 3 pages sur 20 parcourues par l'audit ; les 17 autres pages n'ont pas de capture ni de planche.
- Les FPS bureau sont mesurés en rendu logiciel headless : plancher, non mesure réelle.
- Le répertoire `dist/` contient des fichiers non suivis d'autres sessions (ex. `dist/paermentier-avocate/…`) ; ils n'ont pas été touchés.
