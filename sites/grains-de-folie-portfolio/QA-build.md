# QA build : grains-de-folie / portfolio

Build : `scripts/build-site.mjs sites/grains-de-folie-portfolio` : exit 0, 7 pages construites (journal `.logs/grains-de-folie-portfolio-build-build.log`).
Serveur : `serve.mjs dist --port 4501`, URL `http://127.0.0.1:4501/grains-de-folie/portfolio/`, arrete en fin de run.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-build/home/planche.png` (1920 x 5280, 19 images) |
| grains-de-folie-item (`/formules/`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-build/grains-de-folie-item/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-build/grains-de-folie-item/planche.png` (1920 x 5280, 19 images) |
| 404 | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-build/404/planche.png` (1920 x 5280, 19 images) |

Le shoot a crawle 3 pages. Index de captures : `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-build/summary.json`.
Note : `planche.py` lit `--colonnes` et `--largeur` par paires d'arguments ; les valeurs (4, 480) sont aussi traitees comme fichiers et affichees comme « ignore ». La planche sort bien en 4 colonnes de 480 px.

## Chiffres par page (report.json)

| Mesure | home | grains-de-folie-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requetes en echec | 0 | 0 | 0 |
| LCP desktop (ms) / element | 68 / img | 40 / img | 40 / p |
| LCP mobile (ms) / element | 1016 / span.hero__case | 1016 / p.lead | 220 / p |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Debordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Elements caches (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Axe : violations | 1 (serious) | 2 (serious) | 1 (serious) |
| Axe : a verifier (contrast) | 3 | 0 | 0 |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : lien d'evitement en premier | non | non | non |
| Clavier : focus bloque (stuck) | non | oui | non |
| Clavier : arrets de tabulation | 12 | 12 | 3 |
| Survol : sans changement | 1 | 0 | 2 |
| Survol : couleur seule | 2 | 5 | 0 |
| Survol : cible masquee | 0 | 0 | 0 |

## Detail des violations axe

- home : `color-contrast` (serious), 1 noeud : `.footer__cols > div:nth-child(2) > .muted`, #4a4a46 sur #0b0b0b, 2,21:1 (seuil 4,5:1).
- grains-de-folie-item : `color-contrast` (serious), 1 noeud : `div:nth-child(2) > .muted`, #4a4a46 sur #0b0b0b, 2,21:1 ; `label-content-name-mismatch` (serious), 1 noeud : `a[aria-label="Grains de Folie, accueil"]`.
- 404 : `color-contrast` (serious), 2 noeuds dans le pied KYW : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).

Cibles trop petites (404 uniquement) : lien « la page d'accueil », 128 x 20 px.

Survol : `noHoverChange` sur home : « Accueil » (h-05). `colorOnly` sur home : « Les formules », « Grains de Folie, accueil » ; sur grains-de-folie-item : bouton « Menu », « Un devis pour cette formule », « Grains de Folie, accueil », « Accueil », « Devis » ; sur 404 : aucun.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2 (`site` : pas de robots.txt ; `site` : pas de sitemap)
- Pages crawlees : 6. Page la plus lourde : `/grains-de-folie/portfolio/salles/`, ~747 Ko (HTML 3, JS 61 gz, CSS 6 gz, polices 56, images 621).

Note : le shoot ne couvre que 3 pages (home, formules, 404) ; l'audit en couvre 6.
