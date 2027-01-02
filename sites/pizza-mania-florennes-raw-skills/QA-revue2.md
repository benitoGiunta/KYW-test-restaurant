# QA revue 2 — pizza-mania-florennes / raw-skills

Faits mesurés (build, captures, audit). Aucune analyse de design.

## Build

- `scripts/q.sh pizza-mania-florennes-raw-skills-revue2-build` : exit 0, 5 pages générées, sitemap créé.
- Journal : `.logs/pizza-mania-florennes-raw-skills-revue2-build.log`

## Captures et planches

Serveur local : `dist/` sur port 4504, arrêté après usage.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-raw-skills-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-raw-skills-revue2/pizza-mania-florennes-item/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-raw-skills-revue2/pizza-mania-florennes-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-raw-skills-revue2/404/planche.png` |

Note : le crawl de l'audit rapporte 4 pages, le shoot n'a produit que 3 dossiers (accueil, carte, 404). La quatrième page n'a pas de capture dans cette passe.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 2 nœuds `color-contrast` (serious) |
| Contraste à revoir (axe) | 19 | 90 | 0 |
| LCP desktop (ms) | non mesuré (null) | 48 | 28 |
| LCP mobile (ms, throttled) | 1020 | 960 | 208 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles tactiles petites (desktop) | 2 | 2 | 1 |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Fps scroll desktop (pire frame ms) | 61 (17) | 60 (17) | 60 (17) |
| Mouvement réduit : texte caché / animé | 0 / non | — | 0 / non |

Détails utiles :
- Accueil : cibles petites `071 71 28 92 95x20`, `Facebook (nouvel onglet) 93x20` (desktop) ; `Pizza Mania, accueil 82x18` en mobile.
- Carte : mêmes cibles petites que l'accueil en desktop.
- 404 : cible petite `la page d'accueil 128x20`.
- Hauteur de page : accueil 3525 px desktop / 3863 px mobile ; carte 2941 / 4962 ; 404 900 / 844.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : `no robots.txt`
- WARN site : `no sitemap` (le build a pourtant généré `sitemap-index.xml` dans `dist/` ; l'audit ne le détecte pas à cette URL)
- Poids de la page la plus lourde : carte, ~86 KB ; html 15, JS 1 (gz), CSS 6 (gz), fonts 53, images 11.

## Notes

- La note du rapport indique que les FPS desktop sont mesurés en headless.
