# QA build : goisse-lamal / portfolio (avocat-v2, passe build)

Faits seulement, extraits des journaux `.logs/goisse-lamal-portfolio-build-*.log` et des `report.json`. Serveur : `dist/` sur port 5700 (arrêté après capture).

## Build

- `scripts/build-site.mjs sites/goisse-lamal-portfolio` : exit 0, 15 pages construites, sitemap-index.xml créé dans `sites/goisse-lamal-portfolio/dist`.
- Serveur : « serving » sur le port 5700, aucun EADDRINUSE.

## Pages capturées (crawl + navigation)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/goisse-lamal/portfolio/` | `.shots-goisse-lamal-portfolio-build/home/` (36 fichiers) | `.shots-goisse-lamal-portfolio-build/home/planche.png` |
| Matières `/matieres/` | `.shots-goisse-lamal-portfolio-build/goisse-lamal-item/` (40 fichiers) | `.shots-goisse-lamal-portfolio-build/goisse-lamal-item/planche.png` |
| 404 du site `404.html` | `.shots-goisse-lamal-portfolio-build/404-site/` (23 fichiers) | `.shots-goisse-lamal-portfolio-build/404-site/planche.png` |

La 404 racine `.shots-goisse-lamal-portfolio-build/404/` (restaurants) est ignorée, comme demandé.

## Chiffres par page (report.json, desktop / mobile throttlé)

| Indicateur | Accueil | Matières | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à revoir 2) | 0 (serious 0, contrast à revoir 2) | 0 (serious 0, contrast à revoir 2) |
| LCP desktop | 60 ms | 52 ms | 44 ms |
| LCP mobile | 908 ms | 912 ms | 916 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non | non | non |
| Petites cibles (mobile) | 0 | 0 | 0 |
| Éléments cachés | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Hover sans changement | 1 | 2 | 0 |
| Hover couleur seule | 2 | 1 | 1 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | - |
| Mouvement au repos | non | non | non |

Chiffres du résumé `summary.json` : `skipLinkFirst` = false sur l'accueil et sur Matières.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 6 WARN**, 14 pages explorées.
- WARN :
  1. `/goisse-lamal/portfolio/` : phrase répétée 8 fois « Gaëtan Goisse Avocat, fondateur du cabinet ».
  2. `/matieres/planification/` : title de 72 caractères (cible ≤ 70).
  3. `/matieres/planification/` : meta description de 178 caractères (cible 50-160).
  4. `/mentions/` : meta description de 48 caractères (cible 50-160).
  5. site : pas de robots.txt.
  6. site : pas de sitemap (le journal de build indique un sitemap-index.xml dans `sites/goisse-lamal-portfolio/dist`, à vérifier dans le dossier servi).
- Poids de la page la plus lourde : `/avocats/`, ~264 KB ; 86 polices, 162 images.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh goisse-lamal portfolio`)

- Liens externes : `https://avocats.be/aide-juridique` 200 ; `https://avocats.be/deontologie` 200.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/goisse-lamal/portfolio/404.html`.
- Lignes « §9 » reprises telles quelles (ni ALERTE, ni « à juger », ni « montant sur ») :
  - « entretiens téléphoniques, réunions, expertises, étude du dossier, recherches, pr… »
  - « insi que les frais de procédure et d'expertise, dans les limites du plafond du cont… »
  - « om du client (huissiers, remplacements, experts) et remboursés au prix coûtant. »

## Pages du site non capturées par le crawl (à capturer par l'agent suivant)

Le crawl n'a capturé que l'accueil et `/matieres/`. Restent sans capture :

- `/avocats/`
- `/contact/`
- `/honoraires/`
- `/matieres/bail-a-ferme/`
- `/matieres/droit-civil/`
- `/matieres/droit-familial/`
- `/matieres/droit-penal/`
- `/matieres/droit-rural/`
- `/matieres/immobilier/`
- `/matieres/planification/`
- `/mentions/`
- `/rendez-vous/`
