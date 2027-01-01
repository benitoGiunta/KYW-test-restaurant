# QA build — yang-guo-fu / raw-skills (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/yang-guo-fu-raw-skills` → exit 0, `dist/yang-guo-fu/raw-skills/`, 5 pages construites (journal `.logs/yang-guo-fu-raw-skills-build-build.log`).
Serveur local : port 4504 (arrêté après captures).
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de pages, 4 URL explorées (journal `.logs/yang-guo-fu-raw-skills-build-shoot.log`).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yang-guo-fu/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-raw-skills-build/home/planche.png` |
| Carte `/yang-guo-fu/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-raw-skills-build/yang-guo-fu-item/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-raw-skills-build/yang-guo-fu-item/planche.png` |
| Page inexistante (sonde 404 du crawl, `/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-raw-skills-build/404/planche.png` |

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 1 : `[desktop] pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled` | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe violations | 0 (37 `contrastNeedsReview`) | 1 : `color-contrast` (serious), 6 nœuds : `.ligne__zh[lang="zh-Hans"]` #b9542c sur #f6ecdf, 4,11:1 (seuil 4,5:1) | 1 : `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et `span` #6b787d sur #fbfaf8, 4,36:1 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile | 124 ms (img) / 1060 ms (img) | 116 ms (img) / 1276 ms (img) | 44 ms (p) / 236 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (mobile) | 0 | 0 | 1 : « la page d'accueil » 128×20 |
| Focus clavier | 12 arrêts ; 1 élément sans focus visible : « COMMANDER EN LIGNE (NOUVEL ONGLET) » ; lien d'évitement absent en premier ; pas de blocage | 12 arrêts ; aucun focus invisible ; lien d'évitement absent en premier ; pas de blocage | 3 arrêts ; aucun problème relevé |

Requêtes en échec : aucune sur les trois pages.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : « no robots.txt », « no sitemap ».
- Pages explorées par l'audit : 4 ; page la plus lourde `/yang-guo-fu/raw-skills/carte/` (~491 KB ; images 451 KB, 27 polices).

## Notes de méthode

- La sonde 404 du crawl a été capturée comme une page ; ses chiffres ne concernent pas une page du site.
- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (son analyse des options est positionnelle). Les trois planches ont donc été produites avec les options par défaut : 1920 px de large, 19 vignettes, 5280 px de haut. Le script mérite une correction pour les options.
- Le serveur local et les captures n'ont modifié aucun fichier source. Rien n'a été commité.
