# QA build : pizza-mania-florennes-legacy (passe build, phase test)

Source : `sites/pizza-mania-florennes-legacy/`, sortie `dist/pizza-mania-florennes/legacy/`. Serveur local : port 4503 (arrêté).

## 1. Build
- `scripts/q.sh pizza-mania-florennes-legacy-build-build node scripts/build-site.mjs ...` : exit 0, 5 pages (404, colofon, contact, index, review), sitemap-index.xml créé.

## 2. Captures (`.shots-pizza-mania-florennes-legacy-build/`)
Captures INCOMPLÈTES. Le run `shoot.mjs --crawl --nav` s'est interrompu : `summary.json` indique `Target page, context or browser has been closed` pour les 3 pages (home, pizza-mania-florennes-item = /review/, 404). Aucun `report.json` produit. Pas de captures mobiles (`m-*.png`).
- Page `home` : `home/d-00-firstpaint.png` à `d-07-scroll.png`, `d-90-transition-a/b/c.png`, `d-91-after-nav.png`, `d-92-back.png`, `k-01` à `k-04-focus.png`. Planche : `home/planche.png` (13 images, colonnes 4, largeur 480).
- Page `/review/` (dossier `pizza-mania-florennes-item/`) : vide.
- Page 404 (dossier `404/`) : vide.
- Chiffres report.json (erreurs console, requêtes en échec, axe, CLS, LCP, débordement, éléments cachés, clavier) : non disponibles.

## 3. Audit (`scripts/q.sh pizza-mania-florennes-legacy-build-audit`)
- Résultat : **0 FAIL, 40 WARN**. Crawl de 4 pages : home, colofon, contact, review.
- WARN site : absence de sitemap et de robots.txt (le sitemap est pourtant généré par le build : à vérifier, l'audit lit peut-être la racine `/` et non `/pizza-mania-florennes/legacy/`).
- WARN récurrents par page : polices TTF/OTF livrées (au lieu de woff2) ; absence de `<link rel="canonical">` ; absence de `twitter:card`, `og:title`, `og:image`, `og:description` (contact, review).
- WARN contact : phrase « 17 h 30 à 22 h 00 » répétée 7 fois.
- Journal complet : `.logs/pizza-mania-florennes-legacy-build-audit.log`.

## 4. Points ouverts
- Relancer la capture complète (crawl) ; les 3 pages ont échoué à la fermeture du navigateur, cause non identifiée dans ce run (arrêt du processus ou fin de session sur la sortie).
- Le QA ne couvre pas le rendu mobile ni le détail des captures.
