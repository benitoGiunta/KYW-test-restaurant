# QA revue 1 : paermentier-avocate, variante portfolio

Build : `scripts/q.sh paermentier-avocate-portfolio-revue1-build` (exit 0, 12 pages, `dist/paermentier-avocate/portfolio/`).
Serveur local : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4501`, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` (exit 0). Trois dossiers de pages capturés, chacun avec `report.json`.
Audit : `audit.mjs http://127.0.0.1:4501/paermentier-avocate/portfolio/` (exit 1 : voir section Audit).

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/paermentier-avocate/portfolio/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue1/home/planche.png` |
| Les avocates `/paermentier-avocate/portfolio/avocats/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue1/paermentier-avocate-item/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue1/paermentier-avocate-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue1/404/planche.png` |

Note sur les planches : `scripts/planche.py` interprète mal `--colonnes` et `--largeur` (les valeurs sont lues comme fichiers, « ignoré 4 », « ignoré 480 »). Les planches ont été produites avec les valeurs par défaut (1920 × 5280 px, 19 images chacune).

## Chiffres par page

| Mesure | Accueil | Les avocates | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : `color-contrast`, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contraste « à vérifier » (axe) | 12 | 5 | 0 |
| LCP desktop (ms) | 124 | 72 | 44 |
| LCP mobile (ms, throttled) | 868 | 888 | 232 |
| CLS desktop | 0,007 | 0 | 0 |
| CLS mobile | 0,02 | 0,005 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 × 20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage du focus | non | non | non |
| Clavier : lien d'évitement en premier | non (mesure `skipLinkFirst` = false) | non | non |
| Arrêts de tabulation | 12 | 12 | 3 |
| Survol : sans changement | 0 | 0 | 2 |
| Survol : changement de couleur seul | 3 | 2 | 0 |
| Survol : zone recouverte | 1 (« Les matières ») | 0 | 0 |
| Curseur personnalisé | oui | oui | non |
| Mouvement réduit : texte masqué | 1 | 1 | 0 |

Les mesures `skipLinkFirst` = false alors que le premier arrêt de tabulation est « Aller au contenu » sur l'accueil : la mesure du rapport ne reconnaît pas ce lien. À vérifier dans le script avant d'en tirer une conclusion.

Mesures de l'accueil : `glOn` = false, `loadMs` = 101 ms (desktop), 1925 ms (mobile). `settledMs` = 2287 ms (desktop), 3868 ms (mobile). Hauteur de page : 8731 px (desktop), 8703 px (mobile). Hauteur de la page Les avocates et de la 404 : voir `report.json` de chaque dossier.

Notes du rapport : les FPS desktop sont mesurés sur GPU logiciel (valeurs indicatives). Le mobile tourne avec un ralentissement CPU ×4 en 4G lente.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap »)
- Pages explorées : 11 (dont la navigation interne)
- Poids de la page la plus lourde : environ 198 Ko (HTML 4, JS 62 Ko gz, CSS 5 Ko gz, polices 117, images 11)
- Erreur du contrôle initial : la première exécution a échoué car le serveur n'était pas encore démarré (« 2 FAIL, 0 WARN »). Le journal a été écrasé par la seconde exécution, qui est la seule retenue.

## Captures : écarts relevés

- Captures de la 404 : 3 arrêts clavier, 1 cible tactile trop petite (« la page d'accueil », 128 × 20 px), 1 violation de contraste axe (pied de page KYW, `.kyw-footer__note`).
- Captures de l'accueil : 3 éléments en survol changeant seulement la couleur (« & Cabinet », « Droit civil », le nom de l'agence), 1 zone recouverte (« Les matières »).
