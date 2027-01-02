# QA revue 2 : diabolo-events / raw-skills

Faits extraits des report.json (build, capture, audit). Serveur local port 4504, arrêté après usage.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/diabolo-events/raw-skills/`) | /home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue2/home/ | /home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue2/home/planche.png |
| Carte (`/carte/`) | /home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue2/diabolo-events-item/ | /home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue2/diabolo-events-item/planche.png |
| Page 404 (URL inexistante, capture volontaire) | /home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue2/404/ | /home/user/KYW-test-restaurant/.shots-diabolo-events-raw-skills-revue2/404/planche.png |

Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sont produites en 1920 px de large, 19 images chacune.

## Chiffres par page (desktop / mobile)

| Page | Erreurs console | Requêtes en échec | Axe (violations / serious) | CLS desk / mob | LCP desk / mob (ms) | Débordement X | Éléments cachés (offenders / smallTargets / glHidden) | Clavier |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 (50 contrastNeedsReview) | 0 / 0 | 104 / 1016 | non / non | 0 / 0 / 0 (desk) ; 0 / 0 / 0 (mob) | 12 arrêts, pas de focus invisible, pas de piège, skip link non premier arrêt |
| Carte | 1 (pageerror desk : « Transition was aborted because of invalid state. ViewTransition opt-in disabled ») | 0 | 0 / 0 (42 contrastNeedsReview) | 0 / 0 | 68 / 744 | non / non | 0 / 0 / 0 (desk) ; 0 / 0 / 0 (mob) | 12 arrêts, pas de focus invisible, pas de piège, skip link non premier arrêt |
| 404 | 0 | 0 | 1 / 1 : color-contrast, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8 = 4,36:1 (seuil 4,5:1) | 0 / 0 | 28 / 220 | non / non | 0 / 1 smallTarget / 0 (desk) ; 0 / 1 / 0 (mob) | 3 arrêts ; « focus left the page » ; pas de focus invisible |

Autres mesures (accueil) : FPS scroll desktop 61 (pire frame 17 ms, logiciel GPU headless) ; FPS scroll mobile 60 (pire frame 17 ms) ; mobile throttlé, 4x CPU, 4G lent. Réduction de mouvement : 0 texte caché, pas de mouvement. Poids page la plus lourde : ~410 KB (images 364 KB).

## Audit (audit.mjs)

- 0 FAIL, 4 WARN.
- WARN `/diabolo-events/raw-skills/` : 3 tirets em/en dans le texte visible.
- WARN `/diabolo-events/raw-skills/carte/` : 3 tirets em/en dans le texte visible.
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le build déclare pourtant `sitemap-index.xml` dans dist ; à vérifier sur le serveur de test).
- 4 pages crawlées ; page la plus lourde ~410 KB.

## Build et capture

- Build : exit 0, 5 pages construites en 974 ms, sortie dans `dist/diabolo-events/raw-skills/`.
- Capture (shoot --crawl --nav) : 3 pages capturées, exit 0 ; la page 404 est une capture de URL volontairement absente.
