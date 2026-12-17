# QA revue 1 : le-myconos, awwwards (captures, planches, audit)

Build : `scripts/q.sh … build-site.mjs sites/le-myconos-awwwards` → exit 0, 5 pages construites, `dist/le-myconos/awwwards/`.
Serveur local : `serve.mjs dist --port 4502`, arrêté après usage.

## Pages capturées

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /le-myconos/awwwards/ | `.shots-le-myconos-awwwards-revue1/home/` | `.shots-le-myconos-awwwards-revue1/home/planche.png` |
| Carte | /le-myconos/awwwards/carte/ | `.shots-le-myconos-awwwards-revue1/le-myconos-item/` | `.shots-le-myconos-awwwards-revue1/le-myconos-item/planche.png` |
| 404 | (page 404 crawlée) | `.shots-le-myconos-awwwards-revue1/404/` | `.shots-le-myconos-awwwards-revue1/404/planche.png` |

Non capturée par shoot : `/reservation/` (présente dans le crawl de l'audit).
Résumé de capture : `.shots-le-myconos-awwwards-revue1/summary.json`.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrastes à vérifier (axe) | 42 | 224 | 0 |
| LCP desktop (ms) | 64 | 100 | 40 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 1280 | 1068 | 244 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Texte caché / mouvement réduit | 0 / non | 0 / non | 0 / non |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |

Notes du rapport : FPS desktop mesuré en headless sur GPU logiciel (plancher, non représentatif) ; mobile à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

Résultat : **0 FAIL, 5 WARN**. 4 pages crawlées, poids de la page la plus lourde ~527 Ko.

WARN :
1. `/le-myconos/awwwards/` : phrase répétée 2 fois, « Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027. »
2. `/le-myconos/awwwards/carte/` : phrase répétée 2 fois, « Spécialités du chef : poissons et crustacés »
3. `/le-myconos/awwwards/reservation/` : phrase répétée 2 fois, « Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027. »
4. site : pas de robots.txt
5. site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `sites/le-myconos-awwwards/dist`, à vérifier côté URL servie)

## Piège constaté

`scripts/planche.py` ignore les options `--colonnes` et `--largeur` (son analyse des arguments les prend pour des fichiers : « ignoré 4 », « ignoré 480 » dans le journal). Les planches ont été produites avec les valeurs par défaut (1920 px de large, 19 images, 5280 px de haut).
