# QA build — paermentier-avocate-legacy (captures)

Build : `sites/paermentier-avocate-legacy` → `dist/paermentier-avocate/legacy/` (rc 0, 3 pages Astro).
Serveur de mesure : `serve.mjs dist --port 4503`, arrêté après usage.
Commande de capture : `shoot.mjs --crawl --nav`. Audit : `audit.mjs` (2 pages crawlées, ~64 KB la plus lourde).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/paermentier-avocate/legacy/` | `.shots-paermentier-avocate-legacy-build/home/` | `.shots-paermentier-avocate-legacy-build/home/planche.png` |
| Mentions `/paermentier-avocate/legacy/mentions/` | `.shots-paermentier-avocate-legacy-build/paermentier-avocate-item/` | `.shots-paermentier-avocate-legacy-build/paermentier-avocate-item/planche.png` |
| 404 (page manquante) | `.shots-paermentier-avocate-legacy-build/404/` | `.shots-paermentier-avocate-legacy-build/404/planche.png` |

Chaque dossier contient 13 captures desktop (`d-*`), 6 mobiles (`m-*`), hover/repos (`h-*`), focus clavier (`k-*`), réduction de mouvement (`r-*`), et `report.json`.

## Chiffres (report.json / summary.json)

| Indicateur | Accueil | Mentions | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal (desk / mob) | non / non | non / non | non / non |
| Violations axe (sérieuses) | 1 (`label-content-name-mismatch`, `.nav__nom`) | 1 (même règle, `.nav__nom`) | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 (mesuré) / 0 | desktop non relevé, mobile non relevé |
| LCP desktop (ms) | 48 | 32 | 24 |
| LCP mobile (ms) | 616 | 608 | 204 |
| Cibles tactiles trop petites (desk / mob) | 0 / 0 | 2 / 2 (« Téléphone 0476/53 46 94 » 200×21 ; « avocats.be » 86×21) | 1 / 1 |
| Éléments cachés / texte réduit | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non (1er arrêt : « Aller au contenu ») | non (même) | non |
| Hover sans changement | 0 | 1 | 2 |
| Information par couleur seule | 5 | 2 | 0 |
| Réduction de mouvement | non | non | non |
| FPS scroll desk / mob | 60 / 60 | 61 / 61 | non relevé |
| Mouvement idle | non | non | non |
| Chargement mobile (ms, load) | 658 | 648 | non relevé |

Notes de mesure : FPS desktop mesuré en headless (plancher, pas une mesure matérielle) ; mobile à 4x CPU et 4G lente.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  - `/paermentier-avocate/legacy/` : `twitter:card` absent
  - `/paermentier-avocate/legacy/mentions/` : `twitter:card` absent
  - site : pas de `robots.txt`
  - site : pas de `sitemap` (le build produit pourtant `sitemap-index.xml` dans `sites/paermentier-avocate-legacy/dist`, à vérifier côté chemin servi)

## Fichiers
- Résumé brut : `.shots-paermentier-avocate-legacy-build/summary.json`
- Journaux : `.logs/paermentier-avocate-legacy-build-*.log`
- Note : le dossier `404/` existe en plus des trois pages annoncées par le shoot (ce dossier vient de la route 404 atteinte par le crawl).
