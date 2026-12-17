# QA revue 1 : zorba-jambes / legacy (captures, faits)

Build : `scripts/q.sh zorba-jambes-legacy-revue1-build` : exit 0, 8 pages, dist/zorba-jambes/legacy/.
Serveur local : port 4503 (arrêté après les captures).
Audit : 7 pages explorées depuis `/zorba-jambes/legacy/`.

## Dossiers de captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/zorba-jambes/legacy/`) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue1/home/planche.png` |
| Page 404 | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue1/404/planche.png` |
| Page item (`/carte/`, nommée « zorba-jambes-item ») | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue1/zorba-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue1/zorba-jambes-item/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue1/summary.json`.

Note outil : `scripts/planche.py` ignore `--colonnes` et `--largeur` (le parsing des options décale les arguments). Les planches sont sorties en 3 colonnes × 640 px (1920 × 5280), valeurs par défaut.

## Chiffres des report.json

| Mesure | Accueil | 404 | Item (carte) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 0 | 1 (color-contrast, sérieux) | 0 |
| axe : contrastNeedsReview | 7 | 0 | 0 |
| CLS desktop / mobile | 0,048 / 0,002 | 0 / 0 | 0,004 / 0,004 |
| LCP desktop / mobile (ms) | 368 (img) / 780 (img) | 40 (p) / 208 (p) | 412 (img) / 664 (p.lead) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 1 / 1 | 1 / 1 | 1 / 1 |
| Éléments GL cachés | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier (`skipLinkFirst`) | non | non | non |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus piégé | non | non | non |
| Clavier : sans focus visible | 0 | 0 | 0 |

Détail clavier :
- Accueil : arrêts de tabulation sur le lien « Aller au contenu », la navigation, les réservations et les cartes du menu.
- 404 : arrêts sur « la page d'accueil » et « Réalisé par » ; la fin de tabulation sort de la page (« focus left the page »).
- Item : arrêts sur « Aller au contenu », la navigation, « Réserver » et les quatre rubriques de la carte.

Le champ `skipLinkFirst` vaut `false` sur les trois pages, alors que « Aller au contenu » apparaît en premier dans la liste des arrêts de l'accueil et de l'item. Cause non vérifiée (détecteur du script ou ordre de tabulation).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 38 (répartis sur 7 pages et le site). Exemples : « sentence repeated 2x: "Tous nos plats sont à emporter." » sur l'accueil ; « no robots.txt » et « no sitemap » au niveau du site.

Journal complet : `/home/user/KYW-test-restaurant/.logs/zorba-jambes-legacy-revue1-audit.log`.
