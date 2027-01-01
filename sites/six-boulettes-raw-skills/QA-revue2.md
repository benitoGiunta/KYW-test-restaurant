# QA revue 2 : six-boulettes / raw-skills

Faits extraits des captures et des rapports (`report.json`). Aucune analyse de design.
Build : `dist/six-boulettes/raw-skills/` (exit 0, 5 pages construites).
Serveur local : `dist` sur le port 4504, arrêté après les captures.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/six-boulettes/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue2/home/planche.png` |
| six-boulettes-item (`/six-boulettes/raw-skills/carte/`) | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue2/six-boulettes-item/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue2/six-boulettes-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue2/404/planche.png` |

Remarque : l'audit indique « 4 pages crawled » ; le capteur n'a produit que 3 dossiers (home, six-boulettes-item, 404). La page `carte` est couverte par `six-boulettes-item`.

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | Axe serious | Axe contrast à vérifier | LCP desktop | LCP mobile | CLS desktop | CLS mobile | Débordement X | Cibles tactiles petites | FPS desktop / mobile | Focus sans indicateur visible | Focus invisible | Survol sans changement | Couleur seule (survol) | Mouvement réduit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 | 10 | 324 ms | 1232 ms | 0 | 0 | non | 0 | 60 / 61 | 0 | 0 | 0 | 2 | texte masqué 1, mouvement non réduit |
| six-boulettes-item | 0 | 0 | 0 | 4 | 132 ms | 1096 ms | 0 | 0 | non | 0 | 60 / 60 | 0 | 0 | 0 | 2 | inchangé |
| 404 | 0 | 0 | 1 | 0 | 48 ms | 256 ms | 0 | 0 | non | 1 (« la page d'accueil » 128x20) | 61 / 60 | 0 | 0 | 2 | 0 | inchangé |

Axe, 404 : violation `color-contrast` (impact serious), 2 nœuds.
Skip link (« Aller au contenu ») présent en premier tabulation sur home et six-boulettes-item ; absent de la première position sur le 404 (`skipLinkFirst: false` sur les trois pages).
Parcours clavier : home 12 arrêts, six-boulettes-item 12 arrêts, 404 3 arrêts (« (body: focus left the page) » en fin de parcours). `stuck: false` partout.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**.

- WARN `/six-boulettes/raw-skills/` : 2 tirets em/en dans le texte visible
- WARN `/six-boulettes/raw-skills/carte/` : 2 tirets em/en dans le texte visible
- WARN `/six-boulettes/raw-skills/maison/` : 2 tirets em/en dans le texte visible
- WARN `/six-boulettes/raw-skills/infos/` : 10 tirets em/en dans le texte visible
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Note : `maison` et `infos` sont dans l'audit (4 pages crawlées) mais n'ont pas de dossier de captures.
