# QA build : casa-mia-vedrin-legacy (passe build, phase test)

Build : `scripts/build-site.mjs sites/casa-mia-vedrin-legacy` : exit 0, sortie `dist/casa-mia-vedrin/legacy/`.
Serveur local : `serve.mjs dist --port 4503`, arrêté après les captures.
Audit : `audit.mjs http://127.0.0.1:4503/casa-mia-vedrin/legacy/` : 0 FAIL, 9 WARN, 1 page crawlée.
Shoot : `shoot.mjs --crawl --nav` : 2 pages (home, 404).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-legacy-build/home/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-legacy-build/404/planche.png` |

Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers et les a ignorés (« ignoré 4 », « ignoré 480 »). Les planches ont été produites avec la mise en page par défaut (1920 px de large, 14 images pour home, 19 pour 404).

## Chiffres (report.json)

| Mesure | home | 404 |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 12 | 0 |
| CLS desktop / mobile | 0,072 / 0,13 | 0 / 0 |
| LCP desktop / mobile (ms) | 408 / 820 | 48 / 248 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments cachés (glHidden) | aucun | aucun |
| Cibles tactiles petites (desktop) | 1 (`081 21 50 22`, 81x19) | 1 (`la page d'accueil`, 128x20) |
| Cibles tactiles petites (mobile) | 1 (`CASA MIA`, 51x20) | 1 (`la page d'accueil`, 128x20) |
| Chargement load desktop / mobile (ms) | 698 / 1516 | 26 / 432 |
| FPS défilement desktop / mobile | 61 / 61 | 61 / 60 |
| Titre | « Casa Mia, pizzeria à Vedrin (Namur) » | « Page introuvable · KYW » |

### Clavier

- home : 12 arrêts ; premier arrêt = lien « Aller au contenu » ; `skipLinkFirst` = false ; aucun focus invisible ; aucun focus non visible ; `stuck` = false.
- 404 : 3 arrêts (« la page d'accueil », « Réalisé par », puis sortie du document) ; `skipLinkFirst` = false ; `stuck` = false.

### Interaction

- home : `--nav` n'a trouvé aucun lien vers une autre page à cliquer (tentative sans lien trouvé).
- 404 : navigation vers `/` vérifiée (`nav.href` = `/`, `scrollYAfter` = 0).
- home : mouvement idle absent (`idleMotion` = false).

## Audit (audit.mjs), lignes FAIL et WARN

FAIL : aucun.

WARN (9) :
1. `/casa-mia-vedrin/legacy/` : twitter:card manquant
2. `/casa-mia-vedrin/legacy/` : phrase répétée 4 fois « 18 h 00 à 22 h 00 »
3. site : pas de robots.txt
4. site : pas de sitemap
5. `/casa-mia-vedrin/legacy/` : police ttf/otf livrée `7cHqv4kjgoGqM7E3p-kc4A.ttf` (woff2 attendu)
6. `/casa-mia-vedrin/legacy/` : police ttf/otf livrée `7cHpv4kjgoGqM7EPCw.ttf` (woff2 attendu)
7. `/casa-mia-vedrin/legacy/` : police ttf/otf livrée `raxdHjafvdAIOju4GcIfJH0i7zi50X3zRtuLNiMS0d6iDr-MD5Si9NGLGmiEfw.ttf` (woff2 attendu)
8. `/casa-mia-vedrin/legacy/` : police ttf/otf livrée `raxdHjafvdAIOju4GcIfJH0i7zi50X3zRtuLNiMS0d6iDr-MD5Si9NGLmmiEfw.ttf` (woff2 attendu)
9. `/casa-mia-vedrin/legacy/` : polices 375 Ko (moins de graisses, variable, subset)

Poids de la page la plus lourde : environ 1082 Ko (html 8, JS 1 gz, CSS 5 gz, polices 375, images 693).

Fichiers non modifiés, aucun commit.
