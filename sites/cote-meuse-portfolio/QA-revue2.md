# QA revue 2 — cote-meuse / portfolio (faits)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 8 pages (sortie `dist/cote-meuse/portfolio/`).
Serveur de test : `dist` sur 127.0.0.1:4501 (arrêté après capture).

## Captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/cote-meuse/portfolio/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue2/home/planche.png` |
| Carte `/carte/` (item) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue2/cote-meuse-item/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue2/cote-meuse-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue2/404/planche.png` |

Le crawl a produit 3 dossiers de pages (`shoot.mjs --crawl --nav`), pas les 8 pages du build. Les planches font 1920 x 5280 px, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (30 contrastes « à vérifier ») | 0 | 1 (serious : `color-contrast`, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis, 2 nœuds) |
| CLS desktop / mobile | 0,002 / 0,011 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 104 (`span.nom__l1`) / 1064 (`span.nom__w`) | 88 (`p.lead`) / 904 (`p.lead`) | 36 (`p`) / 272 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus non visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : premier arrêt | lien « Aller au contenu » | lien « Aller au contenu » | lien « la page d'accueil » |

FPS de défilement : 60 (pire trame 17 ms) sur l'accueil, desktop ; mobile 60 (pire trame 33 ms) sur l'accueil.
Poids de la page la plus lourde (audit) : `/cote-meuse/portfolio/terrasse/`, ~1030 Ko, 971 images.

## Audit (`audit.mjs`)

- 0 FAIL, 2 WARN.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
  (Le build a pourtant écrit `sitemap-index.xml` dans `sites/cote-meuse-portfolio/dist` ; le contrôle de l'audit ne le trouve pas à la racine servie.)
- 7 pages explorées par l'audit.

## Notes

- La mesure FPS desktop est faite en headless sur GPU logiciel : plancher, pas mesure réelle.
- Les champs `desktop.loadMs` et `settledMs` figurent dans les rapports mais ne sont pas repris ici.
