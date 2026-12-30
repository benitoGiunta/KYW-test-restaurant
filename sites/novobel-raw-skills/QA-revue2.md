# QA revue 2 : novobel / raw-skills (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/novobel-raw-skills` OK (6 pages construites, sortie `dist/novobel/raw-skills/`).
Serveur : `serve.mjs dist --port 4504` (arrêté après la passe).
Journaux : `.logs/novobel-raw-skills-revue2-{build,shoot,audit,planche}.log`.

## Pages capturées (shoot.mjs --crawl --nav)

Le crawl de l'audit trouve 5 pages (`/`, `/metier/`, `/projets/`, `/maison/`, `/contact/`). La capture n'a produit que 3 dossiers : `home`, `novobel-item` (= `/metier/`) et `404`. Les pages `/projets/`, `/maison/`, `/contact/` ne sont pas capturées dans cette passe.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/novobel/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue2/home/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue2/home/planche.png` |
| Métier `/novobel/raw-skills/metier/` | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue2/novobel-item/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue2/novobel-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue2/404/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue2/404/planche.png` |

Planches : chaque planche fait 1920 x 5280 px, 19 images. Les options `--colonnes 4 --largeur 480` ne sont pas lues par `scripts/planche.py` : elles sont prises pour des fichiers d'entrée (`ignoré 4`, `ignoré 480`) et la mise en page par défaut s'applique.

## Chiffres des report.json

| Mesure | Accueil | Métier | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à vérifier | 0 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 132 | 88 | 44 |
| LCP mobile (ms, throttled) | 924 | 880 | 228 |
| LCP element desktop / mobile | img / img | img / img | p / p |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué (stuck) | non | non | non |

Détail des violations :
- 404 : `color-contrast` (serious), nœuds `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- 404 : cible tactile trop petite : « la page d'accueil » 128 x 20 px (desktop et mobile).

Remarque : le drapeau « lien d'évitement en premier » vaut `false` sur les trois pages.

## Audit (audit.mjs)

Résultat final : 0 FAIL, 7 WARN.
- WARN « missing twitter:card » sur `/`, `/metier/`, `/projets/`, `/maison/`, `/contact/` (5).
- WARN « no robots.txt » (site).
- WARN « no sitemap » (site). Le build a pourtant écrit `sitemap-index.xml` dans `dist/` ; à vérifier si l'audit cherche `sitemap.xml`.

Poids de la page la plus lourde : `/metier/`, environ 563 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 40, images 513).
