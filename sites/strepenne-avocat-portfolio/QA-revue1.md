# QA revue1 : strepenne-avocat, portfolio (avocat-v3)

Build : `scripts/q.sh strepenne-avocat-portfolio-revue1-build` : exit 0, 6 pages (404, cabinet, contact, index, matieres, mentions). Serveur : port 4895 (lancé, arrêté après la capture).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/strepenne-avocat/portfolio/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-portfolio-revue1/home/planche.png` |
| Matières `/matieres/` (item, via navigation) | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-portfolio-revue1/strepenne-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-portfolio-revue1/strepenne-avocat-item/planche.png` |
| 404 du site `/404.html` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-portfolio-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-strepenne-avocat-portfolio-revue1/404-site/planche.png` |

La 404 racine (`.shots-strepenne-avocat-portfolio-revue1/404/`) appartient à `dist/` (restaurants) et est ignorée. Les planches ont été vérifiées à l'œil : aucune page d'erreur du navigateur.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 |
| Contraste à vérifier (axe) | 18 | 23 | 7 |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP mobile / desktop (ms) | 1128 / 92 | 1072 / 56 | 1076 / 44 |
| FPS scroll mobile / desktop | 60 / 60 | 60 / 60 | 60 / 60 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 0 |
| Éléments de texte cachés | 0 | 0 | 0 |
| Focus clavier non visible | 2 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 1 | 0 |
| Changement par couleur seule | 1 | 2 | 0 |
| Lien d'évitement en premier | non | non | non |

Notes : sur l'accueil, les focus non visibles concernent `#voie-impots-directs` et `#voie-impots-indirects`. Sur la page matières, le survol sans changement concerne `Droit des sociétés` (couleur seule, h-04). Le FPS desktop est mesuré en rendu logiciel headless : plancher, pas mesure réelle.

## Audit (audit.mjs)

0 FAIL, 4 WARN :
- `/strepenne-avocat/portfolio/matieres/` : phrase répétée 2x « Droit des contrats et de la distribution »
- `/strepenne-avocat/portfolio/matieres/` : phrase répétée 2x « Droit de la concurrence, des pratiques du commerce et de la consommation »
- site : pas de robots.txt
- site : pas de sitemap

Audit : 5 pages crawlées ; poids le plus lourd `/strepenne-avocat/portfolio/` ~152 Ko.

## Contrôle métier (controle-metier.sh strepenne-avocat portfolio)

Lignes ALERTE :
- ALERTE préférentiel (annuaire de la personne ?) : « Matières préférentielles » (texte de la page, plusieurs occurrences, dont meta description et og:description « Les matières préférentielles de Me Laurent Strepenne »).
- ALERTE préférentiel : « Trois autres matières préférentielles » (section de l'accueil).
- ALERTE préférentiel : « l'une des matières préférentielles de Me Laurent Strepenne » (paragraphes impôts directs et indirects).

Aucune ligne « à juger » ni « montant sur ».

## Pages non capturées par le crawl

Le crawl a capturé l'accueil et `/matieres/` seulement. Restent à capturer : `/cabinet/`, `/contact/`, `/mentions/`.

## Pièges rencontrés

- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers : il imprime « ignoré 4 » et « ignoré 480 ». La planche est produite quand même (1920 px de large, soit 4 colonnes de 480). Bruit sans effet.
- Le crawl dépasse le délai de 120 s du shell : la commande passe en arrière-plan. Attendre par tranches de 100 s au plus.
