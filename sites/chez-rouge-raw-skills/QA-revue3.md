# QA revue 3 — chez-rouge / raw-skills (rôle captures, phase test)

Build : `sites/chez-rouge-raw-skills` → `dist/chez-rouge/raw-skills/`, exit 0 (5 pages construites).
Serveur : `dist` sur 127.0.0.1:4504, arrêté après les captures.

## Captures et planches

| Dossier de captures | Planche | Contenu |
|---|---|---|
| `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue3/home/planche.png` | 19 images (d-*, m-*) |
| `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue3/chez-rouge-item/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue3/chez-rouge-item/planche.png` | 19 images (d-*, m-*) |
| `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue3/404/planche.png` | 19 images (d-*, m-*) |

Écart de commande : `scripts/planche.py` a lu `--colonnes 4 --largeur 480` comme des fichiers image (« ignoré 4 », « ignoré 480 »). Les planches sont sorties avec les valeurs par défaut du script (1920 px de large, 5280 px de haut).

Le shoot a aussi écrit `.shots-chez-rouge-raw-skills-revue3/summary.json`. Le journal est `.logs/chez-rouge-raw-skills-revue3-shoot.log`.

## Mesures par page (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations / sérieuses / contraste à vérifier) | LCP desktop / mobile | CLS desktop / mobile | Débordement H desktop / mobile | Cibles petites desktop / mobile | Éléments cachés | FPS scroll desktop / mobile | Clavier (arrêts, focus invisible, focus sans trace) |
|---|---|---|---|---|---|---|---|---|---|---|
| home (`/chez-rouge/raw-skills/`) | 0 | 0 | 0 / 0 / 28 | 92 ms / 1344 ms | 0 / 0 | non / non | 0 / 0 | 0 | 61 / 61 | 12 arrêts, 0 invisible, 0 sans trace |
| chez-rouge-item (`/carte/`) | 0 | 0 | 0 / 0 / 61 | 88 ms / 868 ms | 0 / 0 | non / non | 0 / 0 | 0 | 60 / 60 | 12 arrêts, 0 invisible, 0 sans trace |
| 404 (`/__shoot-missing-page-…`) | 0 | 0 | 2 nœuds color-contrast (impact serious) / 1 / 0 | 36 ms / 240 ms | 0 / 0 | non / non | 1 / 1 | 0 | 60 / 61 | 3 arrêts, 0 invisible, 0 sans trace |

Détails utiles :
- Cibles petites en 404 : « la page d'accueil 128x20 » (desktop et mobile), soit le lien de retour.
- Axe 404 : color-contrast sur des nœuds du pied de page (`.kyw-footer_…`).
- Lecture `summary.json` : `heroSettledMs` 2534 (home), 2379 (carte), 2162 (404) ; `movingReduced` false sur les trois pages ; `skipLinkFirst` false sur les trois pages.
- Le compteur `noHoverChange` cité dans la sortie du shoot n'a pas été extrait de report.json.

## Audit (audit.mjs sur http://127.0.0.1:4504/chez-rouge/raw-skills/)

Résultat : 0 FAIL, 6 WARN. Journal : `.logs/chez-rouge-raw-skills-revue3-audit.log`.

FAIL : aucun.

WARN :
1. `/chez-rouge/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/chez-rouge/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
3. `/chez-rouge/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
4. `/chez-rouge/raw-skills/infos/` : 12 tirets em/en dans le texte visible.
5. site : pas de robots.txt.
6. site : pas de sitemap (la sortie du build annonce pourtant `sitemap-index.xml` dans `dist`).

Pages crawlées par l'audit : 4. Page la plus lourde : `/chez-rouge/raw-skills/maison/`, environ 570 Ko.

## Fichiers modifiés

Aucun fichier source modifié. Aucun commit.
