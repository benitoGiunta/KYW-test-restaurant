# QA revue 2 : andre-ghesquiere / awwwards

Build : `dist/andre-ghesquiere/awwwards/` (build OK, 6 pages HTML). Serveur local port 5436, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| `/` (accueil) | `.shots-andre-ghesquiere-awwwards-revue2/home/` | `.shots-andre-ghesquiere-awwwards-revue2/home/planche.png` |
| `/matieres/` (capture « andre-ghesquiere-item ») | `.shots-andre-ghesquiere-awwwards-revue2/andre-ghesquiere-item/` | `.shots-andre-ghesquiere-awwwards-revue2/andre-ghesquiere-item/planche.png` |
| `/404.html` (site, capture dédiée) | `.shots-andre-ghesquiere-awwwards-revue2/404-site/` | `.shots-andre-ghesquiere-awwwards-revue2/404-site/planche.png` |
| 404 du crawl (racine de `dist/`, hors site, ignorée) | `.shots-andre-ghesquiere-awwwards-revue2/404/` | `.shots-andre-ghesquiere-awwwards-revue2/404/planche.png` |

Remarque : les planches sont sorties en 1920 px de large (19 vignettes pour l'accueil et `/matieres/`, 14 pour le 404 du site). Les options `--colonnes 4 --largeur 480` n'ont pas été prises en compte par `scripts/planche.py` (avertissements « ignoré 4 » et « ignoré 480 » dans le journal).

## Chiffres (report.json)

| Page | Console | Requêtes en échec | axe (violations / sérieuses / contraste à revoir) | Desktop LCP / CLS / débordement X | Mobile LCP / CLS / débordement X | Éléments cachés | Cibles trop petites (desk / mob) | Clavier (arrêts) | Survol (cibles) |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 0 | 0 | 0 / 0 / 17 | 52 ms / 0 / non | 1960 ms / 0,006 / non | 0 (`glHidden`) | 0 / 0 | 12 | 7 |
| `/matieres/` | 0 | 0 | 0 / 0 / 5 | 36 ms / 0 / non | 864 ms / 0 / non | 0 | 0 / 0 | 12 | 7 |
| `/404.html` (site) | 0 | 0 | 0 / 0 / 5 | 276 ms / 0,007 / non | 1808 ms / 0,002 / non | 0 | 0 / 0 | 12 | 1 |
| 404 racine (hors site) | 0 | 0 | 1 / 1 / 0 | 24 ms / 0 / non | 216 ms / 0 / non | 0 | 1 / 1 | 3 | 2 |

Détail axe pour la 404 racine (hors site) : `color-contrast`, sérieux, 2 nœuds (`.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1, minimum 4,5:1).

Pas de débordement horizontal ni d'élément hors écran relevé sur les pages du site. Les mesures desktop sont faites en headless (note du rapport sur les FPS).

## Audit (`audit.mjs`)

- Pages crawlées : 5 (`http://127.0.0.1:5436/andre-ghesquiere/awwwards/`), page la plus lourde `/` (~504 Ko).
- FAIL : 0 (aucune ligne FAIL).
- WARN : 2
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`

## Contrôle métier (`agents/avocat/v2/controle-metier.sh`)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Sortie complète (6 lignes) :

- `== andre-ghesquiere/awwwards : 5 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/andre-ghesquiere/awwwards/404.html`

## Pages du site non capturées par le crawl

Pages HTML construites dans `dist/andre-ghesquiere/awwwards/` :

- `/cabinet/index.html` : non capturée
- `/mentions/index.html` : non capturée
- `/rendez-vous/index.html` : non capturée

Capturées : `/` (accueil), `/matieres/`, `/404.html`. L'agent suivant doit capturer les trois pages ci-dessus.
