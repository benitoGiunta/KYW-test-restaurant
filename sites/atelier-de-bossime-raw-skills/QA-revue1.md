# QA revue1 : atelier-de-bossime / raw-skills (faits, sans analyse de design)

Build : `scripts/q.sh atelier-de-bossime-raw-skills-revue1-build` : exit 0, 5 pages construites, sortie `dist/atelier-de-bossime/raw-skills/`.
Serveur local de test : port 4504, arrêté après les captures.
Journaux : `.logs/atelier-de-bossime-raw-skills-revue1-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/atelier-de-bossime/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue1/home/planche.png` |
| carte (`.../carte/`, nommée `atelier-de-bossime-item`) | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue1/atelier-de-bossime-item/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue1/atelier-de-bossime-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue1/404/planche.png` |

Remarque : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») et a utilisé ses valeurs par défaut : planches de 1920 × 5280 px, 19 images chacune. Les planches sont produites mais pas au format demandé.

## Chiffres par page (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle « color-contrast » (serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| Axe « needs review » (contraste) | 13 | 21 | 0 |
| LCP desktop (ms) | 52 | 60 | 28 |
| LCP mobile (ms, 4G lente, CPU x4) | 1068 | 980 | 216 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 (desktop : logiciel headless, plancher seulement) |
| Texte caché / mouvement réduit | 0 / non | 0 / non | 0 / non |
| Clavier : ordre de focus | Lien « Aller au contenu » en premier, aucun focus invisible, aucun focus bloqué | idem | pas de lien d'évitement en premier ; arrêts : « la page d'accueil », « Réalisé par », puis sortie du focus hors page |
| Clavier : focus sans style visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol : cibles réagissant | 7 sur 7 (« moves ») | 7 sur 7 (« moves ») | 0 sur 2 (« none » : « la page d'accueil », « Réalisé par ») |
| Pages visitées / poids | 39 fichiers | 39 fichiers | 27 fichiers |

Sorties d'audit (`audit.mjs`) :
- Résumé : **0 FAIL, 2 WARN**.
- WARN site : « no robots.txt » ; « no sitemap » (le build écrit pourtant `sitemap-index.xml`, la vérification de l'audit ne le détecte pas).
- Page la plus lourde : `/atelier-de-bossime/raw-skills/`, environ 660 Ko ; HTML 4, JS 1 (gz), CSS 6 (gz), polices 56, images 593.

Crawl : l'audit annonce « 4 pages crawled » ; `shoot.mjs --crawl --nav` a produit 3 dossiers de captures (home, atelier-de-bossime-item, 404). La quatrième page crawlée n'a pas de dossier de captures.
