# QA build : sabai-sabai / portfolio

Faits seulement. Build : `scripts/build-site.mjs`, exit 0, 7 pages construites (404, carte, formules, histoire, index, plats, reservation). Serveur local `dist/` sur 127.0.0.1:4501 (PID 13666, arrêté).

## Captures et planches

Le shoot n'a capturé que 3 dossiers (`--crawl` a visité 6 pages, l'audit en a crawlé 6).

| Dossier | Page capturée | Captures | Planche |
|---|---|---|---|
| `.shots-sabai-sabai-portfolio-build/home/` | `/sabai-sabai/portfolio/` | 39 | `.shots-sabai-sabai-portfolio-build/home/planche.png` |
| `.shots-sabai-sabai-portfolio-build/sabai-sabai-item/` | `/sabai-sabai/portfolio/carte/` (nom de dossier issu du shoot) | 39 | `.shots-sabai-sabai-portfolio-build/sabai-sabai-item/planche.png` |
| `.shots-sabai-sabai-portfolio-build/404/` | `/__shoot-missing-page-…` (page 404) | 27 | `.shots-sabai-sabai-portfolio-build/404/planche.png` |

Planches générées 1920 x 5280 px, 19 images chacune. Le script `planche.py` a lu `4`, `480` et les valeurs de `--colonnes` / `--largeur` comme des fichiers (« ignoré ») : les flags ne sont pas pris en compte, disposition par défaut.

Dossiers de captures des pages non shootées (formules, histoire, plats, reservation) : absents.

## Chiffres par page (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à revoir (contraste) | 4 | 0 | 0 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 64 (span) | 52 (p.lead) | 32 (p) |
| LCP mobile (ms) | 1184 (p.ardoise__accroche) | 1152 (p.lead) | 216 (p) |
| Chargement load desktop (ms) | 125 | 90 | 20 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll mobile | 60 | 60 | 61 |
| Mouvement réduit : écran encore animé | non | non | non |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : piège | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 (lien « la page d'accueil », lien « Réalisé par ») |

Parcours clavier 404 : focus sur « la page d'accueil », « Réalisé par », puis sortie de la page (body).

## Audit (audit.mjs)

Résultat : 1 FAIL, 10 WARN. Exit 1.

FAIL
- `/sabai-sabai/portfolio/` : texte du h1 dupliqué (« Sabai Sabai ») ; copies décoratives dans le titre.

WARN
- `/sabai-sabai/portfolio/` : 1 tiret cadratin/demi-cadratin dans le texte visible.
- `/sabai-sabai/portfolio/carte/` : 1 tiret cadratin/demi-cadratin dans le texte visible.
- Phrase répétée 2 fois, « Ouvert 7 jours sur 7 : 12h00 à 22h30, lunch à 20 € jusqu’à 15h30 » : sur les 6 pages (`/`, `/carte/`, `/formules/`, `/plats/`, `/histoire/`, `/reservation/`).
- Site : pas de `robots.txt`.
- Site : pas de `sitemap`.

Poids : page la plus lourde `/sabai-sabai/portfolio/plats/`, ~1867 Ko (HTML 4, JS 62 Ko gz, CSS 6 Ko gz, polices 111, images 1684).

Pages crawlées : 6.

## Journaux

`.logs/sabai-sabai-portfolio-build-build.log`, `-shoot.log`, `-audit.log`, `-planche-*.log`, `serve-portfolio.log`.
