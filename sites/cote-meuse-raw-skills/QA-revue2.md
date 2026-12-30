# QA revue 2 : cote-meuse / raw-skills (captures, audit)

Build : `scripts/build-site.mjs sites/cote-meuse-raw-skills` → `dist/cote-meuse/raw-skills/` (exit 0, 5 pages construites).
Serveur : `serve.mjs dist --port 4504` (PID 16564, déjà arrêté à la fin). Captures : `shoot.mjs --crawl --nav`.
Shoot : 3 pages capturées (`home`, `cote-meuse-item`, `404`). Le crawl de l'audit en voit 4 (`/carte/`, `/le-bateau/`, `/infos/`, `/`), les pages `/le-bateau/` et `/infos/` n'ont pas de dossier de captures.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| `/cote-meuse/raw-skills/` (home) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue2/home/planche.png` |
| `/cote-meuse/raw-skills/carte/` (cote-meuse-item) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue2/cote-meuse-item/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue2/cote-meuse-item/planche.png` |
| 404 (page d'erreur du serveur) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue2/404/planche.png` |

Les planches sont produites avec les valeurs par défaut de `planche.py` : les options `--colonnes 4 --largeur 480` n'ont pas été reconnues (lues comme des fichiers, ignorées), la planche fait 1920 px de large.

## Chiffres (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 0 |
| Contrastes à vérifier (axe) | 9 | 18 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 76 (h1) | 76 (h1) | 28 (h1) |
| LCP mobile (ms) | 1112 (img) | 936 (h1) | 204 (h1) |
| Chargement bureau / mobile (ms) | 62 / 1390 | 38 / 1292 | 13 / 207 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (débordement) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px bureau / mobile | 8 / 8 | 8 / 8 | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol : texte couleur seule (`colorOnly`) | 1 (`081 61 57 95`) | 1 (`081 61 57 95`) | 0 |

Notes :
- Cibles < 24 px (home) : `Lire la carte et ses acc` (319x21), `081 61 57 95` (98x21), `info@cotemeuse.com` (168x21), `Accueil` (57x21), `La carte` (63x21), `Le bateau` (76x21), `Infos & accès` (103x21), `Instagram` (99x21).
- Cibles < 24 px (carte) : identiques, plus `Facebook` (97x21), sans `Lire la carte`.
- Le lien d'évitement est absent : `skipLinkFirst` vaut false sur les trois pages.
- La page 404 est celle du serveur statique (« Error response »), pas la page 404 du site.
- FPS bureau : rendu headless logiciel, à lire comme un plancher (non retenu ici).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. 4 pages crawlées, poids le plus lourd `/cote-meuse/raw-skills/` (~694 KB ; 645 pour les images).

WARN :
1. `/cote-meuse/raw-skills/` : `twitter:card` manquant
2. `/cote-meuse/raw-skills/carte/` : `twitter:card` manquant
3. `/cote-meuse/raw-skills/le-bateau/` : `twitter:card` manquant
4. `/cote-meuse/raw-skills/infos/` : `twitter:card` manquant
5. `/cote-meuse/raw-skills/infos/` : phrase répétée 2 fois : « Quai des Chasseurs Ardennais 3, 5000 Namur »
6. site : pas de `robots.txt`
7. site : pas de `sitemap`

Note : le `sitemap-index.xml` est bien créé par le build dans `dist/` ; l'audit ne le trouve pas à la racine du site servi (à vérifier).
