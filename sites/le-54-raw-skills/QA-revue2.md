# QA revue 2 — le-54-raw-skills (faits)

Build : `scripts/q.sh le-54-raw-skills-revue2-build` exit 0 (5 pages, 1,14 s).
Serveur : `dist` sur port 4504, arrêté (PID 3844, SIGKILL après SIGTERM sans effet).
Journaux : `.logs/le-54-raw-skills-revue2-{build,shoot,audit,planche-*}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-54/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue2/home/planche.png` |
| Carte `/le-54/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue2/le-54-item/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue2/le-54-item/planche.png` |
| 404 (page manquante) | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-54-raw-skills-revue2/404/planche.png` |

Note : les options `--colonnes 4 --largeur 480` de `planche.py` ne sont pas prises en compte (le parseur lit `4` et `480` comme fichiers, « ignoré »). Les planches sont produites en 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 règle : `color-contrast` (serious), 2 nœuds |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 148 | 88 | 56 |
| LCP mobile (ms) | 960 | 1012 | 264 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Fréquence de défilement desktop (fps) | 61 | 60 | 60 |
| Chargement desktop / mobile (settled ms) | 2672 / 3130 | — | 2418 mobile |

Détails :
- 404, violation `color-contrast` : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- 404, cible tactile petite : « la page d'accueil 128x20 » (lien de 128 × 20 px).
- Accueil : 8 contrastes à vérifier manuellement (`contrastNeedsReview`).
- Clavier accueil : 12 arrêts de tabulation, premier arrêt « Aller au contenu » présent mais lien d'évitement non détecté en premier (`skipLinkFirst: false`).

## Audit (audit.mjs)

Résultat : **0 FAIL, 2 WARN**.
- WARN site : no robots.txt
- WARN site : no sitemap

Le build a créé `sitemap-index.xml` dans `sites/le-54-raw-skills/dist` ; l'audit ne le voit pas à la racine servie.

Poids de la page la plus lourde : `/le-54/raw-skills/maison/`, environ 372 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 45, images 316).
