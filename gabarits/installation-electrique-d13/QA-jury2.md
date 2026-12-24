# QA jury 2 : installation-electrique-d13

Build : `scripts/build-site.mjs gabarits/installation-electrique-d13` exit 0 (12 pages, sitemap-index.xml créé dans `gabarits/installation-electrique-d13/dist`).
Serveur : `serve.mjs dist --port 4524`, arrêté après la capture.
Captures : `.shots-installation-electrique-d13-jury2/<page>/` (report.json, d-*, m-*, h-*, k-*, r-*).
Audit : `audit.mjs` sur la racine du gabarit.

## Page /gabarits/installation-electrique-d13/ (dossier `home`)

- Planche : `.shots-installation-electrique-d13-jury2/home/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 264 ms (img.parking__photo), CLS 0, hauteur 8204, débordement X non, FPS 59
- Mobile : LCP 1324 ms (img.parking__photo), CLS 0, hauteur 8843, FPS scroll 60, débordement X non
- Axe : 0 violation serious ; contrastNeedsReview 82
- Éléments cachés (texte) : 0 ; petites cibles : 0 ; éléments débordants : 0
- Mouvement réduit : pas de mouvement persistant
- Clavier : pile bloquée non ; lien d'évitement en premier non ; focus invisible 0 ; focus sans indicateur visible 0
- Survol : 2 cibles sans changement (h-01 « Domicile », h-04 « Appeler »)

## Page /bornes-particuliers/ (dossier `gabarits-item`)

- Planche : `.shots-installation-electrique-d13-jury2/gabarits-item/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 128 ms (img), CLS 0,021, hauteur 3118, débordement X non, FPS 59
- Mobile : LCP 1236 ms (img), CLS 0, hauteur 4310, FPS scroll 60, débordement X non
- Axe : 0 violation serious ; contrastNeedsReview 43
- Éléments cachés (texte) : 0 ; petites cibles : 0 ; éléments débordants : 0
- Mouvement réduit : pas de mouvement persistant
- Clavier : 12 arrêts, pile bloquée non ; focus invisible 0 ; focus sans indicateur visible 0
- Survol : 1 cible sans changement (h-05 « +32 468 23 09 94 ») ; colorOnly : h-01 « Devis borne » (couleur de bordure et de fond seulement) ; curseur suiveur : oui

## Page 404 (dossier `404`, URL inexistante)

- Planche : `.shots-installation-electrique-d13-jury2/404/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 48 ms (p), CLS 0, hauteur 900 ; Mobile : LCP 260 ms (p), CLS 0, hauteur 844
- Axe : 1 violation serious, color-contrast x2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (exigé 4,5:1)
- Petites cibles : « la page d'accueil » 128x20
- Clavier : 2 arrêts puis sortie du document ; pile bloquée non
- Survol : h-01 et h-02 sans changement
- Débordement X : non

## Audit (audit.mjs)

- 0 FAIL, 4 WARN
- WARN /gabarits/installation-electrique-d13/ : phrase répétée 2x « Accès par badge RFID et facturation des recharges. »
- WARN /gabarits/installation-electrique-d13/bornes-entreprises/ : même phrase répétée 2x
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le build a pourtant écrit un sitemap-index.xml dans dist/gabarits/installation-electrique-d13/)
- 11 pages explorées ; page la plus lourde /realisations/ : ~2247 Ko (images 2130 Ko)

## Écarts constatés

- `--crawl --nav` a capturé 3 dossiers de pages (home, bornes-particuliers, 404) ; l'audit a exploré 11 pages. Les autres pages n'ont pas de capture.
- `planche.py` n'a pas reconnu `--colonnes 4 --largeur 480` (lus comme fichiers : « ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec la mise en page par défaut, 1920 px de large, 5280 px de haut.
