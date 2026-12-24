# QA revue 1 — bds-avocats / legacy

Faits extraits des `report.json` (captures et audit) du build `sites/bds-avocats-legacy` (sortie `dist/bds-avocats/legacy/`), servi en local sur le port 4503. Aucune analyse de design.

Journaux : `.logs/bds-avocats-legacy-revue1-*.log`.

## Pages capturées

Le crawl a relevé 27 pages ; la capture (`shoot.mjs --crawl --nav`) n'en a produit que 3 dossiers.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bds-avocats/legacy/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue1/home/planche.png` |
| Item `/nos-priorites/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue1/bds-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue1/bds-avocats-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-legacy-revue1/404/planche.png` |

Chaque dossier contient 13 captures desktop (`d-*.png`) et 6 mobiles (`m-*.png`), plus `planche.png` et `report.json`.

## Chiffres par page (report.json)

| Indicateur | Accueil | Nos priorités | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (`contrastNeedsReview`) | 44 | 9 | 0 |
| CLS desktop / mobile | 0,001 / 0,005 | 0,015 / 0,010 | 0 / 0 |
| LCP desktop / mobile (ms) | 376 / 780 | 348 / 2 468 | 60 / 220 |
| Élément LCP | `img.affiche-fond` (both) | `img` (both) | `p` (both) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 2 / 2 | 2 / 2 | 28 / 28 |
| Offenders (desktop / mobile) | 2 / 2 | 2 / 2 | 2 / 2 |
| Clavier : lien d'évitement en premier (`skipLinkFirst`) | faux | faux | faux |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué (`stuck`) | non | non | non |
| Survol : cibles sans changement couleur seule (`colorOnly`) | 4 | 2 | 0 |
| Survol : cibles sans changement de survol (`noHoverChange`) | 1 | 2 | 2 |
| Survol : cibles recouvertes (`covered`) | 0 | 0 | 0 |
| Mouvement réduit : texte caché / animations | 0 / non | 0 / non | 0 / non |

Notes :
- Le LCP desktop est nul pour les trois pages dans les champs `vitals` agrégés ; les valeurs ci-dessus viennent de `vitals.lcpMs`.
- Sur les trois pages, `skipLinkFirst` est faux : le premier arrêt clavier n'est pas le lien d'évitement (page 404 : premier arrêt « la page d'accueil »).

## Audit (`audit.mjs`)

- 27 pages crawlées.
- Poids de la page la plus lourde (`/bds-avocats/legacy/`) : environ 1 819 Ko (HTML 3, JS 1 gz, CSS 4 gz, polices 484 Ko, images 1 326 Ko).
- Résultat : **0 FAIL, 310 WARN**.
- Exemple de WARN : `/bds-avocats/legacy/politique-de-confidentialite/`, polices 484 Ko (moins de graisses, police variable, sous-ensemble).
- Décompte : `grep -c "^FAIL"` = 0 ; `grep -c "^WARN"` = 310.

## Lignes FAIL

Aucune.
