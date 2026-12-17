# QA revue 2 : La Cittadella, variante awwwards

Faits seulement (capteurs, sans analyse de design). Build : `dist/la-cittadella/awwwards/`, servi sur `http://127.0.0.1:4502/la-cittadella/awwwards/` (serveur arrêté après les mesures).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/la-cittadella-awwwards-revue2-build.log` (exit 0, 5 pages construites)
- Captures : `/home/user/KYW-test-restaurant/.logs/la-cittadella-awwwards-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/la-cittadella-awwwards-revue2-audit.log`

## Pages capturées

Le crawl a trouvé 4 pages (accueil, carte, histoire, réservation) ; la capture n'a produit que 3 dossiers (accueil, carte, page 404).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-cittadella/awwwards/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-revue2/home/planche.png` |
| Carte `/la-cittadella/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-revue2/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-revue2/la-cittadella-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-revue2/404/planche.png` |

Les planches sont générées à 4 colonnes et 480 px de large. `planche.py` a émis des lignes « ignoré » pour les valeurs `4` et `480` lues comme fichiers ; ces lignes sont sans effet sur le rendu (19 images par planche).

## Mesures (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier (needs review) | 19 | 18 | 0 |
| LCP desktop | 108 ms (`h1#hero-titre.display`) | 48 ms (`p.page-tete__intro`) | 32 ms (`p`) |
| LCP mobile | 1100 ms (`p.hero__accroche`) | 996 ms (`p.page-tete__intro`) | 212 ms (`p`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| FPS scroll desktop (worst frame) | 54 (33 ms) | 57 (33 ms) | 60 (17 ms) |
| FPS scroll mobile (worst frame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| WebGL actif desktop / mobile | non / non | non / non | non / non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible / piège | aucun / aucun / non | aucun / aucun / non | aucun / aucun / non |
| Lien d'évitement en premier | non | non | non |
| Mouvement réduit | 0 texte masqué, animation : non | (idem, non relevé) | (non relevé) |

Notes du rapport : le FPS desktop tourne en rendu logiciel headless (plancher, pas une mesure matérielle) ; les chiffres mobiles sont à 4x de ralentissement CPU, en 4G lente.

Le lien d'évitement (« Aller au contenu ») est présent dans la liste des arrêts clavier de l'accueil, mais le champ `skipLinkFirst` du rapport vaut `false` ; à vérifier si ce champ est la mesure voulue.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**.

- WARN `/la-cittadella/awwwards/` : phrase répétée 5 fois : « 10 h 30 à 14 h 15 · 17 h à 22 h 45 »
- WARN `/la-cittadella/awwwards/carte/` : même phrase répétée 5 fois
- WARN `/la-cittadella/awwwards/histoire/` : même phrase répétée 5 fois
- WARN `/la-cittadella/awwwards/reservation/` : même phrase répétée 5 fois
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`

Le build écrit `sitemap-index.xml` dans `sites/la-cittadella-awwwards/dist/` ; le WARN « no sitemap » de l'audit n'a pas été examiné plus avant.
