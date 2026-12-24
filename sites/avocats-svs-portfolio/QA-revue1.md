# QA revue1 — avocats-svs / portfolio (version avocat-v1)

Faits uniquement (mécanique, pas d'analyse de design).

## Build

- `scripts/q.sh avocats-svs-portfolio-revue1-build` : exit 0, 14 pages construites, sitemap-index.xml généré. Sortie : `dist/avocats-svs/portfolio/`.

## Captures et planches

Dossiers de captures (`shoot.mjs --crawl --nav`, sortie `.shots-avocats-svs-portfolio-revue1/`) :

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/avocats-svs/portfolio/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue1/home/planche.png` (1920×5280, 19 images) |
| Fiche matière `/avocats-svs/portfolio/avocats/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue1/avocats-svs-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue1/avocats-svs-item/planche.png` (1920×5280, 19 images) |
| Page inexistante (sonde 404 `/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue1/404/planche.png` (1920×5280, 19 images) |

Note : `shoot.mjs` n'a produit que ces 3 dossiers, alors que l'audit a crawlé 13 pages. Les pages `contact/` et `rendez-vous/` n'ont pas de captures dans cette passe. `planche.py` a traité `--colonnes 4 --largeur 480` comme des noms de fichiers (messages « ignoré ») ; les planches ont été produites avec les valeurs par défaut (4 colonnes de 480 px).

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche matière | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Contraste à vérifier (axe) | 12 | 5 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 48 | 52 | 36 |
| LCP mobile (ms) | 992 | 988 | 220 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage | non | non | non |
| Hauteur page desktop (px) | 8098 | voir report.json | voir report.json |

Titre H1 de l'accueil relevé : « SVS Avocats, avocats au barreau de Namur-Dinant ». LCP desktop de l'accueil : élément `p.affiche__marque`.

## Audit (`audit.mjs`, 13 pages crawlées)

- FAIL : 0
- WARN : 6
  - Phrase répétée 7× sur `/avocats-svs/portfolio/` : « Appeler le 081 22 33 26 Lire la matière »
  - Phrase répétée 2× sur `/avocats-svs/portfolio/` : « À 500 mètres du Palais de Justice de Namur. »
  - Phrase répétée 2× sur `/avocats-svs/portfolio/contact/` : même phrase
  - Phrase répétée 2× sur `/avocats-svs/portfolio/rendez-vous/` : même phrase
  - Site : pas de robots.txt
  - Site : pas de sitemap (l'audit ne trouve pas `sitemap-index.xml` généré par le build)
- Page la plus lourde : `/avocats-svs/portfolio/`, environ 161 Ko ; JS 62 Ko (gz), CSS 6 Ko (gz), polices 78, images 11.

## Journaux

- Serveur : `/home/user/KYW-test-restaurant/.logs/serve-portfolio.log` (arrêté après les captures).
- Captures : `/home/user/KYW-test-restaurant/.logs/avocats-svs-portfolio-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/avocats-svs-portfolio-revue1-audit.log`
