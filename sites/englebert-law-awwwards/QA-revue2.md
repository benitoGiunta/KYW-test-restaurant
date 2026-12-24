# QA revue 2 — englebert-law / awwwards (avocat-v1)

Build : `scripts/q.sh englebert-law-awwwards-revue2-build` — exit 0, 7 pages, `dist/englebert-law/awwwards/`.
Serveur local : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4502` (arrêté après contrôle).
Journaux : `.logs/englebert-law-awwwards-revue2-{build,shoot,audit,planche-*}.log`.

Note de méthode : le premier lancement des captures a eu lieu sans serveur (commande refusée par le hook, serveur non démarré) ; les chiffres ci-dessous viennent du second lancement, sur serveur actif.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/englebert-law/awwwards/` | `.shots-englebert-law-awwwards-revue2/home/` | `.shots-englebert-law-awwwards-revue2/home/planche.png` |
| Matières `/englebert-law/awwwards/matieres/` | `.shots-englebert-law-awwwards-revue2/englebert-law-item/` | `.shots-englebert-law-awwwards-revue2/englebert-law-item/planche.png` |
| 404 (URL inexistante) | `.shots-englebert-law-awwwards-revue2/404/` | `.shots-englebert-law-awwwards-revue2/404/planche.png` |

Chaque planche : 1920 × 5280 px, 19 images. Les options `--colonnes` et `--largeur` n'ont pas été reconnues par `scripts/planche.py` (lues comme fichiers, « ignoré 4 », « ignoré 480 ») ; la planche a été produite avec la mise en page par défaut.
Le crawl (`--crawl`) a relevé 6 pages, mais la capture n'en a enregistré que 3 (accueil, matières, 404) ; les 3 autres ne sont pas capturées.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds) |
| Contraste à vérifier (contrastNeedsReview) | 16 | 8 | 0 |
| LCP bureau / mobile (ms) | 56 / 908 | 36 / 800 | 32 / 208 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments GL cachés bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / focus non visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / animation active | 0 / non | 0 / non | 0 / non |
| FPS de défilement bureau (headless) | 60 | 60 | — |
| Stabilisation du premier écran (ms) | 2250 | — | — |

Remarques du rapport : les FPS bureau tournent sur GPU logiciel (plancher, non mesure matérielle) ; le LCP mobile est mesuré à 4× de ralentissement CPU, réseau 4G lent.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 2 WARN**.
- WARN `site` : « no robots.txt »
- WARN `site` : « no sitemap »
- Les deux WARN viennent de la recherche à la racine du serveur (`http://127.0.0.1:4502/`), alors que le site vit sous `/englebert-law/awwwards/` ; le build produit pourtant `sitemap-index.xml` dans `dist/englebert-law/awwwards/` (journal de build).
- Audit : 6 pages explorées, poids le plus lourd `/englebert-law/awwwards/matieres/` (~503 Ko ; HTML 4, JS 60 gz, CSS 4 gz, polices 91, images 344).
