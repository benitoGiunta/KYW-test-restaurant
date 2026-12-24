# QA revue 1 — paermentier-avocate / legacy

Faits seulement, extraits des captures et des report.json. Serveur local `dist/` (port 4503), build `scripts/build-site.mjs` sans erreur.

## Captures et planches

| Page | URL capturée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/paermentier-avocate/legacy/` | `.shots-paermentier-avocate-legacy-revue1/home/` | `.shots-paermentier-avocate-legacy-revue1/home/planche.png` |
| Mentions légales | `/paermentier-avocate/legacy/mentions/` | `.shots-paermentier-avocate-legacy-revue1/paermentier-avocate-item/` | `.shots-paermentier-avocate-legacy-revue1/paermentier-avocate-item/planche.png` |
| Page inexistante (404 de test) | `/__shoot-missing-page-…` | `.shots-paermentier-avocate-legacy-revue1/404/` | `.shots-paermentier-avocate-legacy-revue1/404/planche.png` |

Remarque : `scripts/planche.py` lit mal ses options (`--colonnes`, `--largeur` sont pris pour des images, d'où les lignes « ignoré 4 / ignoré 480 » dans le journal). Les planches sont tout de même produites (1920 px de large, 19 images, 4 colonnes).

## Mesures par page (desktop / mobile)

| Mesure | Accueil | Mentions | 404 de test |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| LCP desktop / mobile (ms) | 56 / 628 | 68 / 652 | 36 / 228 |
| LCP élément desktop / mobile | `span.duo__nom` / `span.duo__nom` | `h1` / `p` | `p` / `p` |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 / 0 | 1 / 1 (`avocats.be` 86×21) | 1 / 1 (`la page d'accueil` 128×20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 61 | 60 / 60 |
| Chargement (load, ms) desktop / mobile | 41 / 664 | 65 / 686 | 23 / 409 |
| Stabilisation 1re écran (ms) desktop / mobile | 2163 / 2614 | 2202 / 2614 | 2131 / 2441 |
| Mouvement en mode réduit | non | non | non |
| Texte caché en mode réduit | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 2 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Lien d'évitement en premier | non | non | non |

Mesure de défilement desktop : headless sur GPU logiciel, plancher et non mesure matérielle (note du rapport).

Lien interne vérifié (Accueil) : `/paermentier-avocate/legacy/mentions/`, titre « Mentions légales · Christine Paermentier & Aline Comps ».

Notes sur le rapport 404 : la page « 404 » est une page inexistante appelée pour le test, pas la page `404.html` du site.

## Audit (`audit.mjs`)

- 2 pages explorées, poids de la page la plus lourde : environ 64 Ko (HTML 3, JS 1 gz, CSS 4 gz, polices 46, images 11).
- **FAIL : 0**
- **WARN : 2**
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap` (le build a pourtant créé `sitemap-index.xml` dans `sites/paermentier-avocate-legacy/dist`, le contrôle ne le détecte pas)

## Lignes FAIL

Aucune.

## Points relevés

- Contraste insuffisant (axe, serious) sur la page inexistante : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 au lieu de 4,5:1. Le même pied de page est présent sur les autres pages : à vérifier.
- Cible tactile de 86×21 px (`avocats.be`) sur la page Mentions, desktop et mobile.
