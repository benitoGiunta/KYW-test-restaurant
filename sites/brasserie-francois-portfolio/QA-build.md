# QA build : brasserie-francois, variante portfolio

Faits seulement (passe build, phase test). Serveur statique `dist/` sur 127.0.0.1:4501, arrêté après usage.

## Captures et planches

Le crawl a trouvé 6 pages (audit). Le shoot a produit 3 dossiers, un par gabarit :

| Page | Dossier de captures | Planche | Url photographiée |
|---|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-portfolio-build/home/planche.png` | `/brasserie-francois/portfolio/` |
| Gabarit item (carte) | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-portfolio-build/brasserie-francois-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-portfolio-build/brasserie-francois-item/planche.png` | `/brasserie-francois/portfolio/carte/` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-portfolio-build/404/planche.png` | `/__shoot-missing-page-*` (page 404) |

Chaque planche compte 19 images (1920 px de large). Les options `--colonnes` et `--largeur` de `planche.py` ne sont pas prises en compte : le script les lit comme des fichiers (« ignoré 4 », « ignoré 480 ») et applique sa largeur par défaut.

Résumé du shoot : `/home/user/KYW-test-restaurant/.shots-brasserie-francois-portfolio-build/summary.json`, sans échec de capture.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte (item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds) |
| Axe contrastNeedsReview | 5 | 1 | 0 |
| LCP desktop / mobile (ms) | 56 / 1044 | 60 / 1052 | 36 / 224 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Load desktop / mobile (ms) | 132 / 2434 | 91 / 2080 | 23 / 397 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / animation | non / non | non / non | non / non |

Note du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure réelle). Le mobile tourne avec ralentissement CPU x4 et 4G lente.

Le 404 présente une cible tactile petite sur chaque profil (1 élément) et la violation `color-contrast` (serious, 2 nœuds).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 13 WARN**.

Aucune ligne FAIL.

WARN (13) :
- Meta description trop longue : accueil (194 caractères), brunch (171), salle (176). Cible 50 à 160.
- Phrase répétée : « Ouvert 7 jours sur 7 : repas de 12 h à 15 h et dès 18 h, brunch le dim » sur 7 pages (2 occurrences chacune).
- Phrase répétée : « Dimanche, de 11 h à 15 h » sur accueil et brunch (3 occurrences chacune).
- Site sans `robots.txt`.
- Site sans `sitemap`. (Le build a pourtant écrit `sitemap-index.xml` dans `dist/`, voir journal de build.)

Le journal complet est dans `/home/user/KYW-test-restaurant/.logs/brasserie-francois-portfolio-build-audit.log`.

## Journaux

- Build : `.logs/brasserie-francois-portfolio-build-build.log` (exit 0, 7 pages Astro, 1,51 s)
- Shoot : `.logs/brasserie-francois-portfolio-build-shoot.log`
- Audit : `.logs/brasserie-francois-portfolio-build-audit.log`
