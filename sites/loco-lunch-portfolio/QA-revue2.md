# QA revue 2 — loco-lunch / portfolio (faits)

Build : `scripts/q.sh loco-lunch-portfolio-revue2-build` (exit 0, `dist/loco-lunch/portfolio/`).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4501`, arrêté après contrôle.
Journaux : `.logs/loco-lunch-portfolio-revue2-{build,shoot,audit}.log`.
Premier passage de capture annulé (serveur non démarré) ; les dossiers ci-dessous viennent du passage relancé.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| `/loco-lunch/portfolio/` (accueil) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-portfolio-revue2/home/planche.png` |
| `/loco-lunch/portfolio/carte/` (page item) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-portfolio-revue2/loco-lunch-item/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-portfolio-revue2/loco-lunch-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-loco-lunch-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-portfolio-revue2/404/planche.png` |

Le crawl a relevé 5 pages ; la capture (shoot) n'en a produit que 3 dossiers (accueil, 404, page carte).

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 61 | 9 | 0 |
| LCP desktop (ms) | 240 | 148 | 44 |
| LCP mobile (ms) | 1076 | 1044 | 240 |
| CLS desktop / mobile | 0 / 0,006 | 0 / 0 | 0 / 0 |
| loadMs desktop / mobile (ms) | 210 / 2751 | 120 / 2088 | 28 / 417 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piégé | non | non | non |
| Survol : éléments couverts | 1 (« Commander son lunch ») | 0 | 0 |
| Survol : sans changement | 0 | 0 | 2 (liens du 404) |
| Mouvement réduit : texte caché / en mouvement | 0 / non | 0 / non | 0 / non |

Détails :
- Accueil : `scrollFps` 60 (desktop, worst frame 17 ms) et 60 (mobile). `settledMs` mobile : null (encore en changement au plafond).
- 404 : violation `color-contrast` sur `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (exige 4,5:1). Cible petite : « la page d'accueil » 128×20 px (desktop et mobile). `scrollFps` desktop 57, worst frame 133 ms.
- Ordre clavier, accueil : Aller au contenu, LOCO, LA CARTE, LOCO, BUSINESS LUNCH, COMMANDER, LA CARTE, COMMANDER SON LUNCH, TOUTE LA CARTE, COMMANDER SON LUNCH, « Commander son lunch », téléphone. `skipLinkFirst` : false.
- Ordre clavier, 404 : « la page d'accueil », « Réalisé par », puis focus sorti de la page (body).

## Audit (`audit.mjs`, 5 pages crawlées)

- Poids de la page la plus lourde `/loco-lunch/portfolio/` : ~703 Ko (images 540, polices 88, JS 61 gz, CSS 7 gz, HTML 7).
- **FAIL (2)** :
  1. `/loco-lunch/portfolio/` : texte `<h3>` dupliqué (« T’chin T’chin ») ; déplacer les copies décoratives hors du titre.
  2. `/loco-lunch/portfolio/carte/` : même défaut, « T’chin T’chin ».
- **WARN : 2** : pas de `robots.txt` ; pas de `sitemap`.
