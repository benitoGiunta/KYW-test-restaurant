# QA revue 2 : mon-epi / raw-skills (faits)

Build : `scripts/build-site.mjs sites/mon-epi-raw-skills` OK (5 pages, dist/mon-epi/raw-skills/).
Serveur local : port 4504 (arrêté après les captures). Captures : `.shots-mon-epi-raw-skills-revue2/`.
Commande de capture : `shoot.mjs --crawl --nav` (résumé : `.shots-mon-epi-raw-skills-revue2/summary.json`).

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/mon-epi/raw-skills/`) | `.shots-mon-epi-raw-skills-revue2/home/` | `.shots-mon-epi-raw-skills-revue2/home/planche.png` |
| carte (`/carte/`) | `.shots-mon-epi-raw-skills-revue2/mon-epi-item/` | `.shots-mon-epi-raw-skills-revue2/mon-epi-item/planche.png` |
| 404 (page introuvable, issue du crawl) | `.shots-mon-epi-raw-skills-revue2/404/` | `.shots-mon-epi-raw-skills-revue2/404/planche.png` |

Non capturée : `/infos/` (relevée par l'audit, absente du dossier de captures).
Note : `scripts/planche.py` lit `--colonnes 4 --largeur 480` comme des fichiers (`ignoré 4`, `ignoré 480`) ; les planches sont sorties avec la mise en page par défaut (1920 px, 19 images).

## Chiffres (report.json / summary.json)

| Donnée | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | aucune | aucune | aucune |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : color-contrast x2 (`.kyw-footer__note` #6b787d sur #fbfaf8, 4,36:1) |
| Axe needs-review (contrast) | 22 | 116 | n.d. |
| CLS desktop / mobile | 0 / 0 | n.d. / 0 | 0 / 0 |
| LCP desktop (ms) | 136 | 112 | 24 |
| LCP mobile throttled (ms) | 1024 | 1008 | 208 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Texte caché / réduit | 0 | 0 | 0 |
| Mouvement réduit | non | non | non |
| FPS desktop / mobile | 60 / 60 | 54 / 60 | 60 / 61 |
| Focus visible absent | 0 | 0 | 0 |
| Focus invisible | 1 | 1 | 0 |
| Survol sans changement | 1 | 0 | 2 |
| Lien d'évitement en premier | non | non | non |
| Mouvement au repos | non | non | non |

## Audit (`audit.mjs`, 4 pages explorées)

Résultat : 0 FAIL, 6 WARN.
- WARN `/mon-epi/raw-skills/` : titre de 71 caractères (limite 70).
- WARN `/mon-epi/raw-skills/` : 1 tiret cadratin/demi-cadratin dans le texte visible.
- WARN `/mon-epi/raw-skills/carte/` : 7 tirets cadratin/demi-cadratin.
- WARN `/mon-epi/raw-skills/infos/` : 1 tiret cadratin/demi-cadratin.
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap.

Poids de la page la plus lourde : ~360 Ko (HTML 5, JS 1 gz, CSS 6 gz, polices 25, images 323).
Fichiers source non modifiés, rien commité.
