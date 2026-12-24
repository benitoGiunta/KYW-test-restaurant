# QA jury 2 : gabarits/avocats-d05

Serveur local : `dist` sur http://127.0.0.1:4508 (arrêté après la passe). Build : `scripts/build-site.mjs gabarits/avocats-d05`, 17 pages, sans erreur.

Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d05-jury2/<page>/`. Chaque dossier contient `report.json`, les `d-*` (bureau), `m-*` (mobile), `h-*` (survol), `k-*` (focus clavier), `r-*` (réduit).

## Page d'accueil (`/gabarits/avocats-d05/`)

- Planche : `/home/user/KYW-test-restaurant/.shots-avocats-d05-jury2/home/planche.png` (1920 × 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- axe : 0 violation, 0 grave. 122 contrastes à vérifier manuellement.
- CLS : bureau 0, mobile 0.
- LCP bureau : 208 ms (h1). LCP mobile : 1276 ms (p), throttled.
- FPS défilement : bureau 58 (pire trame 33 ms), mobile 53 (pire trame 50 ms).
- Débordement horizontal : non. Éléments hors écran : 0. Cibles tactiles trop petites : 0.
- Clavier : 12 arrêts de tabulation. Focus invisible : 0. Piège : non.
- Survol : 7 cibles testées. 1 sans changement (`button "Tous"`). 3 changent seulement la couleur (`Namur 2 km · Cour d’appel de Liège`, `Les avocats du cabinet`, `Heger Association`). Curseur suiveur : oui.
- Mouvement réduit : pas de mouvement persistant. Texte masqué : 0.
- Hauteur : bureau 3275 px, mobile 4724 px.

## Page matières (`/gabarits/avocats-d05/matieres/`)

- Planche : `/home/user/KYW-test-restaurant/.shots-avocats-d05-jury2/gabarits-item/planche.png` (1920 × 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- axe : 0 violation, 0 grave. 71 contrastes à vérifier manuellement.
- CLS : bureau 0, mobile 0.
- LCP bureau : 112 ms (text). LCP mobile : 1056 ms (p.lead), throttled.
- FPS défilement : bureau 60 (pire trame 33 ms), mobile 60 (pire trame 17 ms).
- Débordement horizontal : non. Éléments hors écran : 0. Cibles tactiles trop petites : 0.
- Clavier : 12 arrêts, dont les boutons de filtre `Tous`, `Particuliers`, `Entreprises`. Focus invisible : 0. Piège : non.
- Survol : 7 cibles testées. 1 sans changement (`button "Tous"`). 4 changent seulement la couleur ou la bordure. 1 change par pixels (`Rendez-vous`).
- Mouvement réduit : pas de mouvement persistant. Texte masqué : 0.
- Hauteur : bureau 2571 px, mobile 3974 px.

## Page 404 (`/__shoot-missing-page-1797998870715`, page introuvable)

Le crawl a atteint cette page par une URL inexistante. Elle est listée ici car elle a été capturée.

- Planche : `/home/user/KYW-test-restaurant/.shots-avocats-d05-jury2/404/planche.png` (1920 × 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- axe : 1 violation grave, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1 ; requis 4,5:1).
- CLS : bureau 0, mobile 0.
- LCP bureau : 40 ms (p). LCP mobile : 300 ms (p), throttled.
- FPS défilement : bureau 61, mobile 60.
- Débordement horizontal : non. Éléments hors écran : 0.
- Cibles tactiles trop petites : 1 (`la page d'accueil`, 128 × 20).
- Clavier : arrêts `la page d'accueil`, `Réalisé par`, puis sortie du document. Focus invisible : 0.
- Survol : 2 cibles, aucun changement.
- Hauteur : bureau 900 px, mobile 844 px.

## Audit (`scripts/audit.mjs`, 16 pages explorées)

- FAIL : 0.
- WARN : 9.
  - Phrase répétée 7 fois : `Ressort : Cour d’appel de Liège` (sur `/gabarits/avocats-d05/`, 7 fois).
  - Phrase répétée 3 fois : `Ressort : Cour d’appel de Bruxelles` (accueil).
  - Phrase répétée 2 fois : `Ressort : Cour d’appel de Mons` (accueil).
  - Phrase répétée 4 fois : `Bail, voisinage et dégâts de gibier` (`/avocats/`).
  - Phrase répétée 2 fois : `Titulaire d’un master en droit de l’UCL` (`/avocats/`).
  - Phrase répétée 2 fois : `Prestation de serment au Barreau de Namur` (`/avocats/`).
  - Phrase répétée 2 fois : `2026 Collaboratrice au sein du cabinet` (`/avocats/`).
  - Site : pas de `robots.txt`.
  - Site : pas de `sitemap`.
- Poids : page la plus lourde `/gabarits/avocats-d05/`, environ 240 Ko. HTML 13, JS 7 (gz), CSS 6 (gz), polices 149, images 65.

## Remarques sur l'outillage

- `scripts/planche.py` ne reconnaît pas `--colonnes` ni `--largeur`. Ces options ont été lues comme fichiers (« ignoré 4 », « ignoré 480 ») et la planche a été produite avec les largeurs par défaut (1920 px).
- La passe a capturé 3 types de page (accueil, matières, 404), pas les 16 pages explorées par l'audit.
