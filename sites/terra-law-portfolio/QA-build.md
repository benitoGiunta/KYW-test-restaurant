# QA build : terra-law (portfolio, avocat-v2)

Build : `scripts/build-site.mjs sites/terra-law-portfolio` → exit 0, 28 pages (`dist/terra-law/portfolio/`).
Serveur local : port 5820, arrêté après les captures.

## Captures et planches

Le crawl (`--crawl --nav`) n'a capturé que 3 pages.

| Page | Dossier de captures | Planche |
|---|---|---|
| `/terra-law/portfolio/` (accueil) | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-build/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-build/home/planche.png` (1920×5280, 19 images) |
| `/terra-law/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-build/terra-law-item/` (38 fichiers) | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-build/terra-law-item/planche.png` (1920×5280, 19 images) |
| `/terra-law/portfolio/404.html` (404 du site, `--hovers 0`) | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-build/404-site/` (23 fichiers) | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-build/404-site/planche.png` (1920×4224, 14 images) |

La 404 racine du dossier `.shots-terra-law-portfolio-build/404/` (URL inexistante sous la racine de `dist/`, restaurants) est ignorée, comme demandé.

## Chiffres extraits des report.json

| Page | Erreurs console | Requêtes en échec | axe (serious / needs review) | LCP desktop / mobile | CLS desktop / mobile | Débordement X desktop / mobile | Cibles petites desktop / mobile | Clavier |
|---|---|---|---|---|---|---|---|---|
| accueil | 0 | 0 | 0 / 40 | 64 ms / 1088 ms | 0,001 / 0,003 | non / non | 0 / 0 | 12 arrêts, pas de focus invisible, pas de piège |
| matieres | 0 | 0 | 0 / 6 | 72 ms / 992 ms | 0 / 0 | non / non | 0 / 0 | 12 arrêts, pas de focus invisible, pas de piège |
| 404-site | 0 | 0 | 0 / 4 | 80 ms / 996 ms | 0 / 0 | non / non | 0 / 0 | 12 arrêts, pas de focus invisible, pas de piège |

Éléments cachés (`offenders`) : 0 sur les trois pages.
Mesure de défilement : 60 FPS, pire trame 17 ms sur l'accueil (desktop).
Survol (accueil) : un bouton « Territoire et environnement » sans réaction (`react: none`) ; un bouton « Précédent » avec changement de couleur et de fond.

Note : sur la 404 du site, le LCP desktop est de 80 ms et le mobile de 996 ms ; ces valeurs sont mesurées par `report.json`, pas recalculées.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 36
- Poids le plus lourd : `/terra-law/portfolio/avocats/`, ~410 Ko (HTML 3, JS 6 gz, CSS 6 gz, polices 90, images 304).
- Exemples de WARN : `no sitemap`, `no robots.txt` (le build a pourtant écrit `sitemap-index.xml`), phrases répétées sur l'accueil (« Droit administratif et communal · Pouvoirs publics » ×7) et sur la page contact (coordonnées des trois avocats répétées ×2).
- Journal complet : `/home/user/KYW-test-restaurant/.logs/terra-law-portfolio-build-audit.log`.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law portfolio`)

Aucune ligne ALERTE, « à juger » ou « montant sur ».

Lignes du contrôle :
- 27 pages contrôlées
- liens externes `https://avocats.be/aide-juridique` et `https://avocats.be/deontologie` : 200
- code de déontologie lié sur 28 page(s)
- polices tierces : 0
- 404 du site : `dist/terra-law/portfolio/404.html`
- §9 : six extraits de texte répétés (« Construction : expertise », slug `droit-de-la-construction-expertise`), sans marqueur d'alerte

## Pages du site non capturées par le crawl

À capturer par l'agent suivant (`dist/terra-law/portfolio/`) :
- `/actualites/`
- `/avocats/` et ses 8 fiches : `chloe-playoust`, `gautier-beaujean`, `julien-bouillard`, `loic-anciaux-de-faveaux`, `louise-kramski`, `lucas-conroux`, `nelson-gattucci`, `sophie-baudoin`
- `/contact/`
- `/honoraires/`
- `/matieres/` sous-pages : `droit-administratif-et-communal`, `droit-de-la-construction`, `droit-des-assurances`, `droit-des-biens`, `droit-immobilier`, `droit-locatif`, `environnement`, `fiscalite-communale`, `marches-publics`, `subsides`, `urbanisme`, `voiries`
- `/mentions/`

Le crawl a capturé : `/` (accueil), `/matieres/` (via la navigation), et `404.html`.
