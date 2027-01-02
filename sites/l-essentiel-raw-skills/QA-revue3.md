# QA revue 3 · l-essentiel · raw-skills

Faits extraits des captures (shoot.mjs --crawl --nav) et de l'audit (audit.mjs). Aucune analyse de design.
Build : `dist/l-essentiel/raw-skills/` (5 pages, exit 0). Serveur local : port 4504, arrêté après captures.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/l-essentiel/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue3/home/planche.png` |
| l-essentiel-item (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue3/l-essentiel-item/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue3/l-essentiel-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue3/404/planche.png` |

Résumé global des captures : `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue3/summary.json`.

## Chiffres par page (report.json)

| Mesure | home | l-essentiel-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Contraste à vérifier (axe) | 5 | 12 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 88 / 1032 | 68 / 912 | 36 / 240 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments en débordement desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus bloqué | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol : changement couleur seul / couvert / sans changement | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 2 |
| Mouvement en reduced motion | non | non | non |

Détail des violations et cibles (404) :
- axe `color-contrast` (serious) : 2 nœuds, dont `h-01 a "la page d'accueil"` et `h-02 a "Réalisé par"`.
- Cible petite : « la page d'accueil » (128x20), desktop et mobile.
- Survol sans changement : `h-01 a "la page d'accueil"`, `h-02 a "Réalisé par"`.

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**.

Lignes FAIL : aucune.

Lignes WARN (6) :
- `/l-essentiel/raw-skills/` : 4 tirets em/en dans le texte visible.
- `/l-essentiel/raw-skills/carte/` : 2 tirets em/en.
- `/l-essentiel/raw-skills/maison/` : 2 tirets em/en.
- `/l-essentiel/raw-skills/infos/` : 12 tirets em/en.
- site : pas de robots.txt.
- site : pas de sitemap.

Page la plus lourde selon l'audit : `/l-essentiel/raw-skills/maison/`, environ 523 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 49, images 463).

## Notes de méthode

- Les planches ont été générées par `scripts/planche.py` avec `--colonnes 4 --largeur 480`. Le script lit ses options de façon approximative : la deuxième passe (syntaxe `--opt=valeur`) a donné une planche de 8526 px de haut contre 5280 px à la première. Les 19 images sont présentes dans les deux cas. Les planches retenues sont celles de la deuxième passe.
- Le crawl a trouvé 4 pages, dont 3 capturées par `shoot.mjs` (home, carte, 404). Le dossier `l-essentiel-item` correspond à `/carte/`.
