# QA revue 2 : zorba-jambes / portfolio (faits mesurés)

Build : `scripts/q.sh zorba-jambes-portfolio-revue2-build` (exit 0, 7 pages, dist/zorba-jambes/portfolio/).
Serveur de test : `dist/` servi sur http://127.0.0.1:4501/ (arrêté après les mesures).
Journaux complets : `/home/user/KYW-test-restaurant/.logs/zorba-jambes-portfolio-revue2-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/zorba-jambes/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue2/home/planche.png` |
| Carte (`/zorba-jambes/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue2/zorba-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue2/zorba-jambes-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue2/404/planche.png` |

Nombre de captures PNG : accueil 39, carte 37, 404 27.
Limite : `shoot.mjs --crawl --nav` n'a produit que 3 dossiers. Histoire, terrasse, emporter et réservation ne sont pas capturées. L'audit, lui, en a crawlé 6 (voir plus bas).
Note sur la planche : `scripts/planche.py` ne reconnaît pas `--colonnes` ni `--largeur`, qui sont lus comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920 px de large, 19 images chacune, avec les options par défaut.

## Mesures par page (summary.json et report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Revue contraste (needs review) | 23 | 13 | 0 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments cibles trop petites (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (bureau) | 0 | 0 | 0 |
| LCP bureau (ms) | 80 | 64 | 28 |
| CLS bureau | 0,035 | 0,01 | 0 |
| LCP mobile (ms) | 1184 | 1048 | 212 |
| CLS mobile | 0,004 | 0 | 0 |
| FPS défilement bureau / mobile | 59 / 59 | 60 / 60 | 60 / 60 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus visible absent | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Mouvement (idle) | oui | oui | non |
| Mouvement réduit : mouvement actif | non | non | non |
| Texte caché réduit | 0 | 0 | 0 |
| Couleur seule | 0 | 2 | 0 |
| Délai de stabilisation du héros (ms) | non mesuré | 2273 | 2143 |

Effet WebGL : `glOn: false` sur l'accueil (bureau). Champ `throttled` à vrai sur les trois pages (mobile).

## Lignes FAIL de l'audit

Aucune. Résultat : `0 FAIL, 14 WARN`.

## WARN de l'audit (14)

- Pages crawlées : `/zorba-jambes/portfolio/`, `carte/`, `histoire/`, `terrasse/`, `emporter/`, `reservation/` (6 pages).
- Phrase répétée (« Horaires du jour Midi et soir, fermé le mardi Avenue du Bourgmestre Je ») : 2 fois sur chacune des 6 pages.
- Phrase répétée (« 11:30 à 14:00, 18:00 à 22:00 ») : 12 fois sur l'accueil et la réservation, 6 fois sur carte, histoire, terrasse et emporter.
- `site` : pas de `robots.txt`.
- `site` : pas de `sitemap`. (Le build a pourtant écrit `sitemap-index.xml` dans `dist/`, à vérifier par l'audit.)

Décompte : 12 WARN de phrases répétées + 2 WARN de site = 14.

## Fait notable

- Le 404 porte une violation axe sérieuse (`color-contrast`, 2 nœuds) absente des deux autres pages.
- Le WARN « sitemap » est en contradiction avec le build (`sitemap-index.xml` créé).
