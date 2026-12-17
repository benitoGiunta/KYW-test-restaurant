# QA revue 2 — bord-o-wepion, variante legacy

Faits seulement (capture, audit, mesures). Serveur local `dist/` sur http://127.0.0.1:4503/bord-o-wepion/legacy/ (arrêté après la mesure). Build : `sites/bord-o-wepion-legacy` → `dist/bord-o-wepion/legacy/`, sans erreur.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/bord-o-wepion/legacy/`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue2/bord-o-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue2/bord-o-wepion-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-legacy-revue2/404/planche.png` |

Écart constaté : le shoot (`--crawl --nav`) a capturé 3 pages (accueil, carte, 404) ; l'audit a crawlé 4 pages (accueil, carte, écailler, réservation). Écailler et réservation n'ont pas de capture dans ce passage.

## Mesures par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe violations (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 |
| axe contrastNeedsReview | 6 | 0 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 76 (h1#hero-t) | 84 (img) | 36 (p) |
| LCP mobile throttlé (ms, élément) | 968 (h1#hero-t) | 1172 (img) | 228 (p) |
| Hauteur de page bureau / mobile (px) | 6155 / 7268 | 15931 / n.d. | 900 / n.d. |
| Éléments cachés (hiddenText) | 0 | 0 | 0 |
| Mouvement réduit (moving) | false | false | false |
| FPS défilement bureau (pire trame ms) | 60 (33) | n.d. | n.d. |
| FPS défilement mobile (pire trame ms) | 60 (17) | n.d. | n.d. |
| Parcours clavier (arrêts de focus) | 12 | 12 | 3 |
| Cibles de survol (h-xx) | 6 | n.d. | n.d. |

Notes : le rapport ne contient pas de champ de débordement horizontal (aucune donnée). Le FPS bureau est une borne basse (rendu logiciel headless).

Violation axe sur la 404 : `color-contrast` (serious, 2 nœuds) : `.kyw-footer__note` et `span`, `#6b787d` sur `#fbfaf8`, 4,36:1, 4,5:1 requis.

## Audit (audit.mjs)

Résultat : **0 FAIL, 14 WARN**, 4 pages crawlées. Poids de la page la plus lourde : accueil, environ 482 Ko.

WARN :
- `twitter:card` absent : accueil, carte, écailler, réservation (4).
- Phrase répétée : « 12 h 00 à 14 h 30 et 18 h 30 à 22 h 30 » : accueil (6x), carte (6x), écailler (6x), réservation (6x) (4).
- Carte : « 4 € la boule / 8 € les deux boules » (2x), « 4,8 € le verre 24 € la bouteille » (3x), « 5,5 € le verre 28 € la bouteille » (3x) (3).
- Écailler : « 2 huîtres plates de Zélande 3/0 » (3x) (1).
- Site : aucun robots.txt ; aucun sitemap détecté à l'emplacement contrôlé (le build indique pourtant `sitemap-index.xml` créé dans `sites/bord-o-wepion-legacy/dist`) (2).
