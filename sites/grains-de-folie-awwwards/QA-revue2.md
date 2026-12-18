# QA revue 2 : grains-de-folie-awwwards (faits seuls)

Build : `dist/grains-de-folie/awwwards/` (exit 0, 5 pages buildées, sitemap créé).
Serveur : `serve.mjs dist --port 4502`, arrêté après usage.
Captures : `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue2/`
Journaux : `/home/user/KYW-test-restaurant/.logs/grains-de-folie-awwwards-revue2-*.log`

## Pages capturées (shoot.mjs : 3 pages)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/grains-de-folie/awwwards/` | `.shots-grains-de-folie-awwwards-revue2/home/` | `.shots-grains-de-folie-awwwards-revue2/home/planche.png` |
| Carte `/grains-de-folie/awwwards/carte/` | `.shots-grains-de-folie-awwwards-revue2/grains-de-folie-item/` | `.shots-grains-de-folie-awwwards-revue2/grains-de-folie-item/planche.png` |
| 404 | `.shots-grains-de-folie-awwwards-revue2/404/` | `.shots-grains-de-folie-awwwards-revue2/404/planche.png` |

Planches : 1920 px de large (4 colonnes × 480 px), 19 images chacune.
La page `/reservation/` apparaît dans l'audit (crawl) mais n'a pas de dossier de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à vérifier (contrastNeedsReview) | 44 | 22 | 0 |
| CLS bureau / mobile | 0 / 0 | 0.001 / 0 | 0 / 0 |
| LCP bureau (ms) | 160 | 48 | 32 |
| LCP mobile (ms, throttled) | 2408 | 916 | 208 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors champ (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (reduced.hiddenText) | 0 | 0 | 0 |
| FPS défilement bureau (pire trame) | 60 (17 ms) | 60 (17 ms) | n.d. |
| Cibles tactiles petites bureau / mobile | 6 / 8 | 6 / 5 | 1 / 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Canvas WebGL actif | non | non | non |

Détail des violations axe :
- 404, `color-contrast` (serious) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Détail des petites cibles (accueil, bureau) : « Voir sur le plan » 91×17, « Accueil » 46×17, « Formules » 59×17, « Histoire » 49×17, « Devis » 34×17, « Site actuel de Grains de… » 182×17 (px).

## Audit (audit.mjs, 4 pages crawlées)

- FAIL : 0
- WARN : 3
  1. `/grains-de-folie/awwwards/reservation/` : phrase répétée 2 fois, « Pas de comptoir ouvert au public. »
  2. site : pas de `robots.txt`
  3. site : pas de `sitemap`

Note : les fichiers existent dans `dist/grains-de-folie/awwwards/` (`robots.txt`, `sitemap-index.xml`, `sitemap-0.xml`). Les deux WARN « no robots.txt » et « no sitemap » semblent donc venir d'un test à la racine du serveur (le serveur de test sert le site sous `/grains-de-folie/awwwards/`), pas d'un fichier absent.

## Non fait

- Aucun fichier source modifié, aucun commit.
- Captures lues par planche uniquement ; pas d'analyse de design.
