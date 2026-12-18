# QA revue 2 — brasserie-126 (portfolio)

Faits seulement. Build : `dist/brasserie-126/portfolio/` (6 pages générées, build OK). Serveur local : port 4501, arrêté après usage.

## Captures

Dossiers et planches (`planche.png`, 19 vignettes par planche) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/brasserie-126/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue2/home/planche.png` |
| Carte (`/carte/`, dossier `brasserie-126-item`) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue2/brasserie-126-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue2/brasserie-126-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue2/404/planche.png` |

Remarques sur la passe : le shoot a produit 3 dossiers (home, brasserie-126-item, 404) ; l'audit a crawlé 5 pages (accueil, carte, histoire, terrasse, reservation). `planche.py` a été appelé avec `--colonnes 4 --largeur 480` : ces options ne sont pas reconnues sous cette forme et ont été lues comme fichiers (avertissements « ignoré 4 » et « ignoré 480 » dans les journaux). Les planches ont été produites quand même, 19 images chacune, en 1920 × 5280 px.

## Chiffres par page (report.json / summary.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast) |
| LCP desktop (ms) | 68 (p.hero__slogan) | 68 (p.lead) | 36 (p) |
| LCP mobile (ms) | 1880 (img) | 1044 (p.lead) | 216 (p) |
| CLS desktop | 0,003 | 0,001 | 0 |
| CLS mobile | 0,002 | 0 | 0 |
| FPS desktop / mobile | 59 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (desktop et mobile : « la page d'accueil » 128×20) |
| Texte caché / réduit | 0 | 0 | 0 |
| Focus clavier non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol sans changement | 0 | 0 | 2 |
| Dépendance à la couleur seule | 0 | 2 | 0 |
| Mouvement en réduit | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Mouvement au repos | oui | oui | non |
| Contrastes à vérifier (axe needs review) | 26 | 16 | 0 |

Détail de la violation axe sur 404 : `color-contrast`, gravité sérieuse, 2 nœuds : `.kyw-footer__note` et un `span`, tous deux `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

Temps avant stabilisation du héros (`heroSettledMs`) : accueil non mesuré (null), carte 3774 ms, 404 2120 ms.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 12
  - 10 × « phrase répétée » sur les 5 pages crawlées : « Horaires du jour Ouvert du mardi au dimanche Avenue du Bourgmestre Jea » (2× sur chaque page) et « 12:00 à 14:30, 18:00 à 20:30 » (5× à 10× selon la page)
  - 2 × site : absence de `robots.txt` et de `sitemap`
- Poids de la page la plus lourde (accueil) : ~583 Ko ; HTML 7, JS 74 (gz), CSS 6 (gz), polices 69, images 426.
- 5 pages crawlées.

## Fichiers

Aucun fichier source modifié, aucun commit.
