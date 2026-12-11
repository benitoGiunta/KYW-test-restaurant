# QA revue 2 : brasserie-le-bovesse, variante portfolio (phase test)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 7 pages construites (`dist/brasserie-le-bovesse/portfolio/`).
Serveur local : `serve.mjs dist --port 4501`, arrêté après les mesures.
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de page. Audit : `audit.mjs`, 6 pages explorées.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-portfolio-revue2/home/planche.png` |
| carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-portfolio-revue2/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-portfolio-revue2/brasserie-le-bovesse-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-portfolio-revue2/404/planche.png` |

Chaque planche : 19 vignettes (d-*.png et m-*.png), 4 colonnes, largeur 480 px.
Les pages histoire, terrasse, emporter et reservation ne sont pas capturées (seulement explorées par l'audit).

## Chiffres par page (report.json, summary.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2) |
| Contraste à vérifier (needs review) | 26 | n.d. | n.d. |
| LCP desktop | 76 ms (p.hero__slogan) | 56 ms (p.lead) | 40 ms (p) |
| CLS desktop | 0,006 | 0,001 | 0 |
| LCP mobile | 1076 ms (p.hero__slogan) | 1068 ms (p.lead) | 228 ms (p) |
| CLS mobile | 0,006 | 0,001 | 0 |
| FPS desktop / mobile (scroll) | 60 / 60 | 60 / 60 | 60 / 60 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Lien d'évitement en premier | non | non | non |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Changement au survol absent | 0 | 0 | 2 |
| Information par couleur seule | 0 | 0 | 0 |
| Mouvement au repos | oui | oui | non |
| Texte caché réduit / mouvement réduit | 0 / non | 0 / non | 0 / non |
| Stabilisation du héros (ms) | n.d. | 2239 | 2144 |

Note : les champs « skipLinkFirst » et « noVisibleFocus » valent faux ou 0 sur les trois pages.

## Audit (audit.mjs, 6 pages)

Résultat : **0 FAIL, 8 WARN**.

- 6 WARN « sentence repeated 2x » : la phrase « Horaires du jour Ouvert tous les jours dès 9 h Avenue Gouverneur Boves » est répétée sur accueil, carte, histoire, terrasse, emporter et reservation.
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le build a pourtant produit `sitemap-index.xml` dans `sites/brasserie-le-bovesse-portfolio/dist`).

Poids de la page la plus lourde : environ 828 KB (html 7, JS 74 gz, CSS 7 gz, polices 69, images 671).

## Fichiers et journaux

- Journal build : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-portfolio-revue2-build.log`
- Journal captures : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-portfolio-revue2-shoot.log`
- Journal audit : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-portfolio-revue2-audit.log`
- Journal serveur : `/home/user/KYW-test-restaurant/.logs/serve-portfolio.log`

## Anomalies de l'exécution (faits)

- La page 404 n'est pas une page du site : c'est l'URL de test du script `shoot.mjs`. Ses mesures ne concernent donc pas une page éditoriale.
- Le premier lancement de `serve.mjs` a échoué (commande refusée par le hook de sobriété avant exécution) ; le serveur a été relancé en arrière-plan et a répondu.
- `planche.py` ne reconnaît pas les options écrites `--colonnes 4` (il les traite comme des fichiers) ; la planche a été refaite avec `--colonnes=4 --largeur=480`.
- Aucun fichier source modifié, aucun commit.
