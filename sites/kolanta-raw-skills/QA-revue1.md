# QA revue 1 : kolanta-raw-skills (captures, faits uniquement)

Build : `node scripts/build-site.mjs sites/kolanta-raw-skills` : exit 0 (5 pages construites, dist/kolanta/raw-skills/).
Serveur de contrôle : `serve.mjs dist --port 4504`, arrêté après usage.

## Pages capturées (shoot.mjs --crawl --nav)

Le journal de capture indique 3 dossiers ; l'audit a crawlé 4 pages (voir plus bas).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/kolanta/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue1/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue1/home/planche.png` |
| `/kolanta/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue1/kolanta-item/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue1/kolanta-item/planche.png` |
| Page inexistante (404, `__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue1/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-kolanta-raw-skills-revue1/404/planche.png` |

Fichiers de synthèse : `.shots-kolanta-raw-skills-revue1/summary.json`. Journal : `.logs/kolanta-raw-skills-revue1-shoot.log`.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 19 contrast à vérifier) | 0 (serious 0 ; 184 contrast à vérifier) | 1 violation `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (min 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 88 / 928 (img.arche__img) | 84 / 908 (img.arche__img) | 36 / 232 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders bureau) | 0 | 0 | 0 |
| Cibles tactiles < 24 px mobile | aucune | aucune | 1 : « la page d'accueil » 128x20 |
| Clavier : focus invisible / sans focus visible / lien d'évitement absent / piège | aucun / aucun / non / non | aucun / aucun / non / non | aucun / aucun / non / non |
| Survol : changement absent | aucun | aucun | 2 : h-01 « la page d'accueil », h-02 « Réalisé par » |
| Mouvement réduit : texte masqué / animation active | 0 / non | 0 / non | 0 / non |
| Poids de page (audit) | voir ci-dessous | | |

Le 404 est le seul dossier où l'axe remonte une violation. Les nœuds signalés sont dans le pied KYW (`.kyw-footer__note`), composant partagé à ne pas surcharger dans la feuille du site.

## Audit (audit.mjs)

Résultat : **0 FAIL, 3 WARN** (4 pages crawlées).

- WARN `/kolanta/raw-skills/` : phrase répétée 2 fois : « Chaussée de Dinant 717, 5100 Wépion ».
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.
- Poids le plus lourd : `/kolanta/raw-skills/maison/` (~757 Ko ; HTML 4, JS 1 gz, CSS 6 gz, polices 37, images 709). Cette page n'est pas dans les captures de cette passe.

Note : le crawl a trouvé 4 pages ; seules 3 ont été capturées (la page `maison/` ne l'a pas été).
