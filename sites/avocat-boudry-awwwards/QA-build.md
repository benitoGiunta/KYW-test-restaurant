# QA build : avocat-boudry-awwwards (passe build, version avocat-v1)

Build : `scripts/build-site.mjs sites/avocat-boudry-awwwards` → exit 0, 7 pages, `dist/avocat-boudry/awwwards/`.
Serveur local : `serve.mjs dist --port 4502`, arrêté après les captures.
Captures : `.shots-avocat-boudry-awwwards-build/<page>/` (report.json + d-*.png + m-*.png + h-*.png).
Planches : `.shots-avocat-boudry-awwwards-build/<page>/planche.png` (1920 × 8526, 19 images).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-boudry/awwwards/` | `.shots-avocat-boudry-awwwards-build/home/` | `.shots-avocat-boudry-awwwards-build/home/planche.png` |
| Matières `/avocat-boudry/awwwards/matieres/` | `.shots-avocat-boudry-awwwards-build/avocat-boudry-item/` | `.shots-avocat-boudry-awwwards-build/avocat-boudry-item/planche.png` |
| 404 | `.shots-avocat-boudry-awwwards-build/404/` | `.shots-avocat-boudry-awwwards-build/404/planche.png` |

Le crawl de l'audit trouve 6 pages (accueil, cabinet, honoraires, matières, rendez-vous, mentions) ; `shoot.mjs --crawl --nav` n'a produit que les 3 dossiers ci-dessus.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe contrastNeedsReview | 20 | 14 | 0 |
| LCP desktop (ms) | 64 | 48 | 32 |
| CLS desktop | 0.001 | 0 | 0 |
| LCP mobile (ms) | 920 | 852 | 228 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments WebGL cachés | 0 | 0 | 0 |
| FPS scroll desktop (headless) | 60 | 60 | 61 |
| Texte caché (reduced motion) | 0 | — | 0 |
| Mouvement persistant (reduced motion) | non | — | non |
| Focus clavier visible manquant | aucun | aucun | aucun |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Remarque : la mesure FPS desktop tourne en headless sur GPU logiciel ; seules les valeurs mobiles comptent selon le rapport.

## Audit (`audit.mjs`)

- 6 pages crawlées ; page la plus lourde : `/avocat-boudry/awwwards/honoraires/` (~135 Ko ; HTML 4, JS 60 gz, CSS 5 gz, polices 55, images 11).
- Résultat : **0 FAIL, 5 WARN**.
- WARN : phrase répétée 2× « Sur rendez-vous, y compris le samedi. » sur l'accueil, `cabinet/` et `rendez-vous/` ; `no robots.txt` ; `no sitemap` (le sitemap est pourtant généré par l'intégration Astro dans `dist/`, à vérifier au chemin attendu par l'audit).

## Défauts d'outil constatés

- `scripts/planche.py` : les options `--colonnes` et `--largeur` sont lues comme des fichiers images (« ignoré 4 », « ignoré 480 »). Planches produites avec les valeurs par défaut du script (sans options).
- Le serveur doit être lancé en arrière-plan (`nohup … &`) ; une commande `curl` nue est refusée par le hook de sobriété.
