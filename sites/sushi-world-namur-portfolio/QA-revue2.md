# QA revue 2 — sushi-world-namur / portfolio (faits uniquement)

Build : `scripts/q.sh sushi-world-namur-portfolio-revue2-build` → exit 0 (6 pages, sitemap créé). Serveur local : `dist/` sur 127.0.0.1:4501, arrêté après captures.

Captures (dossiers) et planches (une par page, 19 images chacune) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/sushi-world-namur/portfolio/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue2/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue2/sushi-world-namur-item/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue2/sushi-world-namur-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue2/404/planche.png` |

Note : le crawl n'a capturé que 3 pages (accueil, carte, 404). L'audit SEO a crawlé 5 pages. Les pages livraison, maison et réservation ne sont pas capturées dans ce passage.

Note sur les planches : `scripts/planche.py` ne lit pas `--colonnes` ni `--largeur` (ces options sont prises pour des fichiers, avertissement « ignoré »). Les planches ont été produites avec les valeurs par défaut, 1920 × 5280 px.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 1 serious : `label-content-name-mismatch` (1 nœud : `a[aria-label="Sushi World Namur, accueil"]`) | 1 serious : `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contraste à vérifier (axe) | 5 | 0 | 0 |
| LCP desktop | 100 ms (img) | 60 ms (img) | 28 ms (p) |
| LCP mobile (ralenti) | 1056 ms (p.etiquette) | 1000 ms (p.lead) | 204 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments GL cachés | 0 | 0 | 0 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Clavier, ordre des arrêts :
- Accueil : lien « Aller au contenu », logo, ACCUEIL, CARTE, LIVRAISON, LA MAISON, RÉSERVER, MENU, LA CARTE, SE FAIRE LIVRER…
- Carte : lien « Aller au contenu », logo « Sushi World Namur Carte », ACCUEIL, CARTE, LIVRAISON, LA MAISON, RÉSERVER, MENU, lien « carte en ligne »…
- 404 : « la page d'accueil », « Réalisé par », puis sortie du document.

Hauteur de page desktop / mobile : accueil 6457 / 7262 px ; carte 16713 / 21623 px ; 404 900 / 844 px.

## Audit SEO / métadonnées (audit.mjs)

Résultat : 0 FAIL, 5 WARN. 5 pages crawlées. Poids de la page la plus lourde (accueil) : ~726 Ko, images 598, fonts 56, JS 61 (gz), CSS 6 (gz).

WARN :
1. `/sushi-world-namur/portfolio/` : phrase répétée 2 fois : « Croquez la vie à plein sushi ! »
2. `/sushi-world-namur/portfolio/carte/` : meta description de 182 caractères (cible 50 à 160).
3. `/sushi-world-namur/portfolio/carte/` : phrase répétée 4 fois : « Plateau de la carte (voir catégorie Les plateaux) »
4. site : pas de `robots.txt`
5. site : pas de `sitemap`

Note : le build a produit `sitemap-index.xml` dans `dist/`, mais l'audit signale « no sitemap » pour le site testé (`/sushi-world-namur/portfolio/`) ; le chemin du sitemap n'a pas été vérifié.

## Lignes FAIL

Aucune (0 FAIL).
