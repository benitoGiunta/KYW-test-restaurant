# QA revue 1 — sanga / raw-skills

Site : http://127.0.0.1:4504/sanga/raw-skills/ (dist/sanga/raw-skills/, build OK, exit 0)
Journaux : `.logs/sanga-raw-skills-revue1-{build,shoot,audit}.log`

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/sanga/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue1/home/` (40 fichiers, report.json) | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue1/home/planche.png` |
| Carte `/sanga/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue1/sanga-item/` (40 fichiers, report.json) | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue1/sanga-item/planche.png` |
| 404 (page générée par shoot) `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue1/404/` (28 fichiers, report.json) | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-revue1/404/planche.png` |

Planches : 1920 px de large, 4 colonnes de 480 px, 19 vignettes chacune (d-*, m-*). Le script planche.py affiche « ignoré 4 » et « ignoré 480 » (valeurs d'options lues comme fichiers) ; sans effet sur le résultat.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations serious | 0 | 0 | 1 (color-contrast, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) |
| Axe : à vérifier (contrast needs review) | 32 | 19 | 0 |
| LCP desktop (ms) | 108 | 68 | 40 |
| LCP mobile (ms) | 848 | 1212 | 244 |
| CLS desktop | 0 | 0,001 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (glHidden) desktop | 0 | 0 | 0 |
| FPS scroll desktop (headless, plancher) | 61 | 61 | 60 |
| Focus clavier : arrêts / sans focus visible / focus invisible / bloqué | 12 / 0 / 0 / non | 12 / 0 / 0 / non | 3 / 0 / 0 / non |
| Liens d'évitement en premier | non | non | non |
| Titre H1 | « Ramen rue Saint-Loup, Namur » | « La carte » | « Page introuvable » |

Remarques fournies par le rapport : le FPS desktop tourne sur GPU logiciel (plancher, pas une mesure réelle) ; le LCP et le FPS mobile (CPU x4, 4G lente) sont les chiffres retenus.

Note sur le lien d'évitement : le rapport indique `skipLinkFirst: false`, alors que le premier arrêt clavier est « Aller au contenu ». Le champ du rapport et l'ordre réel divergent ; à vérifier.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 2 WARN**
- WARN site : « no robots.txt »
- WARN site : « no sitemap » (le build produit pourtant `sitemap-index.xml` dans dist/ ; le contrôle ne le trouve pas à la racine du site)
- L'audit annonce « 4 pages crawled » ; la capture n'en a produit que 3 dossiers (accueil, carte, 404 de contrôle). Écart de périmètre entre les deux outils, non résolu.

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
