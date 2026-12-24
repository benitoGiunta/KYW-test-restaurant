# QA revue 1 : avocat-lothe, portfolio (version avocat-v1)

Faits uniquement, extraits des `report.json` et du journal d'audit. Build, captures et audit lancés par la passe « captures ».

## Build et serveur

- Build : `scripts/build-site.mjs sites/avocat-lothe-portfolio` : exit 0, 14 pages, sitemap-index.xml créé (`dist/avocat-lothe/portfolio/`).
- Serveur local : `serve.mjs dist --port 4501`, arrêté après les captures. Réponse HTTP 200 sur `/avocat-lothe/portfolio/`.

## Captures

Journal : `.logs/avocat-lothe-portfolio-revue1-shoot.log`. Le crawl de `shoot.mjs --crawl --nav` n'a produit que 3 dossiers (home, avocat-lothe-item, 404), alors que l'audit a crawlé 13 pages. Les autres pages (honoraires, matières, mentions, rendez-vous, etc.) n'ont pas de capture dans ce lot.

| Dossier | Capture | Planche |
|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-revue1/home/planche.png` |
| avocat-lothe-item | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-revue1/avocat-lothe-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-revue1/avocat-lothe-item/planche.png` |
| 404 (sonde de page absente) | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-revue1/404/planche.png` |

Planches : 1920 px de large, 4 colonnes de 480 px, 19 images chacune. Le script affiche « ignoré 4 » et « ignoré 480 » : les valeurs d'option sont traitées comme des fichiers, sans effet sur le résultat.

## Chiffres par page

| Mesure | home | avocat-lothe-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe : contrastNeedsReview | 13 | 7 | 0 |
| LCP desktop / mobile (ms) | 88 / 920 | 64 / 896 | 36 / 228 |
| CLS desktop / mobile | 0,009 / 0,003 | 0,001 / 0,019 | 0 / 0 |
| FPS scroll desktop / mobile (pire trame ms) | 60 (17) / 59 (50) | 60 (17) / 60 (17) | 60 (17) / 61 (17) |
| loadMs desktop / mobile (ms) | 128 / 2029 | 92 / 1994 | 26 / 403 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : couleur seule | 2 (« 01 Pénal », « Rendez-vous ») | 1 (« Rendez-vous ») | 0 |
| Survol : élément recouvert | 1 (« Lire la matière ») | 0 | 0 |
| Survol : aucun changement | 1 (« Pierre Lothe ») | 1 (« Pierre Lothe ») | 2 |
| Mouvement résiduel avec réduction de mouvement | non | non | non |
| H1 | « Pierre Lothe, avocat au barreau de Namur » | « Pierre Lothe » | « Page introuvable » |

Le LCP mobile est sur `p.affiche__marque`. Les FPS desktop sont mesurés sur rendu logiciel headless : à considérer comme un plancher.

## Audit (`audit.mjs`)

- Pages crawlées : 13 (`/avocat-lothe/portfolio/`).
- Poids de la page la plus lourde : `/avocat-lothe/portfolio/contact/`, ~304 Ko.
- Résultat : **0 FAIL, 7 WARN**.

Liste des WARN :
1. `/avocat-lothe/portfolio/` : phrase répétée 7 fois, « Pierre Lothe, avocat au barreau de Namur ».
2. `/avocat-lothe/portfolio/` : phrase répétée 6 fois, « Rue Fernand Danhaive 6, 5002 Saint-Servais (Namur) ».
3. `/avocat-lothe/portfolio/` : phrase répétée 6 fois, « Rendez-vous pour cette matière Lire la matière ».
4. `/avocat-lothe/portfolio/` : phrase répétée 2 fois, « Droit civil et droit des biens ».
5. `/avocat-lothe/portfolio/honoraires/` : phrase répétée 2 fois, « Une convention de frais et honoraires est présentée à la signature apr… ».
6. site : pas de `robots.txt`.
7. site : pas de `sitemap`. Le build a pourtant produit `sitemap-index.xml` ; l'audit ne le reconnaît pas.

## Notes

- Aucun fichier source modifié. Aucun commit.
- Le lot ne couvre que 2 pages réelles sur 13 crawlées : la revue 1 ne voit pas les pages honoraires, matières, mentions et rendez-vous.
