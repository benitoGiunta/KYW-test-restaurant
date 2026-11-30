# QA revue 2 : oh-la-vache, variante awwwards (faits mesurés)

Build : `scripts/q.sh oh-la-vache-awwwards-revue2-build` (exit 0, `dist/oh-la-vache/awwwards/`).
Serveur : `dist` sur 127.0.0.1:4502, arrêté après les captures.
Journaux : `.logs/oh-la-vache-awwwards-revue2-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/oh-la-vache/awwwards/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-awwwards-revue2/home/planche.png` |
| Carte `/oh-la-vache/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-awwwards-revue2/oh-la-vache-item/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-awwwards-revue2/oh-la-vache-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-oh-la-vache-awwwards-revue2/404/planche.png` |

Note : la planche a été produite avec les fichiers `d-*.png` et `m-*.png` ; `--colonnes 4 --largeur 480` n'ont pas été reconnus par `planche.py` (traités comme fichiers, avertissements « ignoré » dans le journal). La planche est de 1920 x 5280 px, 19 images, largeur par défaut.

Note : `shoot.mjs --crawl` a produit 3 dossiers (accueil, carte, 404) ; `audit.mjs` indique « 4 pages crawled ».

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, serious) |
| Axe « contrast needs review » | 10 | 5 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 80 (img) | 76 (p.entete__texte) | 40 (p) |
| LCP mobile (ms, élément) | 1208 (img) | 928 (p.entete__texte) | 260 (p) |
| Chargement desktop / mobile (ms) | 138 / 2438 | 102 / 1653 | 31 / 440 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non (sortie du body après 2 arrêts) |
| Survol : pas de changement | 0 | 0 | 2 (« la page d'accueil », « Réalisé par ») |
| Survol : couleur seule | 0 | 1 (« 0494 29 44 72 ») | 0 |
| Survol : cible couverte | 0 | 0 | 0 |

Détail clavier accueil : 12 arrêts de tabulation, dont « Aller au contenu » en premier.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap »)
- Page la plus lourde : `/oh-la-vache/awwwards/`, environ 1223 Ko (html 5, JS 61 gz, CSS 6 gz, polices 40, images 1111).
- Résumé : 0 FAIL, 2 WARN.

## Fichiers

- Aucun fichier source modifié, aucun commit.
- Le dossier `dist/` n'a pas été modifié autrement que par le build.
