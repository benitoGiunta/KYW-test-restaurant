# QA revue3 : terra-law portfolio (avocat-v2)

Build : `dist/terra-law/portfolio/` (27 pages HTML, sitemap et robots.txt présents). Serveur local 127.0.0.1:5820, arrêté après capture.
Journaux : `.logs/terra-law-portfolio-revue3-*.log`. Captures : `.shots-terra-law-portfolio-revue3/`.

## Pages capturées

Le crawl a trouvé 27 pages, mais la capture ne garde qu'un dossier par type de page (3 dossiers).

| Page | Dossier de captures | Planche | URL |
|---|---|---|---|
| Accueil | `.shots-terra-law-portfolio-revue3/home/` | `.shots-terra-law-portfolio-revue3/home/planche.png` | `/terra-law/portfolio/` |
| Matière (gabarit) | `.shots-terra-law-portfolio-revue3/terra-law-item/` | `.shots-terra-law-portfolio-revue3/terra-law-item/planche.png` | `/terra-law/portfolio/matieres/` |
| 404 du site | `.shots-terra-law-portfolio-revue3/404-site/` | `.shots-terra-law-portfolio-revue3/404-site/planche.png` | `/terra-law/portfolio/404.html` |

La 404 de la racine `.shots-terra-law-portfolio-revue3/404/` (page `__shoot-missing-page`) n'appartient pas au site et n'est pas reprise ici.
Note : les planches ont été faites avec `--colonnes 4 --largeur 480` passés en espaces ; `planche.py` a lu `4` et `480` comme fichiers (« ignoré ») et a utilisé sa mise en page par défaut (largeur 1920 px).

## Chiffres des report.json

| Mesure | Accueil | Matière | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; contraste à revoir 40) | 0 (serious 0 ; contraste à revoir 7) | 0 (serious 0 ; contraste à revoir 4) |
| LCP desktop (ms) | 104 | 68 | 68 |
| LCP mobile (ms) | 1064 | 996 | 1004 |
| CLS desktop | 0,001 | 0 | 0 |
| CLS mobile | 0,003 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Fluidité scroll desktop / mobile (fps) | 60 / 60 | 60 / 60 | 60 / 60 |
| Hauteur desktop / mobile (px) | 4595 / 5856 | 3926 / 5562 | 984 / 1314 |
| Stabilisation du premier écran desktop / mobile (ms) | 2368 / 5364 | 2223 / 3786 | 2239 / 3840 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol sans changement | 2 | 0 | 0 |
| Survol changement de couleur seul | 1 | 1 | 1 |
| Mouvement en mode réduit | non | non | non |

Détail des survols :
- Accueil, sans changement : `h-01 button « Territoire et environnement Territoire »`, `h-04 a « Permis d'urbanisme et d'urbanisation »`.
- Accueil, couleur seule : `h-02 button « Précédent »`.
- Matière, couleur seule : `h-01 a « Territoire et environnement »`.
- 404 site, couleur seule : `h-01 a « Revenir à l'accueil »`.

Note : les fps desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les chiffres mobiles sont ceux qui comptent (ralentissement CPU x4, 4G lente).

## Audit (`audit.mjs`)

- FAIL : 0.
- WARN : 36.
  - 27 pages crawlées (`/terra-law/portfolio/`), page la plus lourde `/terra-law/portfolio/avocats/` (~410 Ko).
  - « Phrase répétée » : répétitions des noms et téléphones de l'équipe sur l'accueil (ex. « Julien Bouillard 0496 17 79 92 », 33 fois) et sur la page contact (2 fois chacun) ; libellés de matières répétés sur l'accueil (2 à 7 fois).
  - Site : `no robots.txt` et `no sitemap` : faux positifs probables, car l'audit cherche à la racine du serveur ; les fichiers existent à `dist/terra-law/portfolio/robots.txt` (`Disallow: /`) et `sitemap-index.xml`.

Note : l'audit du site (`audit.mjs`) a été lancé sur `/terra-law/portfolio/` : à vérifier si le contrôle robots/sitemap doit viser le préfixe du site.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law portfolio`)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Lignes du contrôle :
- `== terra-law/portfolio : 27 pages`
- lien 200 `https://avocats.be/aide-juridique`
- lien 200 `https://avocats.be/deontologie`
- code de déontologie lié sur 28 page(s)
- polices tierces : 0
- 404 du site : `dist/terra-law/portfolio/404.html`
- 7 lignes `§9 :` sans libellé d'alerte, toutes autour de la matière « Construction : expertise » (`droit-de-la-construction-expertise`, panneau et ancre de la page matières). Ces lignes ne portent ni ALERTE ni « à juger » ; elles sont reportées telles quelles.

## Pages du site non capturées (à capturer par l'agent suivant)

Pages construites non capturées (25 sur 27 ; capturées : `/` et `/matieres/`) :
- `/actualites/`
- `/avocats/`
- `/avocats/chloe-playoust/`, `/avocats/gautier-beaujean/`, `/avocats/julien-bouillard/`, `/avocats/loic-anciaux-de-faveaux/`, `/avocats/louise-kramski/`, `/avocats/lucas-conroux/`, `/avocats/nelson-gattucci/`, `/avocats/sophie-baudoin/`
- `/contact/`
- `/honoraires/`
- `/matieres/droit-administratif-et-communal/`, `/matieres/droit-de-la-construction/`, `/matieres/droit-des-assurances/`, `/matieres/droit-des-biens/`, `/matieres/droit-immobilier/`, `/matieres/droit-locatif/`, `/matieres/environnement/`, `/matieres/fiscalite-communale/`, `/matieres/marches-publics/`, `/matieres/subsides/`, `/matieres/urbanisme/`, `/matieres/voiries/`
- `/mentions/`

Le gabarit matière est capturé par `/matieres/` seulement. Les autres matières et les fiches avocat ne sont pas capturées.
