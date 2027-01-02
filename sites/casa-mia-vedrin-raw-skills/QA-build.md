# QA build : casa-mia-vedrin / raw-skills

Passe build, phase test. Faits seulement, extraits des report.json et de l'audit. Build : exit 0, 5 pages construites (dist/casa-mia-vedrin/raw-skills/).

Captures : /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-build/

Les planches ont été produites par dossier de page. Le shoot a couvert 3 dossiers (home, casa-mia-vedrin-item, 404), pas les pages carte, maison et infos (voir section Couverture).

## Couverture

- Le crawl `shoot.mjs --crawl --nav` a produit 3 dossiers : `home/`, `casa-mia-vedrin-item/` (URL réelle : /carte/), `404/` (URL de sonde inexistante).
- L'audit a crawlé 4 pages : `/`, `/carte/`, `/maison/`, `/infos/`.
- Pas de capture pour `/maison/` ni `/infos/` dans ce passage.

## Par page

### home (/casa-mia-vedrin/raw-skills/)
- Planche : /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-build/home/planche.png
- Console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation (serious 0) ; contrastNeedsReview 22
- Desktop : LCP 144 ms (h1#titre-accueil) ; CLS 0 ; débordement X non ; éléments hors cadre 0 ; petites cibles 0 ; éléments GL cachés 0 ; FPS scroll 61
- Mobile : LCP 1048 ms ; CLS 0 ; débordement X non ; éléments hors cadre 0 ; petites cibles 0
- Clavier : 12 arrêts de tabulation ; focus visible manquant 0 ; focus invisible 0 ; skip link en premier : non
- Survol : 0 cible sans changement
- Mouvement réduit : texte caché 0 ; mouvement actif non
- Mouvement au repos : non

### casa-mia-vedrin-item (URL réelle /carte/)
- Planche : /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-build/casa-mia-vedrin-item/planche.png
- Console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation (serious 0) ; contrastNeedsReview 29
- Desktop : LCP 68 ms (h1#titre-carte) ; CLS 0.008 ; débordement X non ; éléments hors cadre 0 ; petites cibles 0 ; éléments GL cachés 0 ; FPS scroll 60
- Mobile : LCP 980 ms (img.photo) ; CLS 0 ; débordement X non ; éléments hors cadre 0 ; petites cibles 0
- Clavier : 12 arrêts ; focus visible manquant 0 ; focus invisible 0 ; skip link en premier : non
- Survol : 0 cible sans changement
- Mouvement réduit : texte caché 0 ; mouvement actif non
- Mouvement au repos : non

### 404 (sonde /__shoot-missing-page-…)
- Planche : /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-raw-skills-build/404/planche.png
- Console : 0 erreur ; requêtes en échec : 0
- axe : 1 violation serious, color-contrast x2 : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4.36:1, requis 4.5:1) et un `span` (même couleur, même ratio)
- Desktop : LCP 32 ms ; CLS 0 ; débordement X non ; petites cibles 1 (« la page d'accueil », 128x20) ; FPS scroll 60
- Mobile : LCP 228 ms ; CLS 0 ; débordement X non ; petites cibles 1 (même lien, 128x20)
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») puis le focus quitte la page ; focus visible manquant : aucun
- Survol : 2 cibles sans changement (« la page d'accueil », « Réalisé par »)

## Audit (audit.mjs)

- Résultat : 0 FAIL, 10 WARN
- WARN :
  - `/casa-mia-vedrin/raw-skills/` : twitter:card absent ; 3 tirets em/en dans le texte visible
  - `/carte/` : twitter:card absent ; 2 tirets em/en
  - `/maison/` : twitter:card absent ; 2 tirets em/en
  - `/infos/` : twitter:card absent ; 12 tirets em/en
  - site : pas de robots.txt ; pas de sitemap (le build a pourtant créé sitemap-index.xml dans dist, l'audit ne le voit pas)
- Poids de la page la plus lourde : /maison/, environ 278 KB (html 5, JS 1 gz, CSS 6 gz, polices 54, images 213)

## Points de contrôle

- Aucune erreur console ni requête en échec sur les 3 pages shootées.
- CLS mesuré : 0 sur home, 0.008 desktop sur /carte/, 0 ailleurs.
- Une seule violation axe sérieuse (contraste du pied de page sur la page 404).
- Hors mesure headless : les FPS desktop tournent sur GPU logiciel ; la mesure mobile est faite à 4x de ralentissement CPU, en 4G lente.
