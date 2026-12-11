# QA revue 1 : brasserie-le-bovesse, variante portfolio (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/brasserie-le-bovesse-portfolio` exit 0 (7 pages, dist/brasserie-le-bovesse/portfolio/).
Serveur local : `serve.mjs dist --port 4501`, arrêté après les mesures.

## Captures et planches

Racine : `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-portfolio-revue1/`

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/brasserie-le-bovesse/portfolio/` | `.../home/` (13 d-*, 6 m-*, 6 h-*, 4 k-*) | `.../home/planche.png` |
| Carte | `/brasserie-le-bovesse/portfolio/carte/` (dossier `brasserie-le-bovesse-item`) | `.../brasserie-le-bovesse-item/` | `.../brasserie-le-bovesse-item/planche.png` |
| Page 404 (contrôle) | `/__shoot-missing-page-…` | `.../404/` | `.../404/planche.png` |

Synthèse : `.shots-brasserie-le-bovesse-portfolio-revue1/summary.json`.
Les pages histoire, terrasse, emporter et réservation (crawlées par l'audit) n'ont pas de dossier de captures.

## Mesures par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations sérieuses | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1) |
| axe : à revoir (contraste) | 26 | 17 | 0 |
| LCP desktop (ms) | 80 | 84 | 44 |
| LCP mobile (ms) | 1084 | 1096 | 216 |
| CLS desktop | 0,006 | 0,001 | 0 |
| CLS mobile | 0,005 | 0,001 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments masqués en WebGL | 0 | 0 | 0 |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Texte caché (mouvement réduit) | 0 | 0 | 0 |
| Mouvement sous mouvement réduit | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non (sortie du focus après 2 arrêts, « body: focus left the page ») |
| Survol sans changement | 0 | 0 | 2 (« la page d'accueil », « Réalisé par ») |
| Mouvement au repos | oui (idleMotion) | oui | non |
| Lien d'évitement en premier | non (la première cible est « Aller au contenu ») | non (idem) | non |

Titre de l'accueil : « Brasserie Le Bovesse | Brasserie et restaurant à Namur ». H1 : « À table, à Jambes ».

## Audit (audit.mjs)

Résultat : 0 FAIL, 8 WARN. Pages crawlées : 6.

- WARN × 6 (une par page crawlée : accueil, carte, histoire, terrasse, emporter, reservation) : « sentence repeated 2x » sur « Horaires du jour Ouvert tous les jours dès 9 h Avenue Gouverneur Boves ».
- WARN × 2 (site) : « no robots.txt », « no sitemap ».

Poids de la page la plus lourde : environ 776 KB (images 673 KB).

## Outil

- `scripts/planche.py` : les options `--colonnes` et `--largeur` sont lues comme des fichiers images (« ignoré 4 », « ignoré 480 »). Les planches sont produites quand même, à 4 colonnes et 480 px de large (1920 px × 5280 px, 19 images chacune). Anomalie signalée, non corrigée.
