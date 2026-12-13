# QA revue 3 : gecko-thai, variante portfolio

Build : `dist/gecko-thai/portfolio/` (exit 0, 6 pages). Serveur local 127.0.0.1:4501, arrêté après usage.
Captures : `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue3/`.
Journaux : `.logs/gecko-thai-portfolio-revue3-*.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue3/home/planche.png` |
| /carte/ | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue3/gecko-thai-item/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue3/gecko-thai-item/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue3/404/planche.png` |

Le crawl a relevé 5 pages (accueil, carte, maison, à emporter, commander) ; le dossier `gecko-thai-item` correspond à la page carte. Le shoot a écrit 3 dossiers de page (l'exécution du shoot a bien été menée sur les pages du crawl ; seules ces trois sorties sont présentes dans le dossier de captures).

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1) |
| Points axe à revoir (contrastNeedsReview) | 45 | 6 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 168 (span.loader__name) | 68 (span.loader__name) | 28 (p) |
| LCP mobile (ms, élément) | 1020 (p.hero__baseline) | 1008 (p.lead) | 204 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden / texte masqué) | aucun / 0 | aucun / 0 | aucun / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Navigation clavier (arrêts de tabulation) | 12 | 12 | 3 |
| FPS défilement bureau (pire trame) | 60 (17 ms) | 60 (17 ms) | voir report |
| Mouvement en réduction (reduced motion) | non | non | non |

Hauteur de page bureau : 12 637 px (accueil), mobile 13 615 px.

## Audit (audit.mjs)

- 0 FAIL, 7 WARN.
- Phrases répétées (WARN) :
  - accueil : « Namur Cornet / boîte : végétarien 8,50 / 14,50 €, poulet 9 / 15,50 €, » (2x) ; « Grez-Doiceau végétarien 14,50 €, poulet/porc 15,50 €, boeuf 16,50 €, s… » (2x)
  - carte : « Namur végétarien 9,50 €, poulet 10 €, boeuf 10,50 €, canard/scampis 12… » (3x) ; « Grez-Doiceau végétarien 10 €, poulet 11,50 €, boeuf 12 €, scampis 12,5… » (3x) ; « Prix : voir sur place piquant » (2x)
- Site : pas de robots.txt (WARN), pas de sitemap (WARN). Le sitemap-index.xml est pourtant créé par le build dans `sites/gecko-thai-portfolio/dist` ; à vérifier à la racine servie.
- Poids de la page la plus lourde (accueil) : environ 691 Ko ; 61 Ko JS (gz), 7 Ko CSS (gz), 88 Ko polices, 528 Ko images.

## Remarque sur l'outil

`scripts/planche.py` lit ses options de façon erronée : `--colonnes 4 --largeur 480` sont traités comme fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont quand même produites, en 1920 px de large et 19 vignettes chacune, soit un rendu proche de 4 colonnes de 480 px. Le parseur ne lit pas les options comme prévu (`opts` est construit par `zip` de paires consécutives).
