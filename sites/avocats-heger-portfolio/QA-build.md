# QA build : avocats-heger / portfolio (avocat-v1, phase avocats)

Faits uniquement, extraits des journaux et des report.json. Build, captures et audit lancés sur `dist/` servi en local (`http://127.0.0.1:4501/avocats-heger/portfolio/`).

## Étapes

- Build `scripts/build-site.mjs` : exit 0, 19 pages construites, `sitemap-index.xml` créé (journal `.logs/avocats-heger-portfolio-build-build.log`).
- Captures `shoot.mjs --crawl --nav` : 3 dossiers de page seulement (`home`, `avocats-heger-item`, `404`). Le crawl n'a pas étendu les captures aux 18 pages de l'audit (journal `.logs/avocats-heger-portfolio-build-shoot.log`).
- Audit `audit.mjs` : 18 pages crawlées, 0 FAIL, 5 WARN (journal `.logs/avocats-heger-portfolio-build-audit.log`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocats-heger/portfolio/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-build/home/planche.png` |
| Honoraires `/avocats-heger/portfolio/honoraires/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-build/avocats-heger-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-build/avocats-heger-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-build/404/planche.png` |

Les planches ont été produites avec `scripts/planche.py` : 19 images, largeur 1920 px, hauteur 5280 px. Les options `--colonnes 4 --largeur 480` ne sont pas reconnues par le script et ont été prises comme fichiers ignorés (sans effet sur la planche).

## Chiffres par page (report.json)

| Mesure | Accueil | Honoraires | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` x2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (axe) | 8 | 7 | 0 |
| LCP desktop | 60 ms | 60 ms | 40 ms |
| LCP mobile (throttled) | 956 ms | 984 ms | 212 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments GL cachés | 0 | 0 | 0 |
| Texte caché (motion réduit) | 0 | 0 | 0 |
| Mouvement en réduit motion | non | non | non |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Survol : cibles | 7 (1 sans changement) | 7 (2 sans changement) | 2 (2 sans changement) |

Remarque de mesure figurant dans les rapports : les FPS desktop sont mesurés en headless sur GPU logiciel, à considérer comme un plancher et non comme une mesure matérielle réelle.

## Audit (audit.mjs)

- FAIL : 0.
- WARN : 5.
  1. `/avocats-heger/portfolio/honoraires/` : phrase répétée 2 fois, « Le mandat fait l’objet d’une convention d’honoraires. »
  2. `/avocats-heger/portfolio/avocats/` : meta description de 48 caractères (cible 50 à 160).
  3. `/avocats-heger/portfolio/matieres/penal/` : meta description de 49 caractères (cible 50 à 160).
  4. Site : pas de `robots.txt`.
  5. Site : pas de sitemap. Le build a pourtant produit `sitemap-index.xml` (voir ci-dessus) : l'audit ne le reconnaît pas.
- Poids de la page la plus lourde (`/avocats-heger/portfolio/`) : environ 212 KB ; 139 fonts, 56 images.

## Fichiers

- Aucun fichier source modifié, aucun commit.
- Serveur local arrêté (PID 2545, fichier `.logs/serve-portfolio.pid`).
