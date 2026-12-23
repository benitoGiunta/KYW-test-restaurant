# QA build : gabarits/installation-electrique-d11

Build : `scripts/build-site.mjs gabarits/installation-electrique-d11` → OK (exit 0, 24 pages, 2,74 s). Sortie copiée dans `dist/gabarits/installation-electrique-d11/`.
Serveur local : `serve.mjs dist --port 4520`, PID 30001, HTTP 200 ; arrêté après capture (PID 30001).
Journaux : `.logs/installation-electrique-d11-build-build.log`, `.logs/installation-electrique-d11-build-shoot.log`, `.logs/installation-electrique-d11-build-audit.log`, `.logs/planche-installation-electrique-d11.log`.

Le crawl a trouvé 23 pages ; le shoot n'en a capturé que 3 (accueil, `domotique`, 404). Les autres pages ne sont pas capturées dans ce run.

## Pages capturées

### 1. Accueil `/gabarits/installation-electrique-d11/`
- Captures : `.shots-installation-electrique-d11-build/home/` (`d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*`, `report.json`)
- Planche : `.shots-installation-electrique-d11-build/home/planche.png` (1920×5280, 19 images)
- Console : 0 erreur ; requêtes en échec : 0
- Desktop : LCP 168 ms (img), CLS 0,005, hauteur 7659 px, débordement horizontal non, FPS scroll 59 (pire trame 33 ms), settled 3064 ms, load 190 ms
- Mobile (throttled) : LCP 1980 ms (img), CLS 0, hauteur 9728 px, débordement non, FPS scroll 51 (pire trame 67 ms), settled 6133 ms, load 2978 ms
- Axe : 0 violation, 0 serious ; 89 « contrast needs review »
- Éléments cachés : texte caché 0 ; cibles tactiles petites 0 ; éléments couverts 0
- Clavier : 12 arrêts de focus ; lien d'évitement absent en premier (`skipLinkFirst` false) ; focus visible manquant 0 ; focus invisible 0 ; piège non
- Survol : 7 cibles ; `noHoverChange` 0 ; `colorOnly` 2 (« Voir le tableau domotique », h-02 ; « Dyvelec », h-05) ; curseur suiveur oui
- Mouvement réduit : mouvement 0 ; idle motion non

### 2. Fiche `/gabarits/installation-electrique-d11/domotique/`
- Captures : `.shots-installation-electrique-d11-build/gabarits-item/` (`d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*`, `report.json`)
- Planche : `.shots-installation-electrique-d11-build/gabarits-item/planche.png` (1920×5280, 19 images)
- Console : 0 erreur ; requêtes en échec : 0
- Desktop : LCP 204 ms (img), CLS 0,005, hauteur 3079 px, débordement non, FPS scroll 60 (pire trame 17 ms), settled 3942 ms, load 355 ms
- Mobile (throttled) : LCP 1552 ms (img), CLS 0,001, hauteur 3824 px, débordement non, FPS scroll 60 (pire trame 17 ms), settled 4928 ms, load 2456 ms
- Axe : 0 violation, 0 serious ; 48 « contrast needs review »
- Éléments cachés : texte caché 0 ; cibles tactiles petites 0 ; éléments couverts 0
- Clavier : 12 arrêts de focus ; lien d'évitement absent en premier ; focus visible manquant 0 ; focus invisible 0 ; piège non
- Survol : 7 cibles ; `noHoverChange` 1 (« Domotique », h-05) ; `colorOnly` 2 (« Voir le tableau domotique », « Dyvelec ») ; curseur suiveur oui
- Mouvement réduit : mouvement 0 ; idle motion non

### 3. Page 404 (`/__shoot-missing-page-…`)
- Captures : `.shots-installation-electrique-d11-build/404/` (`d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*`, `report.json`)
- Planche : `.shots-installation-electrique-d11-build/404/planche.png` (1920×5280, 19 images)
- Console : 0 erreur ; requêtes en échec : 0
- Desktop : LCP 68 ms (p), CLS 0, hauteur 900 px, débordement non, FPS scroll 61
- Mobile (throttled) : LCP 392 ms (p), CLS 0, hauteur 844 px, débordement non, FPS scroll 60
- Axe : 1 violation serious, `color-contrast` ×2 : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- Clavier : 2 arrêts de focus ; lien d'évitement absent en premier ; focus visible manquant 0
- Survol : 2 cibles ; `noHoverChange` 2
- Cibles tactiles petites : « la page d'accueil » 128×20

## Audit (`audit.mjs`)
- Résumé : **0 FAIL, 35 WARN** ; 23 pages crawlées ; poids le plus lourd `/realisations/` ≈ 1868 KB (HTML 4, JS 6 gz, CSS 6 gz, polices 51, images 1801)
- Site : pas de `robots.txt` ; pas de `sitemap`
- Tiret cadratin/demi-cadratin dans le texte visible (1 sauf mention) : `/`, `/domotique/`, `/eclairage/`, `/realisations/`, `/projet/`, `/conformite/`, `/devis/` (2), `/faq/`, `/realisations/tableau-domotique/`, `/realisations/suspensions/`, `/realisations/rack-informatique/`, `/realisations/spots-bureau/`, `/realisations/tableau-electrique/`, `/realisations/eclairage-cuisines/`, `/realisations/eclairage-salle-de-bains-wc/`, `/certifications/`, `/services/`, `/zone/`, `/realisations/chapelle-strip-led/`, `/realisations/chateau-annevoie/`, `/realisations/eclairage-magasin/`, `/realisations/bornes-parking/`, `/realisations/photovoltaique-toit-plat/`
- Méta-description hors plage (cible 50 à 160 caractères) : `/realisations/tableau-domotique/` (18), `/realisations/suspensions/` (23), `/realisations/rack-informatique/` (18), `/realisations/spots-bureau/` (32), `/realisations/tableau-electrique/` (19), `/realisations/eclairage-cuisines/` (34), `/realisations/chapelle-strip-led/` (38), `/realisations/eclairage-magasin/` (42), `/realisations/photovoltaique-toit-plat/` (42)
- Phrase répétée 2 fois : `/services/` « à partir de 55 € HTVA »

## Anomalies de l'outillage (faits)
- `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec les dimensions par défaut (1920 px de large).
- Le shoot annonce « 3 pages shot » alors que le crawl en compte 23.
