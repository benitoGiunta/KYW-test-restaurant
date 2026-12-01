# QA revue1 — brasserie-entre-nous / portfolio

Build : `dist/brasserie-entre-nous/portfolio/` (build-site.mjs, exit 0, 7 pages, sitemap-index.xml créé).
Serveur local : `http://127.0.0.1:4501/brasserie-entre-nous/portfolio/` (arrêté après contrôle).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue1/home/planche.png` |
| carte (brasserie-entre-nous-item) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue1/brasserie-entre-nous-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue1/brasserie-entre-nous-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-portfolio-revue1/404/planche.png` |

Note : shoot.mjs n'a capturé que 3 pages (accueil, carte, 404) alors que audit.mjs a crawlé 6 pages (accueil, carte, histoire, terrasse, emporter, reservation). Les planches ont 4 colonnes de 480 px (1920 x 5280), 19 images chacune. planche.py affiche des lignes « ignoré 4 / ignoré 480 » : ce sont les valeurs de --colonnes et --largeur lues comme fichiers, sans effet sur le résultat.

## Mesures par page (report.json)

Desktop : FPS de défilement issu d'un GPU logiciel headless (plancher, pas une mesure matérielle).

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à revoir (axe) | 26 | 16 | 0 |
| LCP desktop (ms) | 64 (p.hero__slogan) | 80 | 44 |
| CLS desktop | 0,031 | 0 | 0 |
| LCP mobile (ms) | 2320 (img) | 1040 | 224 |
| CLS mobile | 0,01 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < seuil desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| H1 | « À table, entre nous » | « La carte » | « Page introuvable » |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : premier arrêt = lien d'évitement | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol : éléments recouverts / sans changement / couleur seule | 0 / 0 / 0 | 1 / 0 / 1 | 0 / 2 / 0 |

Détail survol : carte, recouvert = « Aller au contenu » ; couleur seule = « h-02 Brasserie Entre Nous ». 404, sans changement = « h-01 la page d'accueil », « h-02 Réalisé par ».
Détail axe 404 : color-contrast, serious, 2 nœuds.
Mouvement réduit : moving = false sur la page d'accueil.

## Audit (audit.mjs)

Résultat : **0 FAIL, 16 WARN**. Crawl : 6 pages. Page la plus lourde : accueil, ~666 KB (html 8, JS 74 gz, CSS 7 gz, fonts 69, images 508).

WARN (texte répété) :
- accueil : « Horaires du jour Ouvert du lundi au samedi Rue des Carmes 83, 5000 Nam » x2 ; « 9 h à 15 h 30 » x6 ; « 9 h à 16 h 30 » x2
- carte : « Horaires du jour… » x2 ; « 9 h à 15 h 30 » x3
- histoire : « Horaires du jour… » x2 ; « 9 h à 15 h 30 » x3
- terrasse : « Horaires du jour… » x2 ; « 9 h à 15 h 30 » x3
- emporter : « Horaires du jour… » x2 ; « 9 h à 15 h 30 » x3
- reservation : « Horaires du jour… » x2 ; « 9 h à 15 h 30 » x6 ; « 9 h à 16 h 30 » x2

WARN (site) : pas de robots.txt ; pas de sitemap à la racine servie (sitemap-index.xml est produit dans dist/ par le build).
