# QA revue 1 — oh-happy-food / raw-skills

Build : `scripts/q.sh oh-happy-food-raw-skills-revue1-build` exit 0 (`dist/oh-happy-food/raw-skills/`, 5 pages construites).
Serveur local : port 4504 (arrêté après captures). Captures : `.shots-oh-happy-food-raw-skills-revue1/`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/oh-happy-food/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue1/home/planche.png` |
| Ateliers (`/ateliers/`) | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue1/oh-happy-food-item/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue1/oh-happy-food-item/planche.png` |
| Page 404 (URL inexistante, capturée par `--crawl`) | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue1/404/planche.png` |

Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers (options non reconnues) ; les planches sont sorties en 1920 × 5280 px, 19 images chacune, sans ces réglages.

## Chiffres (report.json)

| Indicateur | Accueil | Ateliers | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (sérieuse) |
| Axe : détail | — | — | `color-contrast` sérieux, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| Axe : contrast needs-review | 53 | 53 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 112 (img.photo) | 60 (img.photo) | 40 (p) |
| LCP mobile throttlé (ms) | 1884 (img.photo) | 1048 (img.photo) | 216 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cible (taille) desktop / mobile | 0 / 0 | 0 / 0 | 1 : « la page d'accueil » 128×20 (desktop et mobile) |
| Débordement (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement desktop / mobile (pire trame) | 60 (17 ms) / 60 (17 ms) | 61 (17 ms) / 60 (17 ms) | 60 / 61 |
| Texte masqué / mouvement en mode réduit | 0 / non | 0 / non | — / — |
| Clavier | liste d'arrêts `keyboard.stops` non vide (lien « Aller au contenu », marque, navigation, champs) | liste non vide (idem, plus « Demander une date ») | liste non vide (« la page d'accueil », « Réalisé par ») |
| Titre (h1) | « Des ateliers de cuisine saine à Wépion » | « Ateliers, stages et tarifs » | « Page introuvable » |

Les lignes « hover » et « keyboard » complètes sont dans les report.json (champs `hover`, `keyboard`) ; aucune anomalie extraite au-delà des chiffres ci-dessus.

## Audit (`audit.mjs`, URL accueil)

- FAIL : 0
- WARN : 2
- Journal : `.logs/oh-happy-food-raw-skills-revue1-audit.log`

## Shoot

- Sortie : « 3 pages shot » (accueil, ateliers, 404).
