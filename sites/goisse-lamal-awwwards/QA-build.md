# QA build : goisse-lamal / awwwards (passe build, avocat-v2)

Faits seulement. Build : `dist/goisse-lamal/awwwards/` (7 pages, `scripts/q.sh goisse-lamal-awwwards-build-build`, exit 0).
Serveur de contrôle : port 5701, arrêté après captures. Journaux : `.logs/goisse-lamal-awwwards-build-*.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/goisse-lamal/awwwards/` | `.shots-goisse-lamal-awwwards-build/home/` | `.shots-goisse-lamal-awwwards-build/home/planche.png` |
| Matières `/matieres/` | `.shots-goisse-lamal-awwwards-build/goisse-lamal-item/` | `.shots-goisse-lamal-awwwards-build/goisse-lamal-item/planche.png` |
| Page introuvable (URL inexistante, sonde du crawl) | `.shots-goisse-lamal-awwwards-build/404/` | `.shots-goisse-lamal-awwwards-build/404/planche.png` |
| `404.html` du site | `.shots-goisse-lamal-awwwards-build/404-site/` (d-00, d-01 seulement, pas de report.json) | `.shots-goisse-lamal-awwwards-build/404-site/planche.png` |

La 404 racine de `dist/` (restaurants) est ignorée, comme demandé.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | Page introuvable |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à revoir (axe) | 0 | 0 | 0 |
| LCP bureau | 48 ms (h1.display) | 44 ms (h1.display) | 24 ms (p) |
| CLS bureau | 0 | 0 | 0 |
| Chargement bureau (loadMs) | 76 ms | 65 ms | 15 ms |
| LCP mobile (throttled) | 928 ms (p.chapo) | 940 ms (p.chapo) | 216 ms (p) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles petites bureau | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Cibles tactiles petites mobile | 1 (« A » 231x22) | 0 | 1 (« la page d'accueil » 128x20) |
| Éléments hors champ (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de focus | 12 | 12 | 2, puis « body: focus left the page » |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol sans changement (noHoverChange) | 2 | 3 | 2 |
| Mouvement réduit (reduced) | moving: false | non relevé | non relevé |

Notes du rapport : FPS bureau mesuré sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à 4x de ralentissement CPU et 4G lente.
Le rapport de la page introuvable n'a pas de section `reduced` ; le LCP de 24 ms est celui de la sonde.

## Audit (`audit.mjs`)

- Crawl : 6 pages (cabinet, honoraires, index, matières, mentions, rendez-vous ; le 404.html est vérifié à part).
- Résultat : 0 FAIL, 2 WARN : « no robots.txt », « no sitemap ».
- Page la plus lourde : `/cabinet/`, environ 298 KB ; HTML 5, JS 61 (gz), CSS 5 (gz), polices 73, images 154.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/`
- `/honoraires/`
- `/mentions/`
- `/rendez-vous/`

## Contrôle métier (`agents/avocat/v2/controle-metier.sh goisse-lamal awwwards`)

- Liens : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200.
- Code de déontologie lié sur 1 page(s).
- Polices tierces : 0.
- 404 du site : `dist/goisse-lamal/awwwards/404.html`.
- Sortie « §9 » (aucune ligne ALERTE, « à juger » ou « montant sur » au sens strict ; trois extraits de la section honoraires, tronqués par le script) :
  - « §9 : entretiens téléphoniques, réunions, expertises, étude du dossier, recherches, pr… »
  - « §9 : insi que les frais de procédure et d’expertise, dans les limites du plafond du cont… »
  - « §9 : ix coûtant : huissiers, remplacements, experts. <section class= »
