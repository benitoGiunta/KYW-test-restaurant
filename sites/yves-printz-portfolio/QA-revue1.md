# QA revue 1 — yves-printz / portfolio (avocat-v1)

Faits uniquement, extraits des `report.json` et de l'audit. Build : `dist/yves-printz/portfolio/` (38 pages, exit 0). Serveur local : `dist` sur port 4501, arrêté après captures.

## Pages capturées (shoot `--crawl --nav`)

Dossier racine : `/home/user/KYW-test-restaurant/.shots-yves-printz-portfolio-revue1/`

| Page | Dossier de captures | Planche | Remarque |
|---|---|---|---|
| `/yves-printz/portfolio/` (accueil) | `.shots-yves-printz-portfolio-revue1/home/` | `.shots-yves-printz-portfolio-revue1/home/planche.png` | 13 desktop (`d-*`), 6 mobile (`m-*`) |
| `/yves-printz/portfolio/matieres/` | `.shots-yves-printz-portfolio-revue1/yves-printz-item/` | `.shots-yves-printz-portfolio-revue1/yves-printz-item/planche.png` | idem |
| page 404 (sonde `__shoot-missing-page-*`) | `.shots-yves-printz-portfolio-revue1/404/` | `.shots-yves-printz-portfolio-revue1/404/planche.png` | sonde volontaire du crawl |

Écart constaté : le shoot n'a capturé que 3 pages, alors que l'audit en a crawlé 37 (`/yves-printz/portfolio/avocats/` est la plus lourde, ~323 KB). Le build contient 38 pages.

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste « à vérifier » (axe) | 12 | 0 | 0 |
| LCP desktop (ms) | 108 (`p.panneau__resume`) | 52 (`h1`) | 40 (`p`) |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms) | 976 (`p.scene__qui`) | 900 (`h1`) | 212 (`p`) |
| CLS mobile | 0,021 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders desktop) | 0 | 0 | 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) / lien d'évitement en premier | non / non | non / non | non / non |
| Survol sans changement | 1 (`h-03`, lien « Je veux divorcer… ») | 0 | 2 (`h-01` « la page d'accueil », `h-02` « Réalisé par ») |
| Mouvement en réduit : texte caché / éléments animés | 0 / non | 0 / non | 0 / non |

Le H1 de chaque page : accueil « Qu’est-ce qui vous arrive ? » ; matières « Les matières derrière les situations » ; 404 « Page introuvable ».

## Audit (`audit.mjs`)

- **FAIL : 0**
- **WARN : 18**
  - 14 × « sentence repeated » sur `/yves-printz/portfolio/` (phrase la plus répétée : « Me Yves Printz, avocat au barreau de Namur », 24 occurrences ; 13 autres phrases à 4 occurrences chacune)
  - 2 × site : pas de `robots.txt`, pas de `sitemap`
- Crawl : 37 pages ; page la plus lourde `/yves-printz/portfolio/avocats/` ~323 KB.

Note : le WARN « no robots.txt / no sitemap » contredit le build, qui écrit `sitemap-index.xml` ; à vérifier côté serveur de test (le serveur statique local ne sert peut-être pas ces fichiers).
