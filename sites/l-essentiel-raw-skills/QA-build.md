# QA build — l-essentiel / raw-skills (passe build, phase test)

Build : `scripts/q.sh l-essentiel-raw-skills-build-build` → exit 0, 5 pages construites (dist/l-essentiel/raw-skills/).
Serveur : `serve.mjs dist --port 4504`, arrêté après captures (PID 32132 tué).
Captures : `.shots-l-essentiel-raw-skills-build/` (shoot.mjs --crawl --nav). Journal : `.logs/l-essentiel-raw-skills-build-shoot.log`.
Audit : `.logs/l-essentiel-raw-skills-build-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/l-essentiel/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-build/home/planche.png` |
| Carte `/l-essentiel/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-build/l-essentiel-item/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-build/l-essentiel-item/planche.png` |
| 404 (page manquante) | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-build/404/planche.png` |

Note : le crawl de l'audit a trouvé 4 pages (dont `/maison/` et `/infos/`) ; le shoot n'en a capturé que 3. Pas de capture pour `/maison/` ni `/infos/`.
Planches : 1920 × 5280 px, 4 colonnes, 19 images chacune (l'option `--largeur 480` n'a pas été prise en compte par `planche.py`, la planche est sortie à 480 px par colonne).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations (sérieuses) | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Axe : contrast needs review | 5 | 12 | 0 |
| LCP desktop / CLS desktop | 84 ms / 0 | 60 ms / 0 | 48 ms / 0 |
| LCP mobile / CLS mobile | 976 ms / 0 | 932 ms / 0 | 244 ms / 0 |
| Scroll FPS mobile (pire frame) | 60 (17 ms) | 61 (17 ms) | 61 (17 ms) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (gl) | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |

Détails :
- 404, violation color-contrast : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, ratio 4.36:1 (seuil 4.5:1).
- 404, cible petite : lien « la page d'accueil » 128 × 20 px (desktop et mobile).
- 404, parcours clavier : 3 arrêts, puis « body: focus left the page ».

## Audit (audit.mjs)

Résumé : **0 FAIL, 8 WARN**. Pages crawlées : 4. Page la plus lourde : `/l-essentiel/raw-skills/maison/` (~432 KB ; HTML 5, JS 1 gz, CSS 5 gz, polices 49, images 372).

Lignes FAIL : aucune.

Lignes WARN :
1. `/l-essentiel/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/l-essentiel/raw-skills/` : phrase répétée 2 fois « Rue Roger Clément 32, 5020 Temploux (Namur) ».
3. `/l-essentiel/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
4. `/l-essentiel/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
5. `/l-essentiel/raw-skills/infos/` : 10 tirets em/en dans le texte visible.
6. `/l-essentiel/raw-skills/infos/` : phrase répétée 3 fois « Rue Roger Clément 32, 5020 Temploux (Namur) ».
7. site : pas de robots.txt.
8. site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans dist/, à vérifier côté chemin servi).

## Réserves

- Les FPS desktop sont mesurés en headless sur GPU logiciel : plancher, pas mesure réelle. Les chiffres mobile (LCP, scroll) sont ceux à retenir, mesurés à 4x CPU et 4G lente.
- Aucun fichier source modifié, aucun commit.
