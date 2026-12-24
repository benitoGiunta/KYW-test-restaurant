# QA build — bds-avocats / awwwards (passe build, avocat-v1)

Site : `dist/bds-avocats/awwwards/` servi en local (port 4502, serveur arrêté après contrôle).
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de page. Audit : `audit.mjs`, 6 pages explorées.

## Pages capturées

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/bds-avocats/awwwards/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-build/home/planche.png` |
| Matières (fiche) | `/bds-avocats/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-build/bds-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-build/bds-avocats-item/planche.png` |
| 404 | URL inexistante (volontaire) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-build/404/planche.png` |

Chaque dossier contient `report.json`, des captures `d-*` (bureau), `m-*` (mobile), `h-*` (survol), `k-*` (focus clavier), `r-*` (réduction de mouvement).

## Chiffres par page (extraits des report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 4 contrastes à revoir) | 0 (serious 0 ; 2 contrastes à revoir) | 1 (`color-contrast`, serious, 2 nœuds) |
| LCP bureau | 64 ms | 124 ms | 36 ms |
| CLS bureau | 0,04 | 0 | 0 |
| LCP mobile (ralenti) | 1 640 ms | 812 ms | 204 ms |
| CLS mobile (ralenti) | 0,256 | 0,256 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 3 / 3 | 2 / 2 | 1 / 1 |
| Éléments cachés WebGL | 0 | 0 | 0 |
| Hauteur de page bureau / mobile (px) | 4 881 / 4 411 | 4 906 / 5 334 | 900 / 844 |
| Arrêts de tabulation clavier | 12 | 12 | 3 |
| Texte caché (réduction de mouvement) | 0 | 0 | 0 |
| Mouvement en réduction de mouvement | non | non | non |

Détail utile :
- Accueil, cibles petites (bureau) : « Voir toutes les matières » 199×23, « Comment sont calculés le … » 324×23, « Adresses et contact » 170×23 (mobile : 179×21, 292×21, 153×21).
- Violation axe 404 : `color-contrast` sur `.kyw-footer__note` et un `span`, texte `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1). Le pied de page KYW est partagé par toutes les pages : la même violation est attendue ailleurs si la couleur est commune.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 5 WARN**.
- FAIL : aucun.
- WARN :
  1. `/bds-avocats/awwwards/cabinet/` — phrase répétée 2 fois : « Droit de la famille (séparation, filiation, liquidation de régimes mat… »
  2. `/bds-avocats/awwwards/cabinet/` — phrase répétée 2 fois : « Droit des biens (propriété, servitude, baux à loyers et baux commercia… »
  3. `/bds-avocats/awwwards/cabinet/` — phrase répétée 3 fois : « Membre de la Conférence du jeune barreau »
  4. Site — pas de `robots.txt`
  5. Site — pas de `sitemap`

Note : `sitemap-index.xml` est bien produit au build (`sites/bds-avocats-awwwards/dist`). Le WARN « no sitemap » de l'audit porte sur une URL sans sitemap résolu depuis la racine servie ; à vérifier par l'agent SEO, pas corrigé ici.

## Notes de passe

- Le premier passage de captures a échoué (serveur pas encore démarré : `ERR_CONNECTION_REFUSED`) ; relancé après démarrage du serveur. Les chiffres ci-dessus viennent du second passage.
- `scripts/planche.py` : les valeurs `--colonnes 4` et `--largeur 480` sont aussi lues comme fichiers (« ignoré 4 », « ignoré 480 »), sans effet sur le résultat (planches de 1920 px = 4 × 480).
- Aucun fichier source modifié, aucun commit.
