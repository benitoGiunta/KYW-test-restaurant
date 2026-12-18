# QA revue 1 : lunch-garden, variante portfolio (faits, sans analyse de design)

Build : `sites/lunch-garden-portfolio` → `dist/lunch-garden/portfolio/` (7 pages, exit 0).
Serveur local : port 4501, arrêté après la capture.
Captures : `.shots-lunch-garden-portfolio-revue1/<page>/` ; planches : `.shots-lunch-garden-portfolio-revue1/<page>/planche.png`.
Note : `shoot.mjs --crawl --nav` a capturé 3 pages (home, lunch-garden-item = /carte/, 404). Les 6 autres pages n'ont pas été capturées par cette passe (elles sont couvertes par l'audit).

## Pages

| Page | Dossier captures | Planche |
|---|---|---|
| home (/lunch-garden/portfolio/) | `.shots-lunch-garden-portfolio-revue1/home/` | `.shots-lunch-garden-portfolio-revue1/home/planche.png` |
| lunch-garden-item (/carte/) | `.shots-lunch-garden-portfolio-revue1/lunch-garden-item/` | `.shots-lunch-garden-portfolio-revue1/lunch-garden-item/planche.png` |
| 404 (URL inexistante) | `.shots-lunch-garden-portfolio-revue1/404/` | `.shots-lunch-garden-portfolio-revue1/404/planche.png` |

## Chiffres (report.json)

| Mesure | home | lunch-garden-item (/carte/) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (violations) | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe contrastNeedsReview | 25 | 15 | 0 |
| CLS desktop / mobile | 0,007 / 0,005 | 0,002 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 100 / 2648 | 68 / 1080 | 32 / 220 |
| FPS scroll desktop / mobile | 59 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (mobile) | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non ; le focus sort de la page (« body: focus left the page ») |

Clavier, ordre de tabulation (home) : lien « Aller au contenu », « Lunch Garden », « Accueil », « Carte », « La maison », « Enfants », « Groupes », « VENIR », « NOUS… » (liste tronquée à la lecture).
Clavier, 404 : premier arrêt « la page d'accueil », puis « Réalisé par », puis sortie de page. Pas de lien d'évitement en premier (`skipLinkFirst: false`).

## Audit (audit.mjs, 6 pages crawlées)

- FAIL : **0**
- WARN : **8**
  - 6 × « sentence repeated 2x » : « Horaires du jour Ouvert 7 jours sur 7, de 8h30 à 21h30 Avenue Prince d… » (sur /, /carte/, /histoire/, /kids/, /groupes/, /venir/)
  - 1 × site : pas de robots.txt
  - 1 × site : pas de sitemap (le build a pourtant produit `sitemap-index.xml` dans `sites/lunch-garden-portfolio/dist`)
- Page la plus lourde : /lunch-garden/portfolio/, ~722 KB (HTML 7, JS 74 gz, CSS 6 gz, polices 69, images 565).

## Journaux

- Build : `.logs/lunch-garden-portfolio-revue1-build.log`
- Capture : `.logs/lunch-garden-portfolio-revue1-shoot.log` (2 échecs initiaux au premier lancement : serveur non démarré, relancé ensuite)
- Audit : `.logs/lunch-garden-portfolio-revue1-audit.log`
