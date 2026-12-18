# QA build : diabolo-events / legacy (passe build, phase test)

Build : `scripts/build-site.mjs sites/diabolo-events-legacy` : exit 0, sortie `dist/diabolo-events/legacy/` (3 pages Astro : `/`, `/entreprises/`, `/404.html`).
Serveur de test : `serve.mjs dist --port 4503`, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav`, 3 pages captées (accueil, entreprises, 404 de sonde). Audit : `audit.mjs` sur `/diabolo-events/legacy/`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| `/diabolo-events/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-build/home/planche.png` |
| `/diabolo-events/legacy/entreprises/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-build/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-build/diabolo-events-item/planche.png` |
| 404 de sonde (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-build/404/planche.png` |

La page 404 captée est celle de KYW (« Page introuvable · KYW »), servie pour une URL inconnue.

## Chiffres (report.json)

| Mesure | Accueil | Entreprises | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, sérieux, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS bureau / mobile | 0,161 / 0,331 | 0,001 / 0,331 | 0 / 0 |
| LCP bureau / mobile (ms) | 392 / 972 | 492 / 1704 | 36 / 248 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte masqué, bureau) | 0 | 0 | 0 |
| Cibles tactiles petites bureau / mobile | 1 / 0 | 3 / 0 | 1 / 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| FPS défilement mobile | 60 | 60 | 61 |
| Mouvement en réduction (texte masqué, bouge) | 0 / non | — | 0 / non |

Détail des cibles petites (bureau) : accueil « 0499 47 94 95 » 83×14 ; entreprises « 0499 47 94 95 » 94×19 et « info@lapiste-bistro.be » 155×19 (mobile : aucune). Ces cibles ne sont pas ce que mesure l'audit ; ce sont les valeurs brutes du report.

Hover : 7 cibles par page, changement de couleur ou de bordure sur la plupart ; plusieurs sans changement (accueil : `h-04` téléphone, `h-05` lien accueil ; entreprises : `h-03`, `h-04`, `h-05`).

Titres h1 : accueil « À table. Prêts. Raclez. » ; entreprises « Grand Prix privé. ».
Titres de page : accueil « La Piste Mettet, raclette à volonté au circuit de Mettet » ; entreprises « Repas d’entreprise et fin d’année à Mettet · La Piste ».

## Audit (audit.mjs)

- FAIL : 0
- WARN : 20 (21 lignes contenant WARN dans le journal, la ligne de synthèse comprise)

Liste des WARN :
- accueil et entreprises : pas de lien canonique ; og:title, og:description, og:image, twitter:card absents (×5 par page, soit 10) ;
- accueil : 3 tirets em/en dans le texte visible ;
- entreprises : saut de titre h1 vers h3 ;
- site : pas de robots.txt ; pas de sitemap (le sitemap existe pourtant dans `dist/`, `sitemap-index.xml`, créé au build : le contrôle ne le voit pas à la racine du site servi) ;
- polices : fichiers `.ttf` livrés sur accueil (×3) et entreprises (×3), l'audit demande woff2.

Journal complet : `/home/user/KYW-test-restaurant/.logs/diabolo-events-legacy-build-audit.log`, `/home/user/KYW-test-restaurant/.logs/diabolo-events-legacy-build-shoot.log`.
