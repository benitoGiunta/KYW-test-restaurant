# QA revue 2 : chez-rouge, variante legacy

Faits seulement, mesurés sur le build local (`dist/chez-rouge/legacy/`, servi sur 127.0.0.1:4503). Aucun fichier source modifié.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/chez-rouge/legacy/`) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue2/home/planche.png` |
| Menu (`/chez-rouge/legacy/menu/`) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue2/chez-rouge-item/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue2/chez-rouge-item/planche.png` |
| 404 (URL absente, volontaire) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue2/404/planche.png` |

Rapport global des captures : `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue2/summary.json`.

Note : le crawl n'a retenu que 3 pages (accueil, menu, 404). La page `/presse/` n'a pas été capturée ni auditée.

Note sur les planches : `scripts/planche.py` a lu `4` et `480` comme des fichiers (messages « ignoré » dans les journaux `.logs/chez-rouge-legacy-revue2-planche-*.log`), car les options `--colonnes` et `--largeur` n'ont pas été reconnues sous cette forme. Les planches ont été produites (1920 px de large, 19 images chacune), mais la mise en page est celle par défaut.

## Chiffres par page (report.json)

| Mesure | Accueil (bureau / mobile) | Menu (bureau / mobile) | 404 (bureau / mobile) |
|---|---|---|---|
| Erreurs console | 0 / 0 | 0 / 0 | 0 / 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` x2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1) |
| Axe « needs review » | 3 | 2 | 0 |
| LCP (ms) | 756 / 1208 | 780 / 1212 | 36 / 224 |
| CLS | 0 / 0,001 | 0,007 / 0,063 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments de texte cachés (mouvement réduit) | 0 | 0 | 0 |
| Cibles tactiles < 24 px | 7 / 1 | 4 / 1 | 1 / 1 |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| FPS défilement | 60 / 61 | 61 / 60 | 60 / 61 |
| Lien d'évitement en premier | non | non | non |

Autres données de l'audit de captures (summary.json) : `noHoverChange` = 3 sur accueil et menu, 0 sur 404 ; `colorOnly` = 1 sur accueil, menu et 404 ; `idleMotion` = false partout ; `movingReduced` = false partout ; `heroSettledMs` entre 2 151 et 2 950 ms (bureau).

Cibles tactiles < 24 px signalées sur l'accueil (bureau) : numéro de téléphone (144x20), « Toute la carte du moment » (202x18), « La revue de presse » (151x18), e-mail (162x17), Instagram (229x17), « Kritzolina » (59x13). Sur mobile : « Kritzolina » (59x13) seulement.

Parcours clavier de l'accueil : Aller au contenu, Bistrot de quartier, Menu, Presse, Chez Rouge, Réserver, Instagram, téléphone, Réserver une table, Toute la carte du moment, puis deux liens de presse. Aucun blocage.

## Audit (audit.mjs)

Résultat final : **0 FAIL, 26 WARN**.
Page la plus lourde : `/chez-rouge/legacy/`, environ 741 Ko (html 4, JS 1 gz, CSS 5 gz, polices 389, images 343).
Journal : `/home/user/KYW-test-restaurant/.logs/chez-rouge-legacy-revue2-audit.log`.

## Lignes FAIL

Aucune.
