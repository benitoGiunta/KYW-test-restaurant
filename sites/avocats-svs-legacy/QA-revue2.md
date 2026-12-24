# QA revue 2 : avocats-svs-legacy (variante legacy)

Rôle : captures · Passe : revue2 · Version : avocat-v1 · Phase : avocats
Build : `scripts/build-site.mjs sites/avocats-svs-legacy` → `dist/avocats-svs/legacy/` (exit 0, 3 pages).
Serveur local : `dist/` sur http://127.0.0.1:4503/ (arrêté après les captures).

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /avocats-svs/legacy/ | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue2/home/planche.png` |
| Mentions légales | /avocats-svs/legacy/mentions/ | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue2/avocats-svs-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue2/avocats-svs-item/planche.png` |
| 404 | /__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-legacy-revue2/404/planche.png` |

Remarque outil : `scripts/planche.py` a ignoré `--colonnes 4` et `--largeur 480` (lus comme fichiers) ; les planches sont sorties en 1920 × 5280 px, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Mentions | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious, color-contrast) |
| LCP desktop / mobile (ms) | 48 / 680 | 40 / 664 | 40 / 248 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Hauteur desktop / mobile (px) | 4252 / 5803 | 1813 / 2030 | 900 / 844 |
| FPS scroll desktop (headless) | 60 | 60 | 60 |
| Éléments cachés (hiddenText, reduced) | 0 | 0 | 0 |
| Mouvement en réduit (reduced.moving) | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128 × 20) |
| Focus clavier sans indicateur visible | aucun | aucun | aucun |
| Focus invisible | aucun | aucun | aucun |
| Piège clavier | non | non | non (focus sort de la page après « Réalisé par ») |
| Lien d'évitement en premier | non | non | non |

Détail axe 404 : `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, texte #6b787d sur #fbfaf8 à 4,36:1 (seuil 4,5:1).

Mouvement : `idleMotion` false sur l'accueil et les mentions ; `settledMs` 2 186 / 2 184 / 2 145 ms (desktop).

Survol : 2 cibles testées par page ; sur l'accueil, « Écrire un e-mail » change de couleur au survol ; sur les mentions, « SVS Avocats, accueil » change d'opacité ; sur le 404, aucun changement au survol (`noHoverChange` : 2 cibles).

## Audit (audit.mjs)

Résultat : **0 FAIL, 2 WARN**. 2 pages explorées (accueil et mentions) ; poids de la page la plus lourde ~58 Ko ; HTML 3, JS 1 (gz), CSS 4 (gz), polices 34, images 16.

- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Note : le journal de l'audit affiche `2 FAIL` à la première tentative (serveur non démarré, lancement de shoot/audit avant le serveur) ; ce résultat est à ignorer, il est remplacé par le run ci-dessus, serveur actif.

## Lignes FAIL

Aucune ligne FAIL dans l'audit final.
Point relevé par les captures et axe (non classé FAIL par l'audit) : contraste insuffisant du pied de page sur la page 404 (4,36:1 sur fond #fbfaf8).

## Fichiers

Aucun fichier source modifié. Aucun commit.
