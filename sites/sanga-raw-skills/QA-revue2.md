# QA revue 2 — sanga / raw-skills (faits)

Build : `scripts/build-site.mjs sites/sanga-raw-skills` — exit 0, 5 pages construites, sitemap-index.xml créé dans `dist/`.
Serveur : `dist` sur 127.0.0.1:4504 (arrêté après usage). Captures : `shoot.mjs --crawl --nav`, 4 pages crawlées (3 dossiers de capture).

## Dossiers et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /sanga/raw-skills/ | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue2/home/planche.png` |
| Fiche carte | /sanga/raw-skills/carte/ | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue2/sanga-item/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue2/sanga-item/planche.png` |
| 404 | (page inexistante, volontaire) | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue2/404/planche.png` |

Note : `planche.py` n'a pas appliqué `--colonnes 4 --largeur 480` (options lues comme fichiers, « ignoré 480 »). Planches générées à la largeur par défaut : 1920 px, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 1 : `02-ramen-chashu-gyoza….webp` (net::ERR_ABORTED, desktop) | 0 | 0 |
| Violations axe (serious) | 0 (32 contrastNeedsReview) | 0 (19 contrastNeedsReview) | 1 règle `color-contrast` (2 nœuds : `.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0,001 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 112 / 1208 (élément `img.bol__photo`) | 100 / 1276 (élément `img.bol__photo`) | 32 / 224 (élément `p`) |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments débordants (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < seuil | 0 / 0 | 0 / 0 | 1 / 1 : « la page d'accueil » 128×20 |
| Éléments cachés (glHidden) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier (skipLinkFirst) | false (premier arrêt : « Aller au contenu ») | false (premier arrêt : « Aller au contenu ») | false |

Desktop scrollFps accueil : 60 fps, pire frame 17 ms. Hauteur desktop accueil : 4436 px.

## Audit (audit.mjs)

- Lignes FAIL : aucune (0 FAIL).
- WARN : 2
  - `WARN site  no robots.txt`
  - `WARN site  no sitemap` (à noter : le build a pourtant créé `sitemap-index.xml` dans `dist/`)
- Pages crawlées : 4. Page la plus lourde : `/sanga/raw-skills/`, ~209 KB (html 4, JS 1 gz, CSS 6 gz, polices 25, images 173).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/sanga-raw-skills-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/sanga-raw-skills-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/sanga-raw-skills-revue2-audit.log`
