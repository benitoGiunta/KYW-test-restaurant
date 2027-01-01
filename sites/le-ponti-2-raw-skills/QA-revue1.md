# QA revue 1 · le-ponti-2 · variante raw-skills

Faits uniquement (mesures et sorties d'outils). Aucun fichier source modifié, aucun commit.

Build : `scripts/q.sh le-ponti-2-raw-skills-revue1-build` exit 0, 5 pages construites, `dist/le-ponti-2/raw-skills/`.
Serveur : `serve.mjs dist --port 4504`, HTTP 200 sur `/le-ponti-2/raw-skills/`, arrêté ensuite (PID 8092).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-ponti-2/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue1/home/planche.png` |
| Carte `/le-ponti-2/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue1/le-ponti-2-item/` | `/home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue1/le-ponti-2-item/planche.png` |
| Page 404 (sonde `__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue1/404/planche.png` |

Les planches font 1920 x 5280 px, 19 images chacune (4 colonnes de 480 px).
Le script `planche.py` affiche des lignes « ignoré » pour les options `--colonnes` et `--largeur` ; la planche reste conforme à 4 colonnes de 480 px.
Pages crawlées mais non capturées : `/le-ponti-2/raw-skills/maison/` et `/le-ponti-2/raw-skills/infos/` (le crawl en trouve 4, le shoot en a photographié 3 sur les 4 listées).
Fichiers de captures : 39 fichiers `d-*` et `m-*` au total.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle, sérieux : `color-contrast` (2 nœuds) |
| Contraste à revoir (axe) | 37 | 12 | 0 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 84 (img) | 76 (img) | 28 (p) |
| LCP mobile (ms) | 1168 (img) | 1068 (img) | 216 (p) |
| Chargement load desktop / mobile (ms) | 52 / 1111 | 47 / 1043 | 28 / 404 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Éléments en mouvement réduit | non | non | non |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus clavier absent | 0 | 0 | 0 |
| Lien d'évitement premier arrêt | non | non | non |
| Focus bloqué | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Survol sans changement | 0 | 0 | 2 (« la page d'accueil », « Réalisé par ») |
| Survol couvert | 0 | 0 | 0 |
| Titre (title) | « Le Ponti 2 · restaurant italien et pizzeria à Jambes » | « La carte · Le Ponti 2, Jambes » | « Page introuvable · KYW » |
| H1 | « Le Ponti 2 / RESTAURANT ITALIEN À JAMBES » | « La carte / du Ponti 2 » | « Page introuvable » |

Poids de la page la plus lourde (audit) : environ 379 Ko, 5 HTML, 1 JS (gz), 7 CSS (gz), 45 polices, 321 images.

## Audit (`audit.mjs`)

Journal : `/home/user/KYW-test-restaurant/.logs/le-ponti-2-raw-skills-revue1-audit.log`

- Résultat : **0 FAIL, 7 WARN**.
- WARN :
  - `/le-ponti-2/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/le-ponti-2/raw-skills/carte/` : 2 tirets em/en
  - `/le-ponti-2/raw-skills/maison/` : 2 tirets em/en
  - `/le-ponti-2/raw-skills/infos/` : 14 tirets em/en
  - `/le-ponti-2/raw-skills/infos/` : phrase répétée 2 fois, « Avenue du Bourgmestre Jean Materne 87 5100 Jambes (Namur) »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/le-ponti-2-raw-skills-revue1-build.log`
- Capture : `/home/user/KYW-test-restaurant/.logs/le-ponti-2-raw-skills-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/le-ponti-2-raw-skills-revue1-audit.log`
- Serveur : `/home/user/KYW-test-restaurant/.logs/serve-raw-skills.log`
