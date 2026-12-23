# QA build : gabarits/avocats-d03

Build : OK (22 pages, `dist/gabarits/avocats-d03/`, journal `.logs/avocats-d03-build-build.log`).
Serveur statique port 4504 : répond 200, arrêté après les captures.

## Captures et planches

| Page | Dossier captures | Planche |
|---|---|---|
| `/gabarits/avocats-d03/` (accueil) | `.shots-avocats-d03-build/home/` | `.shots-avocats-d03-build/home/planche.png` |
| `/gabarits/avocats-d03/honoraires/` | `.shots-avocats-d03-build/gabarits-item/` | `.shots-avocats-d03-build/gabarits-item/planche.png` |
| `/__shoot-missing-page-…` (404) | `.shots-avocats-d03-build/404/` | `.shots-avocats-d03-build/404/planche.png` |

Planches : 1920 x 5280 px, 19 images chacune. Le script `scripts/planche.py` n'a pas reconnu `--colonnes 4 --largeur 480` (journal : « ignoré 4 », « ignoré 480 »), les images ont donc été assemblées avec la disposition par défaut.

Le crawl de `shoot.mjs` n'a produit que 3 dossiers de page. `audit.mjs` a exploré 21 pages.

## Chiffres report.json

| Mesure | Accueil | Honoraires | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 serious : `color-contrast` x2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 148 | 204 | 60 |
| LCP mobile (ms) | 1764 | 1048 | 280 |
| Débordement horizontal | non | non | non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles < 24 px | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Texte masqué (hiddenText) | 0 | 0 | 0 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Hover sans changement | h-07 « Heger Association » | h-01 « 15 % 0 à 6 500 € », h-05, h-06 | h-01, h-02 |
| Hover couleur seule | h-04 « Rendez-vous » | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 58 | 60 / 60 | 60 / 60 |
| Mouvement en réduit | non | non | non |
| Contraste à vérifier (axe) | 7 | 7 | 0 |

Accueil : h1 « Avocats à Namur. Les tranches de nos honoraires proportionne… ». Honoraires : h1 « Honoraires et frais : le barème proportionnel, le taux horai… ».

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 40 WARN, 21 pages explorées. Poids de la page la plus lourde (`/gabarits/avocats-d03/`) : ~238 KB.

WARN par catégorie (journal complet : `.logs/avocats-d03-build-audit.log`, 40 lignes WARN) :
- Tiret em/en dans le texte visible : 21 lignes, une par page (accueil, honoraires, matieres, avocats, contact (2 tirets), dossier, avocats/fauconval, matieres/circulation, dommage-corporel, responsabilite-medicale, assurances, construction, bail-voisinage, famille, penal, entreprises, avocats/bayet, avocats/van-helleputte, avocats/colot, avocats/pierard, mentions).
- Phrase répétée 2x : 14 lignes (matieres/circulation x2, dommage-corporel, responsabilite-medicale, assurances, construction x3, bail-voisinage x2, famille x2, penal, entreprises).
- Meta description : `/matieres/penal/` 49 caractères, `/mentions/` 40 caractères (cible 50-160).
- Titre : `/matieres/entreprises/` 85 caractères (max 70).
- Site : pas de `robots.txt`, pas de `sitemap` signalés par l'audit (le build a créé `sitemap-index.xml` dans `gabarits/avocats-d03/dist`).

Les comptes par catégorie ci-dessus sont tirés du journal ; le total du journal est 40 WARN.

Aucune source modifiée.
