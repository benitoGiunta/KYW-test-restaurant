# QA revue 1 : o-poke, variante portfolio (faits)

Build : `scripts/build-site.mjs sites/o-poke-portfolio`, exit 0 (5 pages, dist/o-poke/portfolio/).
Serveur local : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4501`, arrêté après contrôle.
Captures : `shoot.mjs --crawl --nav` (3 dossiers). Audit : `audit.mjs` (4 pages crawlées).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/o-poke/portfolio/` | `/home/user/KYW-test-restaurant/.shots-o-poke-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-o-poke-portfolio-revue1/home/planche.png` |
| Carte `/o-poke/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-o-poke-portfolio-revue1/o-poke-item/` | `/home/user/KYW-test-restaurant/.shots-o-poke-portfolio-revue1/o-poke-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-o-poke-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-o-poke-portfolio-revue1/404/planche.png` |

Commander et Contact : pas de dossier de captures (le crawl de `shoot.mjs` n'en a produit que 3). Ils sont couverts par l'audit uniquement.
Planches : 19 images chacune, 1920 px de large. Le script `planche.py` traite `--colonnes 4 --largeur 480` comme des fichiers ignorés (« ignoré 4 », « ignoré 480 ») et applique quand même les options.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 règle (`color-contrast`, 1 sérieux) |
| Axe : contrastes à vérifier | 25 | 15 | 0 |
| CLS desktop / mobile | 0,034 / 0,049 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 60 / 1104 | 76 / 1040 | 24 / 212 |
| LCP élément desktop / mobile | `p.hero__slogan` / `p.hero__slogan` | `h1` / `p.lead` | `p` / `p` |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil », 128x20) |
| Éléments cachés (WebGL) | 0 | 0 | 0 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| Texte caché (mouvement réduit) | 0 | 0 | 0 |
| FPS défilement (pire frame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |

Accueil : titre `O'Poké | Poké bowls à Namur`, h1 « Poké bowls, bento & gyoza », 12 arrêts clavier.
Carte : titre `La carte | O'Poké`, h1 « La carte », 12 arrêts clavier.
404 : titre `Page introuvable · KYW`, lien « Réalisé par » présent dans l'ordre de tabulation, puis sortie de la page.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 10
  - Phrase répétée (horaires, 4 pages) : « Horaires du jour Midi et soir, du mercredi au dimanche Marché Saint-Ré » (2 fois par page) et « 11:30 à 14:15, 17:30 à 21:15 » (5 à 10 fois par page). Pages : `/`, `/carte/`, `/commander/`, `/contact/`.
  - Site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde (`/`) : environ 343 Ko ; HTML 6, JS 74 (gz), CSS 7 (gz), polices 69, images 187.
