# QA revue 2 : eau-vive-profondeville, variante legacy

Faits seulement (build, captures, audit). Build : `dist/eau-vive-profondeville/legacy/`, serveur local port 4503, arrêté après usage.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue2/home/planche.png` |
| Carte (`/la-carte/`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue2/eau-vive-profondeville-item/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue2/eau-vive-profondeville-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-legacy-revue2/404/planche.png` |

Remarque : la commande de planche a reçu `--colonnes 4 --largeur 480` ; `scripts/planche.py` n'a pas reconnu ces options (elles ont été lues comme fichiers, « ignoré »). Les planches sont sorties en 1920 × 5280 px, 19 images chacune, sans ces réglages.

Le crawl de l'audit a trouvé 5 pages ; la capture (`--crawl --nav`) n'en a fait que 3 dossiers (voir ci-dessus).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à revoir 5) | 0 (contrast à revoir 0) | 1 `color-contrast` (serious), 2 nœuds |
| CLS bureau / mobile | 0,009 / 0,015 | 0,002 / 0,002 | 0 / 0 |
| LCP bureau / mobile (ms) | 388 / 652 | 332 / 656 | 32 / 212 |
| LCP élément bureau | img | h1 | p |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments cachés GL (bureau / mobile) | aucun / aucun | aucun / aucun | aucun / aucun |
| Texte caché (reduced motion) | 0 | (idem) | 0 |
| FPS scroll bureau / mobile | 60 / 60 | 60 / 61 | 61 / 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : `skipLinkFirst` (rapport) | false | false | false |
| Hover : éléments sans changement hors couleur | 6 | 4 | 0 |
| Hover : éléments sans changement | 1 | 2 | 2 |

Clavier, premier arrêt : le lien « Aller au contenu » est bien le premier arrêt sur l'accueil et la carte ; le champ `skipLinkFirst` du rapport reste à `false` sur les trois pages.

Accueil, H1 : « Deux étoiles dans un ancien moulin ». Carte, H1 : « La carte ». 404, H1 : « Page introuvable ».

Notes du rapport : FPS bureau mesurés sur GPU logiciel headless (plancher, pas une mesure matérielle) ; mobile à ralentissement CPU x4 et 4G lente.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 70
- Journal : `/home/user/KYW-test-restaurant/.logs/eau-vive-profondeville-legacy-revue2-audit.log`
- Poids de la page la plus lourde : `/galerie/`, environ 2565 KB (images 2167 KB, polices 389 KB).

## Fichiers

Aucun fichier source modifié, aucun commit.
