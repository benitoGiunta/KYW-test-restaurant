# QA revue 2 — zorba-jambes / raw-skills

Build : `scripts/q.sh zorba-jambes-raw-skills-revue2-build` exit 0 (5 pages, dist/zorba-jambes/raw-skills/).
Serveur : port 4504, arrêté après capture.
Captures : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue2/` (résumé : `.../summary.json`).
Journaux : `.logs/zorba-jambes-raw-skills-revue2-{build,shoot,audit}.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/zorba-jambes/raw-skills/` | `.shots-zorba-jambes-raw-skills-revue2/home/` | `.shots-zorba-jambes-raw-skills-revue2/home/planche.png` |
| Carte `/zorba-jambes/raw-skills/carte/` | `.shots-zorba-jambes-raw-skills-revue2/zorba-jambes-item/` | `.shots-zorba-jambes-raw-skills-revue2/zorba-jambes-item/planche.png` |
| Page 404 (sonde du crawl `__shoot-missing-page-*`) | `.shots-zorba-jambes-raw-skills-revue2/404/` | `.shots-zorba-jambes-raw-skills-revue2/404/planche.png` |

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Contrastes à vérifier (axe) | 6 | 15 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 72 / 1068 | 72 / 1044 | 52 / 240 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments en débordement (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés (texte réduit / glHidden desktop) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop) | 1 | 1 | 1 |
| Fluidité desktop / mobile (fps) | 60 / 61 | 60 / 61 | 60 / 61 |
| Stabilisation du hero (ms) | 2658 | 2594 | 2157 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Hover sans changement | 0 | 0 | 2 |
| Contraste seul (color-only) | 0 | 1 | 0 |
| Mouvement au repos | non | non | non |

Remarques factuelles : la fluidité desktop est mesurée en headless sur GPU logiciel (plancher, pas mesure matérielle). Le mobile est à 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`, `.logs/zorba-jambes-raw-skills-revue2-audit.log`)

- FAIL : 0
- WARN : 3
  - `/zorba-jambes/raw-skills/` : meta description de 173 caractères (cible 50-160)
  - site : pas de robots.txt
  - site : pas de sitemap (audit) — le build a pourtant produit `sitemap-index.xml` dans dist/

Pages crawlées : 4. Page la plus lourde : `/zorba-jambes/raw-skills/carte/`, ~572 KB (502 KB d'images, 55 KB de polices).

## Notes de lecture

- Le dossier `404/` vient de la sonde de crawl (URL inexistante), pas d'une page du site.
- Le cadre `skipLinkFirst` vaut `false` sur les 3 pages alors que la liste des arrêts clavier commence par « Aller au contenu » : le critère du script et la liste brute ne concordent pas, à vérifier.
- Planches : `planche.py` a affiché « ignoré 480 » (son analyse d'options traite la valeur de `--largeur` comme un fichier) ; les planches ont été produites (1920 px de large, 19 vignettes chacune).
