# QA build — helius-avocats / portfolio (avocat-v3, passe build)

Serveur statique : `dist/` sur http://127.0.0.1:5100 (arrêté après les captures). Build : OK (14 pages).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/helius-avocats/portfolio/` | `.shots-helius-avocats-portfolio-build/home/` | `.shots-helius-avocats-portfolio-build/home/planche.png` |
| `/matieres/` (dossier `helius-avocats-item`) | `.shots-helius-avocats-portfolio-build/helius-avocats-item/` | `.shots-helius-avocats-portfolio-build/helius-avocats-item/planche.png` |
| 404 du site `404.html` | `.shots-helius-avocats-portfolio-build/404-site/` | `.shots-helius-avocats-portfolio-build/404-site/planche.png` |

Le dossier `404/` (racine de dist/, restaurants) est ignoré. Les planches ont été lues : aucune page d'erreur navigateur.

## Chiffres (summary.json, pages accueil et matières)

| Mesure | Accueil | Matières |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 |
| CLS mobile | 0 | 0 |
| LCP mobile | 808 ms | 804 ms |
| FPS bureau / mobile | 60 / 60 | 60 / 60 |
| Débordement horizontal | non | non |
| Cibles tactiles petites | 1 | 1 |
| Texte caché (réduit) | 0 | 0 |
| Focus clavier sans trait visible / invisible | 0 / 0 | 0 / 0 |
| Survol sans changement | 1 | 0 |
| Information par couleur seule | 2 | 6 |
| Mouvement au repos | non | non |

Page 404 du site (`404-site/report.json`) : capturée, voir planche. Les chiffres de sa ligne n'ont pas été extraits au-delà du rapport brut.

## Audit (`audit.mjs`)

0 FAIL, 3 WARN :
- `/helius-avocats/portfolio/` : phrase répétée 2 fois : « Me Gilles Vandermeeren , droit de l'urbanisme et de l'environnement »
- site : pas de robots.txt
- site : pas de sitemap

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/avocats/`
- `/honoraires/`
- `/contact/`
- `/rendez-vous/`
- `/mentions/`
- `/matieres/droit-administratif/`, `/matieres/droit-immobilier/`, `/matieres/marches-publics/`, `/matieres/urbanisme/`, `/matieres/environnement/`, `/matieres/droit-communal/`

## Contrôle métier (`agents/avocat/v3/controle-metier.sh`)

- ALERTE préférentiel (annuaire de la personne ?) : « …vient lors de colloques et publie. Matières préférentielles Droit des biens… »
- Ligne à surveiller (non marquée ALERTE) : pied KYW, surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)
- Aucune ligne « à juger » ni « montant sur ».
- Autres sorties : 13 pages, liens avocats.be 200, code de déontologie lié sur 14 pages, 0 police tierce, mentions avec protection des données présente.
