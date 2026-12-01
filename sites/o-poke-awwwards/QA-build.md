# QA build : o-poke / awwwards (passe build, phase test)

Serveur local : `dist/` sur 127.0.0.1:4502, chemin `/o-poke/awwwards/`. Build : exit 0, 5 pages construites.
Captures : `.shots-o-poke-awwwards-build/` (gitignoré). Audit : 4 pages explorées.

## Pages et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/o-poke/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-build/home/planche.png` |
| o-poke-item (`/o-poke/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-build/o-poke-item/` | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-build/o-poke-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-o-poke-awwwards-build/404/planche.png` |

Remarque : `scripts/planche.py` n'accepte pas `--colonnes` ni `--largeur` (ces options sont lues comme des fichiers, avertissement « ignoré ») ; les planches ont été produites en 1920 px de large avec 19 images chacune.

## Chiffres (report.json)

| Mesure | home | o-poke-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (serious : color-contrast) | 0 | 1 (serious : color-contrast) |
| LCP desktop (ms) | 104 | 360 | 24 |
| LCP mobile throttlé (ms) | 1836 | 1912 | 212 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px desktop / mobile | 2 / 2 | 5 / 4 | 1 / 1 |
| Texte caché (réduit) | 0 | 0 | 0 |
| Mouvement en réduit (movingReduced) | faux | faux | faux |
| FPS desktop / mobile (headless) | 60 / 60 | 60 / 60 | 60 / 60 |
| Focus clavier : arrêts | 12 | 12 | 3 |
| Focus visible manquant / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 1 | 2 |
| Mouvement idle | oui | oui | non renseigné |

Détail des violations axe :
- home : `color-contrast`, `.bande[data-nappe=""]:nth-child(9) > .bande__gout > small`, `#3d160a` sur `#e4572e`, 4,32:1 (seuil 4,5:1). 6 nœuds « contrast needs review ».
- 404 : `color-contrast` ×2, `.kyw-footer__note` et `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Cibles tactiles petites (home) : « Voir sur le plan » 93×18, « info@opoke.be » 95×18.

Survol (home) : 7 cibles testées, réaction `pixels` ×4, `none` ×1, `moves` ×1 ; le total comprend 1 cible sans changement signalé dans `summary.json`.

Notes du rapport : FPS desktop mesurés en headless sur GPU logiciel (plancher, non représentatif) ; mobile à 4× de ralentissement CPU et 4G lente.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - site : pas de robots.txt
  - site : pas de sitemap (le sitemap est généré dans `sites/o-poke-awwwards/dist/`, mais l'audit regarde la racine servie `dist/`, où le site se trouve sous `/o-poke/awwwards/`)
- Poids de la page la plus lourde (`/o-poke/awwwards/`) : ~327 Ko ; HTML 4, JS 61 (gz), CSS 6 (gz), polices 57, images 199 (unités de l'audit).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Serveur arrêté. Fichiers modifiés présents dans le dépôt avant ce passage (non touchés par cet agent) : `data/suivi.html`, `dist/suivi/index.html`.
