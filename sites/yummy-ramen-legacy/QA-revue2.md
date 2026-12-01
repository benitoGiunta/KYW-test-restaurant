# QA revue 2 : yummy-ramen / legacy (faits)

Build : `dist/yummy-ramen/legacy/` (OK, exit 0). Serveur local port 4503, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue2/` (pages crawlées : home, 404).
Audit : `node .claude/skills/awwwards/scripts/audit.mjs http://127.0.0.1:4503/yummy-ramen/legacy/` : 0 FAIL, 8 WARN.

## Page `home` (/yummy-ramen/legacy/)

- Dossier captures : `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue2/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue2/home/planche.png` (14 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 serious ; 90 contrastNeedsReview (à vérifier, non comptés comme violations)
- CLS : desktop 0,003 ; mobile 0,003
- LCP : desktop 772 ms (élément img) ; mobile 1308 ms (élément img, throttled)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : glHidden vide ; hiddenText 0 (reduced motion)
- Petites cibles tactiles : aucune (desktop)
- Clavier : 12 arrêts de tabulation, pas de lien d'évitement en premier, focus visible absent : 0, focus invisible : 0, focus bloqué : non
- Survol : 5 cibles testées ; sans changement au survol : « Commander en ligne », « Yummy Ramen » ; changement couleur seulement : « Appeler le 081 43 50 06 », « Carte », « Commander »
- Scroll FPS : 60 (desktop, mode logiciel headless) ; 60 (mobile)
- Notes shoot : `--nav` n'a trouvé aucun lien cliquable vers une autre page

## Page `404` (/__shoot-missing-page-…)

- Dossier captures : `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue2/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-yummy-ramen-legacy-revue2/404/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation, impact serious : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 36 ms (élément p) ; mobile 240 ms (élément p)
- Débordement horizontal : aucun
- Éléments cachés : glHidden vide ; hiddenText 0
- Petites cibles tactiles : 1 (desktop) : « la page d'accueil » 128x20
- Clavier : 2 liens puis sortie du document (« body: focus left the page ») ; focus visible absent : 0 ; focus invisible : 0 ; focus bloqué : non
- Survol : « la page d'accueil » sans changement ; « Réalisé par » sans changement
- Scroll FPS : 61 (desktop) ; 61 (mobile)

## Audit (WARN, 8 ; FAIL, 0)

- `/yummy-ramen/legacy/` : phrase répétée 6 fois « 12:00 à 15:30 18:00 à 22:30 »
- site : pas de robots.txt
- site : pas de sitemap
- `/yummy-ramen/legacy/` : 4 fichiers ttf/otf embarqués (woff2 attendu)
  - `7cHqv4kjgoGqM7E3p-kc4A.ttf`
  - `7cHpv4kjgoGqM7EPCw.ttf`
  - `raxdHjafvdAIOju4GcIfJH0i7zi50X3zRtuLNiMS0d6iDr-MD5Si9NGLGmiEfw.ttf`
  - `raxdHjafvdAIOju4GcIfJH0i7zi50X3zRtuLNiMS0d6iDr-MD5Si9NGLmmiEfw.ttf`
- `/yummy-ramen/legacy/` : polices 375 Ko (moins de graisses, variable, subset)
- Page la plus lourde : `/yummy-ramen/legacy/` ~1109 Ko ; html 6 ; JS 1 (gz) ; CSS 5 (gz) ; polices 375 ; images 723

## Pièges constatés

- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; la planche sort quand même en 4 colonnes de 480 px (1920 px de large).
- `shoot.mjs` a mis plus de 120 s (crawl de 2 pages) : lancé en arrière-plan, puis attendu par boucle bornée.
