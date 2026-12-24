# QA revue 1 — rive-avocats-legacy (version avocat-v1)

Build : `dist/rive-avocats/legacy/` (9 pages HTML, sitemap généré). Serveur local : port 4503, arrêté après contrôle.
Audit : 8 pages explorées depuis `http://127.0.0.1:4503/rive-avocats/legacy/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue1/home/planche.png` |
| Notre philosophie (fiche) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue1/rive-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue1/rive-avocats-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue1/404/planche.png` |

Rapports bruts : `report.json` dans chaque dossier. Journal de capture : `.logs/rive-avocats-legacy-revue1-shoot.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | Notre philosophie | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| LCP desktop (ms) | 384 | 356 | 52 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms) | 1204 | 624 | 212 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Survol sans changement | 0 | 0 | 2 |
| Clavier : focus non visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |

Détail axe 404 : `color-contrast` sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).

Remarque : les mesures LCP desktop sont celles d'un rendu headless sur GPU logiciel ; la valeur mobile est celle à retenir.

## Audit (`scripts/q.sh rive-avocats-legacy-revue1-audit`)

- Résumé : **0 FAIL, 91 WARN**.
- Poids de la page la plus lourde : ~1916 Ko (fontes 1495 Ko, images 411 Ko).
- Journal complet : `.logs/rive-avocats-legacy-revue1-audit.log`.

## Lacunes de cette passe

- Captures faites sur 3 dossiers de pages (accueil, une fiche, 404) ; les 8 pages explorées par l'audit ne sont pas toutes capturées.
