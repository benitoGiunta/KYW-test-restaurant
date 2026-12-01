# QA build : pizzeria-roma / awwwards

Source : `dist/pizzeria-roma/awwwards/`, servi sur http://127.0.0.1:4502/pizzeria-roma/awwwards/ (serveur arrêté ensuite).
Build : `scripts/build-site.mjs` exit 0, 5 pages construites (journal `.logs/pizzeria-roma-awwwards-build-build.log`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-build/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-build/home/planche.png` |
| Page carte (pizzeria-roma-item) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-build/pizzeria-roma-item/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-build/pizzeria-roma-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-build/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-build/404/planche.png` |

Résumé de crawl : `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-build/summary.json`.
Première tentative de capture annulée (serveur pas encore démarré) ; les dossiers ci-dessus viennent de la seconde passe.

## Chiffres par page (report.json)

| Indicateur | Accueil | 404 | Carte (item) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 1 serious (`color-contrast`) | 0 |
| Axe : contrast à revoir | 11 | 0 | 14 |
| LCP desktop (ms) | 56 (`img.cadran__img`) | 32 (`p`) | 384 (`p.page-tete__lede`) |
| LCP mobile (ms) | 960 (`img.cadran__img`) | 224 (`p`) | 1876 (`p.page-tete__lede`) |
| CLS desktop | 0 | 0 | 0,002 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 3 / 8 | 1 / 1 | 3 / 8 |
| FPS scroll desktop (headless, plancher) | 60 (pire frame 17 ms) | 60 (17 ms) | 60 (17 ms) |
| Clavier : focus invisible / focus sans indicateur visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non (focus sorti du body) | non |

Remarques du rapport : le FPS desktop tourne en headless sur GPU logiciel (plancher seulement) ; les chiffres mobiles sont à 4x de ralentissement CPU et 4G lente.

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

Log : `/home/user/KYW-test-restaurant/.logs/pizzeria-roma-awwwards-build-audit.log`
- 4 pages explorées, poids de la plus lourde : `/pizzeria-roma/awwwards/carte/` (~322 KB).
- **0 FAIL, 3 WARN** :
  1. `/pizzeria-roma/awwwards/reservation/` : phrase répétée 2 fois, « 11 h 30 à 14 h et 18 h à 22 h ».
  2. site : pas de `robots.txt`.
  3. site : pas de `sitemap`.

Fait connu : le build écrit `sitemap-index.xml` dans `sites/pizzeria-roma-awwwards/dist/` (journal de build) ; le serveur de test sert `dist/` avec le préfixe `/pizzeria-roma/awwwards/`.
