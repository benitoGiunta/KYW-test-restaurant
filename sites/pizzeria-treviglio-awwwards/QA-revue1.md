# QA revue 1 : pizzeria-treviglio, variante awwwards

Faits seulement, extraits des `report.json` de la capture et du rapport d'audit. Aucun fichier source modifié.

Build : `dist/pizzeria-treviglio/awwwards/` (5 pages construites, exit 0).
Serveur de test : `dist/` servi sur http://127.0.0.1:4502/ (arrêté après les captures).
Journal de capture : `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-awwwards-revue1-shoot.log` (`shootFailed` = null sur les 3 pages).

## Dossiers de captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-treviglio/awwwards/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-revue1/home/planche.png` |
| Carte `/pizzeria-treviglio/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-revue1/pizzeria-treviglio-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-revue1/pizzeria-treviglio-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-revue1/404/planche.png` |

Les planches ont été générées par `scripts/planche.py` sans les options `--colonnes 4 --largeur 480` : le script ne les reconnaît pas et les traite comme des fichiers (`ignoré 4`, `ignoré 480`). Résultat : 1920 x 5280 px, 19 images, disposition par défaut.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious, `color-contrast`, 2 nœuds) |
| axe contrastNeedsReview | 8 | 3 | 0 |
| LCP desktop (ms) | 60 | 52 | 32 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms) | 1024 | 908 | 212 |
| CLS mobile | 0 | 0 | 0 |
| Chargement desktop / mobile (ms) | 90 / 1928 | 90 / 1831 | 20 / 404 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Texte caché en reduced motion | 0 | 0 | 0 |
| Arrêts clavier (keyboard.stops) | 12 | 12 | 3 |
| Cibles de survol testées / sans changement de couleur seul | 7 / 1 | 7 / 2 | 2 / 0 |

Détails utiles :
- Accueil, LCP desktop sur `h1#h1.display`.
- 404, violation axe : `.kyw-footer__note` et un `span`, couleur #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- 404, cible trop petite mobile : « la page d'accueil 128x20 » ; cible trop petite desktop : 1 (libellé non relevé).

## Rapport d'audit (`audit.mjs`)

- 0 FAIL, 2 WARN.
- WARN site : « no robots.txt », « no sitemap ».
- « 4 pages crawled » annoncé par l'audit ; les captures n'en ont produit que 3 (accueil, carte, 404).
- Page la plus lourde : `/pizzeria-treviglio/awwwards/carte/`, ~214 KB (html 7, JS 61 gz, CSS 6 gz, fonts 64, images 77).

Journal : `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-awwwards-revue1-audit.log`.
