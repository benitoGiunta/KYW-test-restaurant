# QA build — stubla / awwwards (avocat-v3, passe build)

Serveur local : `dist/` sur http://127.0.0.1:4866/stubla/awwwards/ (arrêté après les captures).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-build/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-build/stubla-item/` | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-build/stubla-item/planche.png` |
| 404 du site | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-build/404-site/` (pas de report.json) | `/home/user/KYW-test-restaurant/.shots-stubla-awwwards-build/404-site/planche.png` |

La 404 racine (`.shots-stubla-awwwards-build/404/`) n'est pas prise en compte (page des restaurants).

Planches : les options `--colonnes 4 --largeur 480` ont été lues comme fichiers par `planche.py` (messages « ignoré » dans le journal) ; les planches ont été produites avec les valeurs par défaut.

## Chiffres (report.json)

| Mesure | Accueil | Matières |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 84 (img) | 56 (h1) |
| LCP mobile (ms) | 860 (img) | 836 (p) |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 |
| Éléments cachés (WebGL) | aucun | aucun |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier, blocage | non / non | non / non |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 |
| Chargement load desktop / mobile (ms) | 100 / 1650 | 71 / 1619 |

Le contrôle axe de `summary.json` (accueil) signale en plus 1 « noHoverChange » et 1 « colorOnly » ; le FPS desktop est mesuré en headless logiciel (plancher, pas une mesure réelle).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 5 WARN**.

- WARN `/stubla/awwwards/matieres/` : phrase répétée 2 fois « Régularisation fiscale et rapatriement de fonds de l’étranger »
- WARN `/stubla/awwwards/matieres/` : phrase répétée 2 fois « Fatmir Stubla : restructuration et transmission d’entreprises »
- WARN `/stubla/awwwards/matieres/` : phrase répétée 2 fois « Florence Urbain : restructuration, transmission et création d’entreprises »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Le journal de l'audit indique aussi un poids de page max : `/stubla/awwwards/cabinet/` (~291 KB, 235 images).

## Contrôle métier (`agents/avocat/v3/controle-metier.sh stubla awwwards`)

- ALERTE préférentiel (annuaire de la personne ?) : « professionnelle en matière fiscale », « Matières préférentielles », « Droit fiscal »
- à juger : §9 présent dans le texte (« privé, à destination des comptables… », « à la clôture du dossier… », « Reconnu comme expert agréé… », « …traducteur juré, expert-conseil ou avocat extérieur… »), extraits tronqués par le script
- montant sur : pied KYW à surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)
- Liens 200 : `avocats.be/aide-juridique`, `avocats.be/deontologie` ; code de déontologie lié sur 1 page
- Polices tierces : 0 ; 404 du site : `dist/stubla/awwwards/404.html` ; mentions : protection des données présente

Le script indique « 6 pages » ; une seule capture de plus n'est pas faite (voir ci-dessous).

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/stubla/awwwards/` : déjà couverte (accueil) ; à noter que le crawl n'a retenu que 3 pages.
- `/stubla/awwwards/cabinet/`
- `/stubla/awwwards/honoraires/`
- `/stubla/awwwards/mentions/`
- `/stubla/awwwards/rendez-vous/`

## Contrôle visuel (planches ouvertes)

Accueil et Matières : pages réelles, pas de page d'erreur navigateur ; aucun résumé chiffré n'a été fait sur une page d'erreur.
