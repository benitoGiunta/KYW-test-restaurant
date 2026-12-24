# QA revue 2 : yves-printz-legacy (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/yves-printz-legacy` exit 0 (9 pages, `dist/yves-printz/legacy/`).
Serveur local : `serve.mjs dist --port 4503`, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` relancé après un premier essai lancé à tort sans serveur (résultats du premier essai écartés).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yves-printz/legacy/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue2/home/planche.png` |
| Nos valeurs `/yves-printz/legacy/nos-valeurs/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue2/yves-printz-item/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue2/yves-printz-item/planche.png` |
| Page 404 (route inexistante `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue2/404/planche.png` |

Le crawl de l'audit a trouvé 7 pages (accueil, nos-valeurs, nos-activites, nos-avocats, nos-honoraires, contact, mentions-legales). Seules 3 pages ont été capturées par `shoot.mjs` (accueil, nos-valeurs, 404) : les 4 autres pages n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Nos valeurs | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 règles `color-contrast` (1 sérieuse) |
| LCP desktop (ms) | 68 | 48 | 32 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile, throttled (ms) | 924 | 856 | 220 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| Éléments GL cachés | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 61 / 60 | 60 / 60 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement (noHoverChange) | 1 | 0 | 2 |
| Survol changeant la couleur seule (colorOnly) | 4 | 4 | 0 |
| Lien d'évitement en premier (drapeau `skipLinkFirst`) | false | false | false |

Clavier, accueil : 12 arrêts de tabulation, premier arrêt « Aller au contenu ». Le drapeau `skipLinkFirst` vaut false alors que ce lien est listé en premier : le drapeau et la liste ne concordent pas, à vérifier.

Survol sans changement, accueil : « Droit civil Rédaction de contrat, Ruptur… » (h-03).

Page 404, survol sans changement : « la page d'accueil » et « Réalisé par ».

## Audit (audit.mjs)

- Résultat : **0 FAIL, 16 WARN**.
- WARN répétés sur les 7 pages crawlées : `no canonical link` et `missing twitter:card` (14 WARN).
- WARN site : `no robots.txt`, `no sitemap` (2 WARN). Note : `@astrojs/sitemap` a créé `sitemap-index.xml` dans `dist/`, le contrôle ne le voit pas à la racine.
- Poids de la page la plus lourde (accueil) : ~264 KB ; 3 HTML, 1 JS (gz), 5 CSS (gz), 45 polices, 210 images.

## Notes

- FPS desktop mesuré en headless sur GPU logiciel : plancher, pas une mesure matérielle.
- Mobile : ralentissement CPU ×4, slow 4G.
- Planches : 4 colonnes, largeur 480 px, 19 images par page.
