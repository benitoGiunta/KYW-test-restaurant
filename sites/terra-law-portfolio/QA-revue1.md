# QA revue 1 — terra-law / portfolio (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/terra-law-portfolio` rc 0, 28 pages, `dist/terra-law/portfolio/`.
Serveur : `serve.mjs dist --port 5820`, journal « serving », PID vérifié, arrêté en fin de run.
Journaux : `.logs/terra-law-portfolio-revue1-*.log`.

## Captures et planches

| Dossier de captures | Planche | Contenu |
|---|---|---|
| `.shots-terra-law-portfolio-revue1/home/` | `.shots-terra-law-portfolio-revue1/home/planche.png` | `/terra-law/portfolio/` (accueil) : d-*, m-*, h-*, k-*, r-*, report.json |
| `.shots-terra-law-portfolio-revue1/terra-law-item/` | `.shots-terra-law-portfolio-revue1/terra-law-item/planche.png` | `/terra-law/portfolio/matieres/` (page de l'index des matières) |
| `.shots-terra-law-portfolio-revue1/404/` | `.shots-terra-law-portfolio-revue1/404/planche.png` | 404 racine de `dist/` (restaurants), exclue du verdict |
| `.shots-terra-law-portfolio-revue1/404-site/` | `.shots-terra-law-portfolio-revue1/404-site/planche.png` | `/terra-law/portfolio/404.html` (404 du site) |

`summary.json` du dossier `.shots-terra-law-portfolio-revue1/` : 3 entrées (home, matieres, 404 racine).

Note outil : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites quand même, à 1920 px de large (4 colonnes annoncées non vérifiées).

## Chiffres par page (report.json)

| Mesure | home | matieres | 404-site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 0 (0) |
| LCP desktop / mobile (ms) | 68 / 1064 | 72 / 1052 | 88 / 1104 |
| CLS desktop / mobile | 0.001 / 0.003 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier sans trait visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 2 (h-01 bouton « Territoire et environnement Territoire », h-04 « Permis d’urbanisme et d’urbanisation ») | 0 | 0 |
| Survol changement de couleur seul | 1 (h-02 bouton « Précédent ») | 1 (h-01 « Territoire et environnement ») | 1 (h-01 « Revenir à l’accueil ») |
| Notes du rapport | 4 | 4 | 4 |

Le 404 racine (`/__shoot-missing-page-…`, exclu) : 0 erreur console, 0 requête en échec, 1 violation axe sérieuse (color-contrast ×2), 1 petite cible, 2 survols sans changement.

Pour les LCP mobiles, la note du rapport précise que le mobile est mesuré à 4x de ralentissement CPU, en 4G lente.

## Audit (`scripts/…/audit.mjs`, journal `.logs/terra-law-portfolio-revue1-audit.log`)

- 27 pages crawlées.
- Verdict : **0 FAIL, 36 WARN**.
- 34 WARN « sentence repeated » : 31 sur la page `/terra-law/portfolio/` (ex. « Recours contre le permis d’un tiers devant le Conseil d’État » répétée 2×, « Julien Bouillard 0496 17 79 92» répétée 33×), 3 sur `/terra-law/portfolio/contact/`.
- 2 WARN site : « no robots.txt », « no sitemap ». (`dist/sitemap-index.xml` et `dist/sitemap-0.xml` existent, 27 entrées.)
- Page la plus lourde : `/terra-law/portfolio/avocats/`, ~410 KB.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law portfolio`)

Sortie complète : `.logs/terra-law-portfolio-revue1-metier.log`.

- Liens vérifiés : `https://avocats.be/aide-juridique` 200, `https://avocats.be/deontologie` 200.
- Code de déontologie lié sur 28 page(s).
- Polices tierces : 0.
- 404 du site : `dist/terra-law/portfolio/404.html`.
- §9 : 7 extraits de texte contenant « Construction : expertise » (cartes et panneaux de la matière `droit-de-la-construction-expertise`), sans ligne ALERTE ni « à juger » ni « montant sur ».

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## Pages du site non capturées par le crawl

Capturées : `/` (home) et `/matieres/` (matieres). Non capturées (25 routes) :

- `/actualites/`
- `/avocats/`
- `/avocats/chloe-playoust/`
- `/avocats/gautier-beaujean/`
- `/avocats/julien-bouillard/`
- `/avocats/loic-anciaux-de-faveaux/`
- `/avocats/louise-kramski/`
- `/avocats/lucas-conroux/`
- `/avocats/nelson-gattucci/`
- `/avocats/sophie-baudoin/`
- `/contact/`
- `/honoraires/`
- `/matieres/droit-administratif-et-communal/`
- `/matieres/droit-de-la-construction/`
- `/matieres/droit-des-assurances/`
- `/matieres/droit-des-biens/`
- `/matieres/droit-immobilier/`
- `/matieres/droit-locatif/`
- `/matieres/environnement/`
- `/matieres/fiscalite-communale/`
- `/matieres/marches-publics/`
- `/matieres/subsides/`
- `/matieres/urbanisme/`
- `/matieres/voiries/`
- `/mentions/`

Le 404 du site (`404.html`) est capturé dans `404-site/`.
