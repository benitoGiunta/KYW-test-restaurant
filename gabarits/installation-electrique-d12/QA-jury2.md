# QA jury 2 : installation-electrique-d12 (Dyvelec)

Build : `scripts/build-site.mjs gabarits/installation-electrique-d12` : OK (12 pages, 1,77 s). Serveur : `dist/` sur `http://127.0.0.1:4522/gabarits/installation-electrique-d12/`, arrêté après le relevé.

Captures : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d12-jury2/<page>/` (report.json dans chaque dossier). Le shoot a traité 3 pages : `home`, `gabarits-item` (= `/conformite/`), `404`.

## Page `home` (`/gabarits/installation-electrique-d12/`)

- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d12-jury2/home/planche.png` (19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 grave), 29 contrastes à vérifier manuellement.
- CLS : desktop 0, mobile 0.
- LCP : desktop 160 ms (`p.compte__nombre`), mobile 908 ms (throttlé, même élément).
- Débordement horizontal : non (desktop et mobile). Éléments hors écran : aucun.
- Cibles tactiles petites : aucune.
- Clavier : 12 arrêts de focus, lien d'évitement en premier. Focus visible : aucun problème signalé.
- Survol : 7 cibles testées, réaction de couleur/bordure.
- Mouvement réduit : 0 texte caché, pas de mouvement.
- Hauteur : 4849 px desktop, 6978 px mobile.

## Page `gabarits-item` (`/gabarits/installation-electrique-d12/conformite/`)

- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d12-jury2/gabarits-item/planche.png` (19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 grave), 11 contrastes à vérifier manuellement.
- CLS : desktop 0, mobile 0.
- LCP : desktop 88 ms (`h1`), mobile 948 ms (throttlé).
- Débordement horizontal : non. Éléments hors écran : aucun. Cibles tactiles petites : aucune.
- Clavier : 12 arrêts de focus, lien d'évitement en premier.
- Survol : 7 cibles testées.
- Mouvement réduit : 0 texte caché.
- Hauteur : 3729 px desktop, 4368 px mobile.

## Page `404` (`/__shoot-missing-page-…`, page d'erreur)

- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d12-jury2/404/planche.png` (19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation grave, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis).
- CLS : 0 desktop et mobile.
- LCP : desktop 72 ms, mobile 272 ms.
- Cibles tactiles petites : 1 (lien « la page d'accueil », 128x20 px).
- Clavier : 2 arrêts de focus, puis le focus sort de la page.

## Audit (`scripts/q.sh installation-electrique-d12-jury2-audit`)

- Résultat : 0 FAIL, 10 WARN. Pages crawlées : 11.
- WARN, phrases répétées (2 occurrences) :
  - `/gabarits/installation-electrique-d12/` : « Délai dépassé : appelez le +32 468 23 09 94 » ; « Ajoutez 18 mois à la date de l’acte pour connaître votre échéance. »
  - `/depannage-renovation/` : « Diagnostic et mise en conformité RGIE » ; « à partir de 55 € HTVA »
  - `/realisations/` : « Éclairage de la cour du château d'Annevoie » ; « Strip LED sur un mur de magasin » ; « Éclairage LED salle de bains et WC »
  - `/tarifs/` : « à partir de 55 € HTVA »
- WARN site : pas de `robots.txt`, pas de `sitemap`.
- Page la plus lourde : `/realisations/`, environ 2199 Ko (images 2130 Ko, fonts 59 Ko, CSS 4 Ko gz, JS 1 Ko gz).

## Notes de méthode

- Le shoot n'a couvert que 3 pages (`home`, `conformite`, 404) alors que l'audit en a crawlé 11 : les pages `depannage-renovation`, `realisations`, `tarifs`, `faq`, `devis`, `zone` n'ont pas de capture.
- `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (traitées comme des fichiers, « ignoré 4 », « ignoré 480 ») ; les planches sont produites en 1920 px de large.
- Les FPS desktop sont mesurés sur rendu logiciel headless : plancher, pas une mesure matérielle.
