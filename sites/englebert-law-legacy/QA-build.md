# QA build : englebert-law · legacy (avocat-v1, passe build)

Faits uniquement. Serveur local `dist/` sur 127.0.0.1:4503, arrêté en fin de run.

## Build
- `scripts/build-site.mjs sites/englebert-law-legacy` : exit 0, 14 pages construites, sitemap créé.
- Journal : `.logs/englebert-law-legacy-build-build.log`.

## Captures
Commande : `shoot.mjs --crawl --nav` ; sortie : `.shots-englebert-law-legacy-build/`.
- Le crawl de la capture n'a trouvé que 3 pages (`home`, `englebert-law-item`, `404`). L'audit en crawle 13. Écart à traiter : la capture ne couvre pas les pages hors accueil, fiche et 404.
- Première tentative : serveur non démarré, captures en `ERR_CONNECTION_REFUSED`. Relancée après démarrage du serveur.

| Page | Dossier captures | Planche |
|---|---|---|
| home | `.shots-englebert-law-legacy-build/home/` (40 fichiers) | `.shots-englebert-law-legacy-build/home/planche.png` |
| englebert-law-item (`/le-cabinet/`) | `.shots-englebert-law-legacy-build/englebert-law-item/` (38 fichiers) | `.shots-englebert-law-legacy-build/englebert-law-item/planche.png` |
| 404 | `.shots-englebert-law-legacy-build/404/` (28 fichiers) | `.shots-englebert-law-legacy-build/404/planche.png` |

Planches : `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers d'entrée (ignorés, sans effet). Les planches ont été produites avec les valeurs par défaut, 1920 × 5280 px, 19 images chacune.

## Mesures (report.json)

| Indicateur | home | englebert-law-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0,004 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 348 (img) | 336 (h1) | 36 (p) |
| LCP mobile (ms) | 644 (img) | 640 (p) | 204 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (reduced motion) | 0 | non relevé | non relevé |
| Clavier : cible sans focus visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Cibles tactiles petites (desktop) | « Aller au contenu » 1×1 | « Aller au contenu » 1×1 | « la page d'accueil » 128×20 |
| Fps scroll (desktop) | 60 | 61 | 61 |

- 404, violation axe : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, contraste 4,36:1, seuil 4,5:1.
- Clavier, lien d'évitement : aucun sur les trois pages. Le parcours de tabulation de la page 404 se termine sur « body: focus left the page ».

## Audit (`audit.mjs`)
- 13 pages crawlées. Résultat : **0 FAIL, 59 WARN**.
- Les WARN relevés sont tous « ttf/otf font shipped (use woff2) », répartis sur les pages honoraires, contact, droit-de-l-information, droits-auteurs, droit-procedure-civile, mentions-legales, vie-privee, credit-photographique (deux fichiers TTF par page).
- Page la plus lourde : `/englebert-law/legacy/droit-de-l-information/`, environ 398 Ko.
- Journal : `.logs/englebert-law-legacy-build-audit.log`.

## Fichiers non modifiés
Aucun fichier source modifié. Aucun commit.
