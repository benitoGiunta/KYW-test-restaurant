# QA build — grains-de-folie / raw-skills

Build : `scripts/build-site.mjs sites/grains-de-folie-raw-skills` exit 0 (6 pages, sitemap-index créé).
Serveur : `dist` sur port 4504, arrêté après capture.

## Captures et planches

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil (`/grains-de-folie/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-build/home/planche.png` |
| Formules (`/grains-de-folie/raw-skills/formules/`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-build/grains-de-folie-item/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-build/grains-de-folie-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-build/404/planche.png` |

Remarque : les planches ont été produites avec `--colonnes 4 --largeur 480` mais `planche.py` a lu `4` et `480` comme fichiers (ignorés, sans effet sur la sortie, 19 images par planche, 1920×5280).

## Mesures (report.json)

| Mesure | Accueil | Formules | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (`color-contrast`, serious) |
| Axe : contrastNeedsReview | 19 | 15 | 0 |
| LCP desktop (ms) | 124 | 84 | 40 |
| LCP mobile (ms, 4x CPU, slow 4G) | 964 | 968 | 272 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24px desktop / mobile | 2 / 1 | 2 / 1 | 1 / 1 |
| Éléments cachés (WebGL) desktop | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| FPS défilement desktop / mobile (worst frame ms) | 60 (33) / 60 (17) | — | — |

Cibles < 24px : accueil desktop `+32 490 11 25 52` (130×20), `info@grains-de-folie.be` (181×20) ; mobile `info@grains-de-folie.be` (181×20).
Le clavier du 404 sort de la page après « la page d'accueil » et « Réalisé par » (focus quitte la page, attendu).

## Audit (audit.mjs)

5 pages crawlées. Résultat : **0 FAIL, 2 WARN**.
- WARN site : `no robots.txt`
- WARN site : `no sitemap` (alors que le build crée `sitemap-index.xml` dans `dist`)

Page la plus lourde : `/grains-de-folie/raw-skills/formules/`, ~838 KB, 793 images, 35 polices.

## Notes
- Shoot : 3 pages capturées sur 5 crawlées (le 404 est une sonde de page manquante).
- FPS desktop mesuré en headless sur GPU logiciel : plancher, non représentatif.
