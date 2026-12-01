# QA revue 1 — brasserie-entre-nous-awwwards (faits)

Build : `scripts/q.sh brasserie-entre-nous-awwwards-revue1-build` exit 0, 5 pages, sitemap créé.
Serveur : `dist` sur http://127.0.0.1:4502/brasserie-entre-nous/awwwards/ (arrêté après usage).
Captures : `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-awwwards-revue1/`
Journaux : `/home/user/KYW-test-restaurant/.logs/brasserie-entre-nous-awwwards-revue1-*.log`

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-entre-nous/awwwards/` | `.shots-brasserie-entre-nous-awwwards-revue1/home/` | `.shots-brasserie-entre-nous-awwwards-revue1/home/planche.png` |
| Carte `/brasserie-entre-nous/awwwards/carte/` (libellé « brasserie-entre-nous-item ») | `.shots-brasserie-entre-nous-awwwards-revue1/brasserie-entre-nous-item/` | `.shots-brasserie-entre-nous-awwwards-revue1/brasserie-entre-nous-item/planche.png` |
| 404 (URL inexistante, capturée par `--crawl`) | `.shots-brasserie-entre-nous-awwwards-revue1/404/` | `.shots-brasserie-entre-nous-awwwards-revue1/404/planche.png` |

Chaque planche fait 1920 px de large, 5280 px de haut, 19 images (4 colonnes, 480 px).
Le shoot a écrit 3 pages ; l'audit en a crawlé 4 (accueil, à-propos, réservation, carte). Les captures de `a-propos/` et `reservation/` ne figurent pas dans `.shots-…/`.

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 6 | 1 | 0 |
| CLS desktop | 0,002 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 108 (span.hero__mot) | 40 (h1#titre-carte) | 44 (p) |
| LCP mobile (ms) | 1020 (p.hero__lede) | 2076 (p.entete__intro) | 208 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors champ desktop (offenders) | 0 | 0 | 0 |
| Éléments hors champ mobile (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus invisible / focus sans visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Clavier bloqué (stuck) | non | non | non |
| Arrêts clavier (stops) | 12 | 12 | 3 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Hover : sans changement | 0 | 1 | 2 |
| Hover : couleur seule | 1 | 2 | 0 |

Détails :
- Accueil, axe contrastNeedsReview : 6 nœuds à vérifier (non bloquants).
- 404, axe color-contrast : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- 404, cible trop petite (mobile et desktop) : « la page d'accueil 128x20 ».
- Accueil, hover couleur seule : 1 cible, « h-03 a "Voir tout le coin du boucher" ».
- Carte, hover sans changement : 1 cible, « h-03 a "Carte" » ; hover couleur seule : 2 cibles.
- 404, hover sans changement : 2 cibles.
- Notes du rapport : FPS desktop mesurés sur GPU logiciel (plancher), mobile à 4x de ralentissement CPU, slow 4G.

## Audit (audit.mjs)

- 0 FAIL, 6 WARN.
- WARN « sentence repeated 2x » :
  - `/brasserie-entre-nous/awwwards/` : « 9 h à 15 h 30 »
  - `/brasserie-entre-nous/awwwards/a-propos/` : « Brasserie Entre Nous Rue des Carmes 83 5000 Namur »
  - `/brasserie-entre-nous/awwwards/reservation/` : « 9 h à 15 h 30 » et « 9 h à 16 h 30 »
- WARN site : pas de robots.txt ; pas de sitemap (le build a pourtant écrit `sitemap-index.xml` dans `sites/brasserie-entre-nous-awwwards/dist`, à vérifier côté URL servie).
- Poids de la page la plus lourde (accueil) : ~265 Ko ; HTML 4, JS 61 (gz), CSS 6 (gz), polices 136, images 59.

Aucune modification de fichier source, aucun commit.
