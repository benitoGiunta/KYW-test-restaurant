# QA build : derenne-associes / awwwards (avocat-v3, passe build)

Build : `scripts/build-site.mjs sites/derenne-associes-awwwards` : exit 0, 7 pages (dont sitemap), sortie `dist/derenne-associes/awwwards/`.
Serveur : `serve.mjs dist --port 5871`, arrêté après les captures (journal `.logs/derenne-associes-awwwards-serve.log`, « serving »).

## Captures

Le crawl n'a capturé que 3 entrées (accueil, matières, 404 de la racine du site). Les pages suivantes ne sont **pas capturées** et restent à capturer par l'agent suivant : `cabinet/`, `honoraires/`, `mentions/`, `rendez-vous/`.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `.shots-derenne-associes-awwwards-build/home/` | `.shots-derenne-associes-awwwards-build/home/planche.png` |
| Matières `/matieres/` | `.shots-derenne-associes-awwwards-build/derenne-associes-item/` | `.shots-derenne-associes-awwwards-build/derenne-associes-item/planche.png` |
| 404 (URL inexistante sous le site, `__shoot-missing-page-…`) | `.shots-derenne-associes-awwwards-build/404/` | `.shots-derenne-associes-awwwards-build/404/planche.png` |
| 404 du site `404.html` | `.shots-derenne-associes-awwwards-build/404-site/` | `.shots-derenne-associes-awwwards-build/404-site/planche.png` |

Note : `planche.py` lit les options `--colonnes`/`--largeur` de façon erronée (les valeurs sont prises pour des fichiers, défauts appliqués : 1920 px de large, 4 colonnes non appliquées). Les planches existent mais ne suivent pas le format demandé.

Contrôle visuel des planches (accueil, matières) : aucune page d'erreur du navigateur ; le serveur était vivant pendant les captures.

## Chiffres (report.json)

| Indicateur | Accueil | Matières | 404 (URL inexistante) | 404 du site |
|---|---|---|---|---|
| Erreurs console | 0 | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds, pied KYW `#6b787d` sur `#fbfaf8` = 4,36:1, seuil 4,5:1) | 0 |
| Contraste à vérifier (axe) | 3 | — | — | — |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 56 (`span.mot`) | 108 (`p.texte`) | 72 | 112 |
| LCP mobile (ms) | 2 776 (`img`) | 920 | 228 | 904 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non | non / non |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 | 0 / 0 |
| FPS défilement bureau / mobile | 60 / 52 | 60 / 60 | 61 / 61 | 60 / 60 |
| WebGL actif | non | non | non | non |

Clavier : accueil et matières, ordre de tabulation complet (« Aller au contenu » en premier). 404 : le focus quitte la page (`body: focus left the page`), pas de focus visible sur le premier arrêt.

Réserve : les FPS bureau sont mesurés en rendu logiciel headless (plancher, pas mesure matérielle) ; le mobile est à 4x de ralentissement CPU et 4G lente, donc le LCP mobile de l'accueil (2,8 s, élément image) est le chiffre à retenir.

## Audit (`audit.mjs`)

- Poids : page la plus lourde `/derenne-associes/awwwards/cabinet/` ~429 Ko ; HTML 6, JS 61 (gz), CSS 6 (gz), polices 40, images 316.
- Résultat : **0 FAIL, 8 WARN**. Lignes FAIL : aucune.
- Lignes WARN relevées dans le journal : surcharge de taille de police du pied KYW (≥ 17 px : `font-size:.75rem` / `font-size:1.0625rem`) ; « Mentions : protection des données présente » ; `404 du site : dist/derenne-associes/awwwards/404.html`. Les autres lignes du journal de l'audit sont des totaux.

## Contrôle métier (`agents/avocat/v3/controle-metier.sh`)

Journal : `.logs/derenne-associes-awwwards-build-metier.log` (27 lignes, exit 0).

- montant sur honoraires/index.html : tarifs relevés (taux par défaut 140 € HTVA/h ; dossiers classiques 120 à 160 € HTVA/h ; expertise particulière 150 à 250 € HTVA/h ; dactylographie 60 € HTVA/h ; photocopies 10 € par page). À vérifier par le cabinet.
- Aucune ligne ALERTE ni « à juger » dans le journal.
- Autres lignes (pour info) : liens 200 vers avocats.be (aide juridique, déontologie) ; code de déontologie lié sur 1 page ; polices tierces : 0 ; mentions : protection des données présente ; 404 du site : `dist/derenne-associes/awwwards/404.html`.
- Pied KYW : surcharge ≥ 17 px (voir audit).

## Pages à capturer par l'agent suivant

`cabinet/`, `honoraires/`, `mentions/`, `rendez-vous/`.
