# QA build — stubla / portfolio (avocat-v3, passe build)

Serveur de test : `dist/` sur http://127.0.0.1:4865/ (arrêté après la capture). Aucune page d'erreur de navigateur dans les captures lues.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/stubla/portfolio/` | `.shots-stubla-portfolio-build/home/` | `.shots-stubla-portfolio-build/home/planche.png` |
| Item `/stubla/portfolio/patrimoine/` | `.shots-stubla-portfolio-build/stubla-item/` | `.shots-stubla-portfolio-build/stubla-item/planche.png` |
| 404 du site `/stubla/portfolio/404.html` | `.shots-stubla-portfolio-build/404-site/` | `.shots-stubla-portfolio-build/404-site/planche.png` |
| 404 racine `dist/` (restaurants, ignorée) | `.shots-stubla-portfolio-build/404/` | `.shots-stubla-portfolio-build/404/planche.png` |

## Chiffres (report.json)

| Indicateur | Accueil | Patrimoine | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 0 (0 grave) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 80 | 88 | 72 |
| LCP mobile (ms) | 1016 | 2228 | 972 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Clavier : arrêts de tabulation | 12 | 12 | 12 |
| Clavier : focus bloqué / invisible | non / 0 | non / 0 | non / 0 |
| Lien d'évitement en premier | non | non | non |

## Audit (`audit.mjs`)

- 18 pages crawlées, 0 FAIL, 8 WARN.
- WARN : méta description trop longue sur 5 pages (`planification-patrimoniale` 202 car., `controles-contentieux` 211, `fiscalite-internationale` 202, `regularisation-fiscale` 234, `restructuration` 274) ; titre de `regularisation-fiscale` à 88 car. (max 70).
- WARN site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde : ~302 KB (HTML 5, JS 34 gz, CSS 7 gz, polices 75, images 182).

## Contrôle métier (`agents/avocat/v3/controle-metier.sh stubla portfolio`)

- ALERTE préférentiel : libellé « annuaire de la personne ? » sur la ligne « Matières préférentielles … Droit fi[scal] » (à vérifier).
- Lignes « §9 » sans libellé (à juger) : « privé, à destination des comptables, experts-comptables et conseillers fiscaux » ; « s honoraires visés ci-avant, en cas de succès complet ou partiel dans un litige » ; « Agrément Reconnu comme expert agréé en matière de création et tra[nsmission] » ; « ces d'état civil, traducteur juré, expert-conseil, avocat extérieur hors arrondi ».
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem` / `font-size:1.0625rem`).
- Liens externes : `avocats.be/aide-juridique` 200 ; `avocats.be/deontologie` 200 ; code de déontologie lié sur 19 pages.
- Polices tierces : 0. Protection des données (mentions) : présente. 404 du site : `dist/stubla/portfolio/404.html`.

## Pages non capturées (à capturer par l'agent suivant)

Le crawl a visité 18 pages, mais seules l'accueil et `patrimoine/` ont été capturées. Restent à capturer :
- `/stubla/portfolio/avocats/`
- `/stubla/portfolio/conferences/`
- `/stubla/portfolio/contact/`
- `/stubla/portfolio/entreprise/`
- `/stubla/portfolio/exposer-votre-situation/`
- `/stubla/portfolio/honoraires/`
- `/stubla/portfolio/mentions/`
- `/stubla/portfolio/matieres/` : civil-commercial, controles-contentieux, fiscalite-immobiliere, fiscalite-internationale, planification-patrimoniale, regularisation-fiscale, restructuration, transmission, tva (9 pages)
