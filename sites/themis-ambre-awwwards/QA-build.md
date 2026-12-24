# QA build — themis-ambre · awwwards · passe build (avocat-v1)

Source : `sites/themis-ambre-awwwards/`, build `dist/themis-ambre/awwwards/` (7 pages construites, sitemap créé).
Serveur de test : `dist/` sur http://127.0.0.1:4502/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/themis-ambre/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-build/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-build/themis-ambre-item/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-build/themis-ambre-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-build/404/planche.png` |

Remarque : `shoot.mjs --crawl --nav` n'a produit que 3 dossiers (accueil, `matieres/`, 404) alors que l'audit en recense 6 sur le site.
Les pages restantes ne sont pas capturées. Les planches ont été faites avec les options par défaut : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (message « ignoré »), donc planches de 1920 px, 19 images chacune.

## Chiffres par page (report.json)

| Indicateur | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, « la page d'accueil 128x20 ») |
| CLS desktop / mobile | 0,001 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 72 / 844 | 72 / 812 | 28 / 220 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 1 (« source : avocats.be 149x21 ») | 1 (« la page d'accueil 128x20 ») / 1 |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus / lien d'évitement en premier | non / non | non / non | non / non |
| Mouvement réduit : éléments en mouvement / texte caché | non / 0 | non / 0 | non / 0 |
| Survol : cibles sans changement / recouvertes / couleur seule | 0 / 0 / 1 (`h-04`, « La médiation au cabinet ») | 1 / 0 / 0 | 2 / 0 / 0 |
| Suiveur de curseur | non | non | non |

## Audit (`audit.mjs`)

- 0 FAIL, 2 WARN, 6 pages crawlées, page la plus lourde `/themis-ambre/awwwards/` (~332 KB ; HTML 4, JS 60 gz, CSS 5 gz, polices 55, images 208).
- WARN site : « no robots.txt »
- WARN site : « no sitemap » (le build crée pourtant `sitemap-index.xml` dans `dist/`, non détecté par l'audit à la racine testée)

Journal complet : `/home/user/KYW-test-restaurant/.logs/themis-ambre-awwwards-build-audit.log`.
