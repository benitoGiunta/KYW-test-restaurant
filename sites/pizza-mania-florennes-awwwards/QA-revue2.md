# QA revue 2 : pizza-mania-florennes, variante awwwards

Faits seulement (mesures et captures). Aucun changement de source, aucun commit.
Serveur local : `dist/` servi sur 127.0.0.1:4502, URL `http://127.0.0.1:4502/pizza-mania-florennes/awwwards/`.
Build : OK (exit 0, 5 pages, `dist/pizza-mania-florennes/awwwards/`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-awwwards-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-awwwards-revue2/pizza-mania-florennes-item/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-awwwards-revue2/pizza-mania-florennes-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-awwwards-revue2/404/planche.png` |

Chaque dossier contient un `report.json` (et `summary.json` au niveau du dossier parent). Le crawl a trouvé 4 pages ; la capture en a traité 3 (accueil, carte, 404). Les pages `/reservation/` et `/a-propos/` ne figurent pas dans les dossiers de captures.

## Mesures par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (`color-contrast`, sérieux 1) |
| Axe : « contrast needs review » | 27 | 235 | 0 |
| CLS desktop | 0,001 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 104 (`span.hero__40-encre`) | 88 (`p.page-tete__chapeau`) | 40 (`p`) |
| LCP mobile (ms) | 1088 (`span.hero__40-encre`) | 1176 (`p.page-tete__chapeau`) | 284 (`p`) |
| FPS scroll desktop | 60 (pire trame 17 ms) | 60 (pire trame 17 ms) | 60 (pire trame 17 ms) |
| FPS scroll mobile | 60 (pire trame 17 ms) | 60 (pire trame 17 ms) | 61 (pire trame 17 ms) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments en débordement (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (mobile) | 0 | 0 | 1 |
| WebGL activé (desktop) | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : premier arrêt = lien d'évitement | `skipLinkFirst` = false (premier arrêt : « Aller au contenu ») | idem | idem (premier arrêt : « la page d'accueil ») |
| Clavier : focus sans indicateur visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non, sortie du focus de la page (« body: focus left the page ») |
| Mouvement réduit : texte caché / animation active | 0 / non | 0 / non | 0 / non |

## Audit (`audit.mjs`, 4 pages crawlées)

- 0 FAIL, 2 WARN.
- WARN site : « no robots.txt »
- WARN site : « no sitemap »
- Note : l'audit interroge la racine de `127.0.0.1:4502`, alors que le site est servi sous `/pizza-mania-florennes/awwwards/`. Le build a produit `sitemap-index.xml` dans `sites/pizza-mania-florennes-awwwards/dist`.
- Page la plus lourde selon l'audit : `/a-propos/`, environ 263 Ko (HTML 3, JS 61 gz, CSS 6 gz, polices 172, images 21).

## Lignes FAIL

Aucune.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/pizza-mania-florennes-awwwards-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/pizza-mania-florennes-awwwards-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/pizza-mania-florennes-awwwards-revue2-audit.log`
