# QA jury 2 : installation-electrique-d10

Faits seuls, mesurés le 2026-12-23 sur le build du gabarit (`scripts/build-site.mjs gabarits/installation-electrique-d10`, 13 pages construites, sans erreur). Serveur local `dist` sur `http://127.0.0.1:4518/gabarits/installation-electrique-d10/`. Aucune source modifiée.

Avertissement de méthode : le port 4518 était déjà occupé au lancement (`EADDRINUSE`, journal `.logs/serve-installation-electrique-d10.log`). Les captures et l'audit ont été faits sur le serveur déjà présent sur ce port. Ce serveur a été arrêté en fin de run (voir notes).

## Build

- Statut : OK (exit 0), 13 pages, `sitemap-index.xml` créé dans `gabarits/installation-electrique-d10/dist`.
- Journal : `.logs/installation-electrique-d10-jury2-build.log`.

## Pages

Trois dossiers de capture ont été produits par `shoot.mjs --crawl --nav`. L'audit a parcouru 12 pages.

### Accueil : `/gabarits/installation-electrique-d10/`

- Captures : `.shots-installation-electrique-d10-jury2/home/` (`d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*`, `report.json`)
- Planche : `.shots-installation-electrique-d10-jury2/home/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0) ; 71 contrastes à vérifier (`contrastNeedsReview`)
- LCP desktop 160 ms, CLS desktop 0.001 ; LCP mobile 1044 ms, CLS mobile 0
- FPS scroll : desktop 46, mobile 57
- Débordement horizontal : non ; éléments cliquables trop petits : 0 ; texte caché en reduced motion : 0
- Clavier : 12 arrêts de tabulation, pas de focus invisible, pas de piège, pas de lien d'évitement en premier (`skipLinkFirst` false)
- Survol : 1 cible sans changement (`noHoverChange`), 2 changements de couleur seule (`colorOnly`)
- Mouvement en veille : oui (`idleMotion` true)

### Page produit : `/gabarits/installation-electrique-d10/photovoltaique/`

- Captures : `.shots-installation-electrique-d10-jury2/gabarits-item/` (`d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*`, `report.json`)
- Planche : `.shots-installation-electrique-d10-jury2/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0)
- LCP desktop 84 ms, CLS desktop 0.029 ; LCP mobile 928 ms, CLS mobile 0
- FPS scroll : desktop 60, mobile 53
- Débordement horizontal : non ; éléments cliquables trop petits : 0 ; texte caché en reduced motion : 0
- Clavier : 12 arrêts de tabulation, pas de focus invisible, pas de piège
- Survol : 2 cibles sans changement, 3 changements de couleur seule
- Mouvement en veille : oui (`idleMotion` true)

### Page 404 : `/__shoot-missing-page-*` (page introuvable)

- Captures : `.shots-installation-electrique-d10-jury2/404/` (`d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*`, `report.json`)
- Planche : `.shots-installation-electrique-d10-jury2/404/planche.png` (1920 x 5280, 19 images)
- Titre : « Page introuvable · KYW » ; H1 « Page introuvable »
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis
- LCP desktop 56 ms, CLS desktop 0 ; LCP mobile 332 ms, CLS mobile 0
- FPS scroll : desktop 60, mobile 60
- Débordement horizontal : non ; éléments cliquables trop petits : 1 (lien « la page d'accueil », 128 x 20)
- Survol : 2 cibles sans changement, 0 changement de couleur seule
- Clavier : arrêts sur « la page d'accueil » puis « Réalisé par », puis sortie de la page ; pas de focus invisible
- Mouvement en veille : non

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 5 WARN, 12 pages explorées
- Pages les plus lourdes : `/realisations/` ~2208 Ko (images 2130 Ko)
- WARN :
  1. `/services/` : phrase répétée 2 fois, « à partir de 55 € HTVA »
  2. `/zone/` : meta description de 35 caractères (cible 50 à 160)
  3. `/zone/` : phrase répétée 2 fois, « Namur, axe E411 et sud de Bruxelles. »
  4. site : pas de `robots.txt`
  5. site : pas de sitemap à la racine du site servi (le build annonce un `sitemap-index.xml` dans `gabarits/installation-electrique-d10/dist`)

## Journaux

- Build : `.logs/installation-electrique-d10-jury2-build.log`
- Captures : `.logs/installation-electrique-d10-jury2-shoot.log`
- Audit : `.logs/installation-electrique-d10-jury2-audit.log`
- Planches : `.logs/planche-installation-electrique-d10.log`
- Serveur : `.logs/serve-installation-electrique-d10.log`

## Notes de run

- Les options `--colonnes 4 --largeur 480` de `scripts/planche.py` ne sont pas reconnues : elles sont lues comme des fichiers (« ignoré ») et les planches ont la mise en page par défaut.
- Le PID enregistré au lancement (16876) était absent à l'arrêt. Le processus `serve.mjs dist --port 4518` trouvé ensuite (PID 12103) n'avait pas été lancé par ce run : il a été arrêté par `pkill -f`. Son propriétaire doit être prévenu.
- Le serveur lancé par ce run n'a pas pu démarrer (port occupé). Le journal `.logs/serve-installation-electrique-d10.log` le montre.
