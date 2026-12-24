# QA build : terra-law / awwwards (passe build, version avocat-v2)

Build : `scripts/q.sh terra-law-awwwards-build-build` (exit 0, 6 pages, dist/terra-law/awwwards/).
Serveur : port 5821, PID arrêté après capture.

## Pages capturées (dossiers et planches)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terra-law/awwwards/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-build/home/` | `.../home/planche.png` |
| Matières `/terra-law/awwwards/matieres/` | `.../.shots-terra-law-awwwards-build/terra-law-item/` | `.../terra-law-item/planche.png` |
| 404 du site `404.html` | `.../.shots-terra-law-awwwards-build/404-site/` | `.../404-site/planche.png` |

Racine `dist/` 404 (`__shoot-missing-page`) ignorée, comme demandé.

## Chiffres (report.json / summary.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave, 5 contraste à revoir) | 0 (0 grave, 3 contraste à revoir) | 0 (0 grave, 5 contraste à revoir) |
| CLS desktop / mobile | 0 / 0,013 | 0 / 0 | 0 / n.d. |
| LCP desktop / mobile (ms) | 1356 / 3228 | 1352 / 2164 | 756 / 2304 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Éléments hors écran / cachés | 0 offenders | 0 offenders | 0 offenders |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Focus clavier sans indicateur visible / invisible | 0 / 0 | 0 / 0 | n.d. |
| Hover sans changement | 1 | 1 | 1 |
| Changement de couleur seul | 1 | 0 | n.d. |
| Lien d'évitement en premier | non | non | n.d. |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | n.d. |
| Hauteur page desktop / mobile (px) | 4629 / 7724 | n.d. / 8168 | n.d. / 1203 |

Ce qui est sorti des sorties `summary.json`, pas de chiffres inventés. « n.d. » = non mesuré par le rapport. Les FPS desktop sont en rendu logiciel headless : plancher, pas mesure matérielle.

## Audit (`audit.mjs`)

- 5 pages crawlées ; page la plus lourde : `/terra-law/awwwards/cabinet/` (~611 Ko).
- **FAIL : 0**
- **WARN : 10**, tous « phrase répétée » ou absence de fichiers :
  - accueil : « Me Julien Bouillard 0496 17 79 92 », « Me Gautier Beaujean 0474 78 44 07 », « Me Sophie Baudoin 0473 76 42 05 » (2x chacun) ;
  - matières : « Recours contre le permis d’un tiers devant le Conseil d’État », « Recours contre un refus de permis devant le Conseil d’État » (2x chacun) ;
  - cabinet : « Master en droit, Université catholique de Louvain » (2x), « Intervient dans le cadre de l’ aide juridique . » (6x), « Il collabore avec Me Julien Bouillard et Me Gautier Beaujean. » (2x) ;
  - site : pas de robots.txt ; pas de sitemap (le sitemap-index.xml existe pourtant dans dist/ : à vérifier par l'audit).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law awwwards`)

- Aucune ligne ALERTE, « à juger » ou « montant sur ».
- Sortie complète :
  - `== terra-law/awwwards : 5 pages`
  - `lien 200 https://avocats.be/aide-juridique`
  - `lien 200 https://avocats.be/deontologie`
  - `code de déontologie lié sur 6 page(s)`
  - `polices tierces : 0`
  - `404 du site : dist/terra-law/awwwards/404.html`
  - `§9 :  litiges lors de l’exécution` / `Expertise  <section` (ligne telle quelle, sans marqueur d'alerte)

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/terra-law/awwwards/cabinet/`
- `/terra-law/awwwards/mentions/`
- `/terra-law/awwwards/rendez-vous/`

Le crawl a trouvé 5 pages ; seules 2 pages du site (accueil, matières) et la 404 du site ont été capturées.

## Notes de méthode

- Planches : `planche.py` a affiché « ignoré 4 » et « ignoré 480 » : les options `--colonnes` et `--largeur` n'ont pas été reconnues comme options (valeurs lues comme fichiers). Planches produites en 1920 px de large, 4 colonnes non appliquées. À corriger dans l'outil.
- Pas de `git` en écriture. Aucun fichier source modifié.
