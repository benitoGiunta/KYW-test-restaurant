# QA jury 1 : entreprise-generale-d15-maison-par-maison

Build : OK (13 pages, `scripts/build-site.mjs`, journal `.logs/entreprise-generale-d15-maison-par-maison-jury1-build.log`).
Serveur local : `dist` sur http://127.0.0.1:4528 (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d15-maison-par-maison-jury1/` (un dossier par page, `report.json` dans chacun, `summary.json` à la racine).
Audit : `.logs/entreprise-generale-d15-maison-par-maison-jury1-audit.log` : 0 FAIL, 2 WARN (`no robots.txt`, `no sitemap`), 12 pages explorées, poids le plus lourd ~1440 KB (`numeros/maison-brique-baie-cintree/`).

## Page `home` (/gabarits/entreprise-generale-d15-maison-par-maison/)

- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d15-maison-par-maison-jury1/home/planche.png` (19 images)
- Captures : `.../home/d-*.png`, `.../home/m-*.png`, `.../home/h-*.png`, `.../home/k-*.png`, `.../home/r-*.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (sérieuses : 0, à vérifier : 0)
- CLS : bureau 0, mobile 0
- LCP : bureau 88 ms (img), mobile 1460 ms (img)
- FPS défilement : bureau 60, mobile 60
- Débordement horizontal : non
- Cibles tactiles petites : 0
- Texte masqué réduit : 0
- Focus clavier visible : 0 manquant, 0 invisible
- Survol sans changement : 0
- Information par couleur seule : 2
- Lien d'évitement en premier : non (champ `skipLinkFirst` = false ; la liste des arrêts clavier commence pourtant par « Aller au contenu »)
- Mouvement réduit : non concerné par le rapport
- H1 : « Une baie cintrée en brique »

## Page `gabarits-item` (/gabarits/entreprise-generale-d15-maison-par-maison/numeros/)

- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d15-maison-par-maison-jury1/gabarits-item/planche.png` (19 images)
- Captures : `.../gabarits-item/d-*.png`, `.../gabarits-item/m-*.png`, `.../gabarits-item/h-*.png`, `.../gabarits-item/k-*.png`, `.../gabarits-item/r-*.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (sérieuses : 0, à vérifier : 0)
- CLS : bureau 0, mobile 0
- LCP : bureau 276 ms (img), mobile 1064 ms (p.lead)
- FPS défilement : bureau 60, mobile 58 (pire image 33 ms)
- Débordement horizontal : non
- Cibles tactiles petites : 0
- Texte masqué réduit : 0
- Focus clavier visible : 0 manquant, 0 invisible
- Survol sans changement : 3
- Information par couleur seule : 1
- H1 : « Une maison par numéro »

## Page `404` (/__shoot-missing-page-1797975286535)

- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d15-maison-par-maison-jury1/404/planche.png` (19 images)
- Captures : `.../404/d-*.png`, `.../404/m-*.png`, `.../404/h-*.png`, `.../404/k-*.png`, `.../404/r-*.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 1 règle, 2 nœuds (sérieuses : 1). `color-contrast` : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : bureau 0, mobile 0
- LCP : bureau 48 ms (p), mobile 268 ms (p)
- FPS défilement : bureau 60, mobile 60 (pire image 50 ms)
- Débordement horizontal : non
- Cibles tactiles petites : 1 (« la page d'accueil », 128x20 px)
- Survol sans changement : 2
- Information par couleur seule : 0
- Clavier : arrêts « la page d'accueil », « Réalisé par », puis sortie de la page ; pas de focus invisible
- H1 : « Page introuvable »

## Notes

- Les planches ont été produites par `scripts/planche.py` avec les jeux d'images `d-*.png` et `m-*.png` ; les options `--colonnes 4 --largeur 480` ne sont pas reconnues par le script et ont été lues comme des fichiers (avertissements « ignoré »). Les planches sont néanmoins générées en 1920 x 5280 px.
- Le shoot n'a produit que 3 dossiers de page (`home`, `gabarits-item`, `404`) alors que l'audit a exploré 12 pages.
- Aucun fichier source modifié.
