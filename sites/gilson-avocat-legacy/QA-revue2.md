# QA revue 2 — gilson-avocat / legacy (faits uniquement)

Build : `dist/gilson-avocat/legacy/` (18 pages, exit 0). Serveur local port 6172, arrêté après usage.
Journaux : `.logs/gilson-avocat-legacy-revue2-*.log`. Captures : `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue2/`.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/gilson-avocat/legacy/`) | `.shots-gilson-avocat-legacy-revue2/home/` | `.shots-gilson-avocat-legacy-revue2/home/planche.png` |
| Compétences (`/competences/`) | `.shots-gilson-avocat-legacy-revue2/gilson-avocat-item/` | `.shots-gilson-avocat-legacy-revue2/gilson-avocat-item/planche.png` |
| 404 du site (`/404.html`) | `.shots-gilson-avocat-legacy-revue2/404-site/` | `.shots-gilson-avocat-legacy-revue2/404-site/planche.png` |
| Dossier `404/` du crawl | `.shots-gilson-avocat-legacy-revue2/404/` | `.shots-gilson-avocat-legacy-revue2/404/planche.png` (page racine de dist/, hors site : ignorée) |

Note : la planche est sortie en 1920 px de large ; les options `--colonnes 4 --largeur 480` ont été lues comme fichiers par `planche.py` (« ignoré 4 », « ignoré 480 ») et n'ont pas été appliquées.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations / serious / contrast à revoir) | LCP desktop / mobile | CLS desktop / mobile | Débordement X desktop / mobile | Cibles tactiles trop petites | Focus clavier (sans focus visible / invisible / bloqué) |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 / 14 | 68 ms / 972 ms | 0 / 0 | non / non | 0 / 0 | 0 / 0 / non |
| Compétences | 0 | 0 | 0 / 0 / 0 | 40 ms / 792 ms | 0 / 0 | non / non | 0 / 0 | 0 / 0 / non |
| 404 du site | 0 | 0 | 0 / 0 / 0 | 96 ms / 792 ms (élément LCP mobile : `address`) | 0 / 0 | non / non | 0 / 0 | 0 / 0 / non |

Les LCP mobile sont mesurés à 4x de ralentissement CPU, slow 4G. Le FPS desktop est une mesure plancher (rendu logiciel headless).

Dossier `404/` (racine de dist/, hors site) : 0 erreur console, 243 violations axe : non retenu pour le site.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 62
  - répétitions de phrases (2x à 5x) sur `/publications/publications-steve-gilson/` : 19 lignes
  - pas de canonical sur `/publications/publications-steve-gilson/`, pas de `twitter:card` sur la même page
  - `site` : pas de sitemap signalé, pas de robots.txt signalé
  - autres WARN : voir `.logs/gilson-avocat-legacy-revue2-audit.log` (grep WARN)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh gilson-avocat legacy`)

- ALERTE : aucune
- « à juger » : aucune ligne
- « montant sur » : aucune ligne
- Liens externes testés : `avocats.be/aide-juridique`, `/deontologie`, `/trouver-une-avocate`, `www.avocats.be/` : tous HTTP 200
- Code de déontologie lié sur 2 pages
- Polices tierces : 0
- 404 du site : `dist/gilson-avocat/legacy/404.html`
- Lignes §9 (références bibliographiques de publications) : sortie brute, non classée comme alerte par le script

## Pages non capturées par le crawl

Pages buildées, non capturées (à capturer par l'agent suivant) :
- `/avocats/`
- `/avocats/clara-degueldre/`
- `/avocats/france-lambinet/`
- `/avocats/guillaume-van-de-laer/`
- `/avocats/olivier-van-de-laer/`
- `/avocats/rita-dortona/`
- `/avocats/steve-gilson/`
- `/avocats/tessa-lecrit/`
- `/contact/`
- `/liens/`
- `/mentions/`
- `/publications/`
- `/publications/publications-steve-gilson/`
- `/publications/conferences-steve-gilson/`
- `/publications/conferences-france-lambinet/`
