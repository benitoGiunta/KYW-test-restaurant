# QA revue 2 : boplaw / portfolio (avocat-v2)

Build : `pnpm build:site sites/boplaw-portfolio` → `dist/boplaw/portfolio/` (18 fichiers HTML, sitemap généré).
Serveur de test : `http://127.0.0.1:6050/boplaw/portfolio/` (arrêté après les captures).
Captures : `.shots-boplaw-portfolio-revue2/` (rapports : `<dossier>/report.json`, synthèse : `.shots-boplaw-portfolio-revue2/summary.json`).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/boplaw/portfolio/` | `.shots-boplaw-portfolio-revue2/home/` | `.shots-boplaw-portfolio-revue2/home/planche.png` |
| `/matieres/` | `.shots-boplaw-portfolio-revue2/boplaw-item/` | `.shots-boplaw-portfolio-revue2/boplaw-item/planche.png` |
| 404 du site `/404.html` | `.shots-boplaw-portfolio-revue2/404-site/` | `.shots-boplaw-portfolio-revue2/404-site/planche.png` |

Note : la 404 de la racine `dist/` (restaurants, page `__shoot-missing-page-…`) est ignorée, elle n'appartient pas au site.

## Chiffres (report.json)

| Mesure | Accueil | /matieres/ | 404.html |
|---|---|---|---|
| LCP bureau (ms) | 64 | 44 | 44 |
| LCP mobile (ms) | 972 | 932 | 916 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Hauteur bureau / mobile (px) | 12045 / 10510 | 1877 / 1852 | 1033 / 1165 |
| Erreurs console (audit) | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Texte caché (mode réduit) | 0 | 0 | 0 |
| Violations axe | 0 (dont 0 sérieuse) | 0 (dont 0 sérieuse) | 0 (dont 0 sérieuse) |
| Contraste « à revoir » (axe) | 2 | 2 | 2 |
| Arrêts clavier | 12 | 12 | 12 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | non relevé dans summary |
| Cibles tactiles trop petites | 0 | 0 | non relevé dans summary |
| Survol sans changement | 2 | 2 | non relevé dans summary |
| Survol couleur seule | 2 | 1 | non relevé dans summary |
| Mouvement au repos | non | non | non |

Non mesurés : les requêtes en échec n'apparaissent dans aucun champ des report.json ni du journal d'audit (aucun champ « failed » produit). Les FPS bureau sont mesurés en rendu logiciel (plancher, pas une mesure réelle).

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 4 WARN**. 17 pages explorées par le crawl.
- WARN `/boplaw/portfolio/avocats/` : phrase répétée 4 fois « Avocat associé au barreau de Namur-Dinant. »
- WARN `/boplaw/portfolio/avocats/` : phrase répétée 2 fois « Avocat depuis le 16 septembre 1997. »
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build génère pourtant `sitemap-index.xml` dans `dist/` : à vérifier par la revue suivante.)
- Page la plus lourde : `/boplaw/portfolio/avocats/`, environ 382 Ko (4 HTML, 6 JS gz, 6 CSS gz, 86 polices, 279 images).

## Pages du site non capturées par le crawl

Les 15 pages suivantes ne sont pas capturées ; l'agent suivant les capture :
- `/boplaw/portfolio/avocats/`
- `/boplaw/portfolio/contact/`
- `/boplaw/portfolio/honoraires/`
- `/boplaw/portfolio/mentions/`
- `/boplaw/portfolio/rendez-vous/`
- `/boplaw/portfolio/matieres/droit-commercial/`
- `/boplaw/portfolio/matieres/droit-de-bail/`
- `/boplaw/portfolio/matieres/droit-de-la-construction/`
- `/boplaw/portfolio/matieres/droit-de-la-famille/`
- `/boplaw/portfolio/matieres/droit-de-roulage/`
- `/boplaw/portfolio/matieres/droit-des-biens/`
- `/boplaw/portfolio/matieres/droit-des-societes/`
- `/boplaw/portfolio/matieres/droit-penal/`
- `/boplaw/portfolio/matieres/droit-social/`
- `/boplaw/portfolio/matieres/responsabilite-assurances/`

## Contrôle métier (`agents/avocat/v2/controle-metier.sh boplaw portfolio`)

- Aucune ligne ALERTE. Aucune ligne « à juger ».
- Lignes « montant » (à lire) :
  - montant : « Pour une première consultation au cabinet, sans ouverture de dossier, une facture de 50 euros vous est adressée. »
  - montant : « Tarif de l’heure Stagiaire 65 euros Collaborateur 90 euro… »
  - montant : « … Avocat associé entre 110 et 150 euros … »
- Informations : 404 du site dans `dist/boplaw/portfolio/404.html` ; code de déontologie lié sur 1 page ; polices tierces : 0 ; liens `https://avocats.be/aide-juridique` et `https://avocats.be/deontologie` en 200.
