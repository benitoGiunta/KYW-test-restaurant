# QA revue 1 — philfa / raw-skills (faits)

Build : `sites/philfa-raw-skills` → `dist/philfa/raw-skills/`, exit 0 (5 pages, 105 assets).
Serveur local : `dist` sur port 4504 (arrêté après capture).
Crawl : 4 pages (accueil, carte, maison, infos). Captures : 3 dossiers (`home`, `philfa-item`, `404`).

## Captures et planches

| Page | Dossier | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue1/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue1/philfa-item/` | `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue1/philfa-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-revue1/404/planche.png` |

Les pages `/maison/` et `/infos/` n'ont pas de dossier de captures (crawl ok, captures non produites par `shoot.mjs`).
`scripts/planche.py` a ignoré les options `--colonnes` et `--largeur` (traitées comme fichiers) ; les planches sont produites à 1920 px de large, 19 images chacune.

## Chiffres (report.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrastNeedsReview 14) | 0 (serious 0, contrastNeedsReview 10) | 1 `color-contrast` serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 100 (img) | 80 (img) | 36 (p) |
| LCP mobile (ms, élément) | 1280 (img) | 1236 (img) | 232 (p) |
| Chargement load desktop / mobile (ms) | 63 / 1218 | 36 / 799 | 20 / 413 |
| FPS scroll desktop (pire trame ms) | 60 (17) | 59 (33) | 61 (17) |
| FPS scroll mobile (pire trame ms) | 60 (17) | 61 (17) | 61 (17) |
| Débordement horizontal | clé absente du rapport | clé absente | clé absente |
| Éléments cachés (texte masqué, reduced-motion) | 0 | 0 | 1 (`reduced.hiddenText` = 1) |
| Clavier : focus visible manquant / focus invisible / bloqué | aucun / aucun / non | aucun / aucun / non | aucun / aucun / non ; focus sort de la page après 2 arrêts |
| Clavier : lien d'évitement en premier | non (`skipLinkFirst` false) | non | non |
| Mouvement en reduced-motion | non | non | non |

Notes du rapport : FPS desktop mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à CPU ralenti 4x et 4G lente.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**.

- WARN `/philfa/raw-skills/` : 2 tirets em/en dans le texte visible
- WARN `/philfa/raw-skills/carte/` : 2 tirets em/en dans le texte visible
- WARN `/philfa/raw-skills/maison/` : 2 tirets em/en dans le texte visible
- WARN `/philfa/raw-skills/infos/` : 2 tirets em/en dans le texte visible
- WARN `/philfa/raw-skills/infos/` : phrase répétée 2 fois, « Fermé le dimanche et le lundi. »
- WARN site : pas de `robots.txt`
- WARN site : pas de sitemap

Aucun FAIL.

## Anomalies à noter

- Violation axe `color-contrast` (serious) sur la page 404 uniquement, dans le pied KYW (`.kyw-footer__note`). Les pages accueil et carte n'ont pas de violation.
- Le rapport ne contient pas de clés de débordement horizontal ni d'éléments cachés ; ces points ne sont pas mesurés par cet outil.
- L'audit signale « no sitemap », alors que le journal de build indique `sitemap-index.xml` créé dans `sites/philfa-raw-skills/dist`. Cause non vérifiée.
