# QA revue 1 : cote-meuse / raw-skills (rôle captures)

Faits seulement, extraits des `report.json` et de l'audit. Build : `dist/cote-meuse/raw-skills/`, serveur local port 4504 (arrêté).

## Build
- `scripts/build-site.mjs sites/cote-meuse-raw-skills` : exit 0, 5 pages construites, sitemap créé.

## Captures et planches

| Page | Dossier de captures | Planche | Note |
|---|---|---|---|
| Accueil `/cote-meuse/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue1/home/planche.png` | 40 fichiers |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue1/cote-meuse-item/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue1/cote-meuse-item/planche.png` | 40 fichiers |
| Page absente (404 volontaire) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-raw-skills-revue1/404/planche.png` | 17 fichiers |

- `shoot.mjs --crawl --nav` : 3 pages capturées. `/le-bateau/` et `/infos/` sont présentes dans l'audit mais n'ont pas de dossier de capture.
- Planches : `planche.py` a été lancé avec `--colonnes 4 --largeur 480`, mais ces options n'ont pas été reconnues (elles ont été lues comme des fichiers, « ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec les dimensions par défaut (1920 px de large ; 19 images pour home et carte, 14 pour 404).

## Chiffres par page (desktop / mobile)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| Axe « contrastNeedsReview » | 9 | 18 | 0 |
| LCP desktop (ms) | 80 | 76 | 28 |
| LCP mobile (ms) | 1076 | 924 | 208 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments GL cachés | aucun | aucun | aucun |
| Petites cibles (desktop / mobile) | 8 / 8 | 8 / 8 | 0 / 0 |
| FPS scroll desktop / mobile | 60 / 61 | 60 / 60 | 60 / 61 |
| Texte caché en réduit mouvement | 0 | 0 | 0 |
| Clavier : focus visible manquant / invisible | 0 / 0 | 0 / 0 | n.a. |
| Clavier : focus bloqué | non | non | oui, « focus left the page » (page 404) |
| Clavier : lien d'évitement en premier | non | non | n.a. |

- Accueil : 7 cibles de survol mesurées, 0 erreur signalée.
- Page 404 : `--nav` n'a trouvé aucun lien à cliquer.

## Audit (`audit.mjs`)
- Résultat : **0 FAIL, 7 WARN**, 4 pages explorées, page la plus lourde `/le-bateau/` (~517 Ko ; 1 script JS gz, 5 CSS gz, 38 polices, 468 Ko d'images).
- WARN :
  1. `/cote-meuse/raw-skills/` : `twitter:card` absent
  2. `/carte/` : `twitter:card` absent
  3. `/le-bateau/` : `twitter:card` absent
  4. `/infos/` : `twitter:card` absent
  5. `/infos/` : phrase répétée 2 fois « Quai des Chasseurs Ardennais 3, 5000 Namur »
  6. site : pas de `robots.txt`
  7. site : pas de `sitemap` (le build crée pourtant `sitemap-index.xml` dans `dist/`, à vérifier au niveau de l'URL servie)

## Journaux
- Build : `/home/user/KYW-test-restaurant/.logs/cote-meuse-raw-skills-revue1-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/cote-meuse-raw-skills-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/cote-meuse-raw-skills-revue1-audit.log`
