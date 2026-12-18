# QA revue 3 — grains-de-folie-awwwards (faits)

Build : `scripts/q.sh grains-de-folie-awwwards-revue3-build` exit 0 (5 pages, `dist/grains-de-folie/awwwards/`).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`, arrêté après captures.
Captures : `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue3/` (`summary.json` à la racine).
Note : la première tentative a échoué (serveur tué à la fin du premier appel Bash, ERR_CONNECTION_REFUSED) ; la seconde a abouti.
Le crawl a trouvé 4 pages ; le shoot en a photographié 3 (accueil, carte, 404).

## Planches (planche-contact)

- Accueil : `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue3/home/planche.png`
- Carte (`/carte/`) : `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue3/grains-de-folie-item/planche.png`
- 404 : `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue3/404/planche.png`

Les planches sont générées en 1920 x 5280 px, sans les options `--colonnes 4 --largeur 480` : `scripts/planche.py` lit ses options par un `zip` sur les arguments positionnels et les prend pour des fichiers (« ignoré 4 », « ignoré 480 »).

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations / nœuds) | CLS desk / mob | LCP desk / mob | Débordement desk / mob | Cibles < 24px desk / mob | FPS scroll desk / mob |
|---|---|---|---|---|---|---|---|---|
| Accueil `/` | 0 | 0 | 0 | 0 / 0 | 68 ms (p.lead) / 2472 ms (img) | non / non | 0 / 0 | 60 / 60 |
| Carte `/carte/` | 0 | 0 | 0 | 0.001 / 0 | 52 ms (h2.n) / 908 ms (p.lead) | non / non | 0 / 0 | 60 / 60 |
| 404 | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) | 0 / 0 | 28 ms (p) / 212 ms (p) | non / non | 1 / 1 (« la page d'accueil » 128x20) | 61 / 60 |

- Accueil : `mobile.settledMs` 4491 ms ; `contrastNeedsReview` 44 ; éléments cachés (GL) 0 ; `reduced` : hiddenText 0, moving false.
- Carte : `mobile.settledMs` 5192 ms ; `contrastNeedsReview` 22 ; éléments cachés 0 ; `reduced` : hiddenText 0, moving false.
- 404 : `contrastNeedsReview` 0 ; éléments cachés 0 ; `reduced` : hiddenText 0, moving false ; `mobile.settledMs` 2315 ms ; frame la plus lente mobile 33 ms.

## Clavier (keyboard)

| Page | Ordre de tabulation (début) | skipLinkFirst | Focus invisible / absent | Piège de focus |
|---|---|---|---|---|
| Accueil | « Aller au contenu », « Grains de Folie », « Formules », « Histoire », « Devis », … | false | 0 / 0 | non |
| Carte | « Aller au contenu », « Grains de Folie », « Formules », « Histoire », « Devis », … | false | 0 / 0 | non |
| 404 | « la page d'accueil », « Réalisé par », puis sortie de la page | false | 0 / 0 | non |

`skipLinkFirst` vaut false alors que le premier arrêt de tabulation est « Aller au contenu » sur l'accueil et la carte : la valeur est à interpréter avec le champ tel que l'outil le calcule.

## Audit (audit.mjs)

- Dernière exécution (log 09:27) : **0 FAIL, 2 WARN**, 4 pages crawlées, poids le plus lourd : accueil ~883 KB (HTML 5, JS 61 gz, CSS 6 gz, polices 75, images 737).
- WARN : `site` « no robots.txt » ; WARN : `site` « no sitemap » (le sitemap est pourtant généré dans `dist/` par Astro : `sitemap-index.xml`, à vérifier côté audit).
- Une première exécution de l'audit, faite serveur arrêté, donnait 2 FAIL (« start page did not load ») : elle est obsolète, la seconde exécution fait foi.

## Points à noter (faits, sans analyse de design)

- Le 404 porte 1 violation axe `color-contrast` (serious, 2 nœuds) et 1 cible tactile de 128x20 px (lien « la page d'accueil ») sur desktop et mobile.
- Les chiffres FPS desktop sont ceux d'un rendu logiciel headless (plancher, non mesure réelle).
- Les 3 pages photographiées : `grains-de-folie-item` correspond à `/carte/` (crawl : 4 pages, shoot : 3 pages ; la 4e page crawlée n'a pas été photographiée, son nom n'est pas consigné dans ce résumé).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Seuls ajouts : ce fichier, les captures et planches dans `.shots-grains-de-folie-awwwards-revue3/`, et les journaux dans `.logs/`.
