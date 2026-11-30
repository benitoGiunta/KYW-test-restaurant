# QA revue 1 : napoli-jambes / awwwards (faits)

Build : `scripts/q.sh napoli-jambes-awwwards-revue1-build` : exit 0, 5 pages construites (`dist/napoli-jambes/awwwards/`).
Serveur de test : `http://127.0.0.1:4502/napoli-jambes/awwwards/`. Le serveur 4502 déjà actif (PID 14423) n'a pas été lancé par cette session : il n'a pas été arrêté.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/napoli-jambes/awwwards/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-awwwards-revue1/home/planche.png` |
| Carte `/napoli-jambes/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-awwwards-revue1/napoli-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-awwwards-revue1/napoli-jambes-item/planche.png` |
| Page 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-awwwards-revue1/404/planche.png` |

Les planches font 1920 x 5280 px (19 images chacune). Le script `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers et les a ignorés (journaux `.logs/napoli-jambes-awwwards-revue1-planche-*.log`) : disposition par défaut.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : color-contrast, 2 nœuds `#6b787d` sur `#fbfaf8`, 4,36:1, seuil 4,5:1) |
| Axe « needs review » | 90 | 364 | 0 |
| LCP bureau (ms) | 108 | 372 | 56 |
| CLS bureau | 0,001 | 0 | 0 |
| LCP mobile (ms, throttled) | 1920 | 1828 | 224 |
| CLS mobile | 0,002 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments WebGL masqués | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Carte : hauteur de la page et FPS de défilement à relever dans son `report.json`, non extraits ici.

## Audit (`audit.mjs`, 4 pages explorées)

- Résultat : **0 FAIL, 13 WARN**.
- 11 WARN « phrase répétée » sur `/napoli-jambes/awwwards/carte/` (lignes de prix `30 cm : … € 50 cm : … €`, répétées de 2 à 7 fois).
- 1 WARN `site` : pas de `robots.txt`.
- 1 WARN `site` : pas de `sitemap`.
- Page la plus lourde : `/napoli-jambes/awwwards/`, environ 448 Ko (HTML 5, JS 60 gz, CSS 6 gz, polices 48, images 329).
- Audit : 4 pages explorées, alors que la capture en a couvert 3 (la 404 est une page de contrôle, non une page du site).

## Notes de capture

- Le script de capture a enregistré l'accueil, la carte et la 404.
- Le hover et le défilement ont été relevés (`hover`, `scrollFps`) ; les valeurs détaillées sont dans les `report.json`.
- Aucun fichier source modifié, aucun commit.
