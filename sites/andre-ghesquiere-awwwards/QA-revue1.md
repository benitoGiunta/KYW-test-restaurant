# QA revue 1 : andre-ghesquiere / awwwards (avocat-v2)

Build : `scripts/q.sh andre-ghesquiere-awwwards-revue1-build` : exit 0, 6 pages construites (`dist/andre-ghesquiere/awwwards/`).
Serveur : port 5436, démarré et arrêté par cette session (PID consigné dans `.logs/andre-ghesquiere-awwwards-serve.pid`, arrêt confirmé).

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/andre-ghesquiere/awwwards/` | `.shots-andre-ghesquiere-awwwards-revue1/home/` | `.shots-andre-ghesquiere-awwwards-revue1/home/planche.png` |
| Matières (fiche) | `/andre-ghesquiere/awwwards/matieres/` | `.shots-andre-ghesquiere-awwwards-revue1/andre-ghesquiere-item/` | `.shots-andre-ghesquiere-awwwards-revue1/andre-ghesquiere-item/planche.png` |
| 404 du site | `/andre-ghesquiere/awwwards/404.html` | `.shots-andre-ghesquiere-awwwards-revue1/404-site/` | `.shots-andre-ghesquiere-awwwards-revue1/404-site/planche.png` |

Remarque : `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré », journaux `.logs/andre-ghesquiere-awwwards-revue1-planche-*.log`) ; les planches ont été produites avec les paramètres par défaut (1920 px de large).

Dossier `.shots-andre-ghesquiere-awwwards-revue1/404/` : sonde d'une URL inexistante (`/__shoot-missing-page-…`), qui tombe sur la 404 de la racine de `dist/` (restaurants). Ignorée comme demandé ; ses chiffres sont donnés pour mémoire ci-dessous.

Pages du site non capturées par le crawl : `/mentions/`, `/cabinet/`, `/rendez-vous/` (le site compte 6 pages HTML : `/`, `/matieres/`, `/mentions/`, `/cabinet/`, `/rendez-vous/`, `/404.html`). À capturer par l'agent suivant.

## Chiffres extraits des report.json

| Mesure | Accueil | Matières | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 0 (0) |
| Contraste à vérifier (axe, needs review) | 17 | 5 | 5 |
| LCP bureau (ms) | 40 | 152 | 248 |
| LCP mobile (ms, throttlé) | 2000 | 900 | 1840 |
| CLS bureau | 0 | 0 | 0,007 |
| CLS mobile | 0,006 | 0 | 0,003 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Texte caché (mode réduit) | 0 | 0 | 0 |
| Mouvement en mode réduit | false | false | false |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Lien d'évitement en premier | non | non | non |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Arrêts de tabulation | 12 | 12 | 12 |
| Survol sans changement | 0 | 0 | 0 |
| Élément « couleur seule » | 1 | 3 | 0 |
| Mouvement au repos | non | non | non |
| Fichiers chargés | 39 | 39 | 22 |

Sonde de la 404 racine (`/__shoot-missing-page-…`, ignorée) : axe 1 violation sérieuse, `color-contrast` x2 ; LCP bureau 68 ms, LCP mobile 212 ms, CLS 0 / 0 ; 3 arrêts clavier ; 2 survols sans changement ; 1 cible tactile petite.

Contraste relevé par axe sur la 404 racine : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) et un `span` de même couleur. Les deux pages du site ont 0 violation axe.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 2 WARN, 5 pages explorées (`.logs/andre-ghesquiere-awwwards-revue1-audit.log`).
- WARN site : « no robots.txt ».
- WARN site : « no sitemap » (le build produit pourtant `sitemap-index.xml`, créé par `@astrojs/sitemap`).

## Contrôle métier

Lancé : `bash agents/avocat/v2/controle-metier.sh andre-ghesquiere awwwards` (journal `.logs/andre-ghesquiere-awwwards-revue1-metier.log`).

Lignes du contrôle, sans ALERTE, sans « à juger » ni « montant sur » :
- == andre-ghesquiere/awwwards : 5 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/andre-ghesquiere/awwwards/404.html

Le contrôle annonce 5 pages, le build en compte 6 (voir plus haut).
