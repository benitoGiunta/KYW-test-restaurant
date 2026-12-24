# QA build : avocat-brion / legacy (passe build, avocat-v1)

Build : `scripts/build-site.mjs sites/avocat-brion-legacy` : exit 0, 10 pages, `dist/avocat-brion/legacy/`.
Serveur de capture : port 4517 (le port 4503 était déjà occupé par un autre processus, le serveur de l'agent n'a pas pu démarrer ; capture faite sur 4517 après redémarrage). Serveur arrêté.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-brion/legacy/` | `.shots-avocat-brion-legacy-build/home/` (report.json) | `.shots-avocat-brion-legacy-build/home/planche.png` (19 images) |
| `/le-cabinet/` | `.shots-avocat-brion-legacy-build/avocat-brion-item/` (report.json) | `.shots-avocat-brion-legacy-build/avocat-brion-item/planche.png` (19 images) |
| Probe 404 (`__shoot-missing-page-*`) | `.shots-avocat-brion-legacy-build/404/` (pas de report.json, échec de navigation volontaire) | `.shots-avocat-brion-legacy-build/404/planche.png` (8 images) |

Couverture incomplète : `shoot.mjs --crawl` n'a capturé que 2 pages réelles, alors que `audit.mjs` en a crawlé 9 (dont droit-de-la-famille, droit-du-divorce et mentions). Les 7 pages non capturées n'ont donc ni captures ni report : à traiter par une capture ciblée (`shoot.mjs <url> --out …`).

## Chiffres des report.json (home / le-cabinet)

| Indicateur | Accueil | Le cabinet |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0, contrastNeedsReview 0) | 0 (serious 0, contrastNeedsReview 0) |
| LCP desktop / mobile (throttled) | 416 ms (img.hero__photo) / 1448 ms (img.hero__photo) | 348 ms (h1) / 652 ms (p) |
| CLS desktop / mobile | 0,002 / 0 | 0,003 / 0,007 |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) |
| Éléments cachés (glHidden) | aucun | aucun |
| Petites cibles tactiles | aucune | aucune |
| Hauteur de page desktop / mobile | 4213 / 4859 px | 2948 / 3613 px |
| Clavier : arrêts de tabulation | 12 | 12 |
| Clavier : lien d'évitement en premier | non (`skipLinkFirst` false) | non (`skipLinkFirst` false) |
| Clavier : focus invisible / sans anneau visible / piégé | 0 / 0 / non | 0 / 0 / non |
| FPS au défilement | 60 | 60 |

Les champs `hover`, `reduced` et `notes` sont présents dans les deux rapports (cibles hover h-01 à h-0x capturées) ; leur détail n'a pas été extrait.

## Audit (`audit.mjs`, 9 pages crawlées)

- FAIL : 0
- WARN : 111
  - 54 : fontes `.ttf`/`.otf` embarquées (préférer woff2) ; 510 Ko de polices sur chaque page
  - 9 chacun (une par page) : pas de lien canonique, `og:title`, `og:description`, `og:image`, `twitter:card` manquants
  - 9 : taille des polices (510 Ko, plusieurs graisses)
  - 1 : phrase répétée 2 fois (« Chaussée de Charleroi 63/002, 5000 Namur »)
  - 1 : pas de sitemap ; 1 : pas de robots.txt (l'audit les signale, alors que le build génère `sitemap-index.xml`)

Journal complet : `.logs/avocat-brion-legacy-build-audit.log`.

## Pièges relevés

- Port 4503 déjà occupé : le serveur de l'agent a échoué (EADDRINUSE) et la première capture a été faite sur un autre serveur. Les résultats de la première tentative sont écartés ; ceux ci-dessus viennent du port 4517.
- `planche.py` traite les valeurs numériques des options (`4`, `480`) comme des fichiers et les ignore (message « ignoré »). Les planches sont produites correctement.
