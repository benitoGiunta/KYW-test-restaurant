# QA revue 2 : avocat-brion, variante portfolio (captures et audit, faits uniquement)

Build : `scripts/build-site.mjs sites/avocat-brion-portfolio` (exit 0, 9 pages, `dist/avocat-brion/portfolio/`).
Serveur local : `http://127.0.0.1:4501/avocat-brion/portfolio/` (arrêté après la passe).
Captures : `shoot.mjs --crawl --nav` ; audit : `audit.mjs` (8 pages explorées).

## Dossiers de captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue2/home/planche.png` |
| L'avocat (`/avocat/`) | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue2/avocat-brion-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue2/avocat-brion-item/planche.png` |
| Page 404 | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue2/404/planche.png` |

Les autres pages (matières, honoraires, rendez-vous, contact, mentions) ne sont pas dans le lot de captures de cette passe : le crawl de `shoot.mjs` n'a produit que ces trois dossiers.

## Chiffres par page (report.json)

| Mesure | Accueil | L'avocat | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 règle (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 64 ms | 40 ms | 24 ms |
| LCP mobile (throttled) | 888 ms | 916 ms | 204 ms |
| CLS desktop | 0,013 | 0,001 | 0 |
| CLS mobile | 0,022 | 0,019 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 | 0 | 1 (lien « la page d'accueil », 128x20, desktop et mobile) |
| Texte masqué en réduction de mouvement | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué (stuck) | non | non | non |
| Arrêts de tabulation | 12 | 12 | 3 |
| Survol sans changement visible | 2 | 3 | 2 |
| Changement par couleur seule | 1 | 0 | 0 |
| Mouvement au repos | non | non | non |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | n. d. (61 desktop) |

Note du rapport : le FPS desktop est mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; les chiffres mobiles sont à 4x de ralentissement CPU.

## Audit (audit.mjs)

- Lignes FAIL : 0.
- Lignes WARN : 2 (`site` : « no robots.txt » ; « no sitemap »).
- Résumé : `0 FAIL, 2 WARN`.
- Journal complet : `/home/user/KYW-test-restaurant/.logs/avocat-brion-portfolio-revue2-audit.log`.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/avocat-brion-portfolio-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/avocat-brion-portfolio-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/avocat-brion-portfolio-revue2-audit.log`
