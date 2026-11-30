# QA revue 1 — cote-meuse / legacy (captures)

Build : `scripts/build-site.mjs sites/cote-meuse-legacy` exit 0, 8 pages construites, sortie `dist/cote-meuse/legacy/`.
Serveur local : `serve.mjs dist --port 4503` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/cote-meuse/legacy/`) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue1/home/planche.png` |
| carte (item) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue1/cote-meuse-item/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue1/cote-meuse-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-legacy-revue1/404/planche.png` |

Remarque : `shoot.mjs --crawl` n'a produit que 3 dossiers de page (accueil, carte, 404). L'audit a crawlé 7 pages (dont contact, réservations, groupe-event-traiteur, terrasse-et-interieur) qui n'ont pas de dossier de captures.
Remarque outil : `scripts/planche.py` traite `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont produites quand même, 1920 x 5280 px, 19 images chacune.

## Chiffres des report.json

| Page | Erreurs console | Requêtes en échec | Axe (violations) | CLS bureau / mobile | LCP bureau / mobile (ms) | Débordement X bureau / mobile | Éléments hors écran (offenders) bureau / mobile | Cibles petites bureau | Texte caché |
|---|---|---|---|---|---|---|---|---|---|
| accueil | 0 | 0 | 0 | 0,014 / 0,002 | 488 / 792 | non / non | 0 / 0 | 5 | 0 |
| carte (item) | 0 | 0 | 0 | 0,003 / 0,031 | 396 / 796 | non / non | 0 / 0 | 4 | 0 |
| 404 | 0 | 0 | 1 serious : color-contrast, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) | 0 / non mesuré dans l'extrait | 40 / 244 | non / non | 0 / 0 | 1 | 0 |

Clavier (toutes pages) : lien d'évitement en premier focus absent (`skipLinkFirst` = false) ; aucun focus invisible (`noVisibleFocus` et `invisibleFocus` vides).
Survol (`noHoverChange`) : accueil 3 liens sans changement (« Toute la carte », « Côté Meuse Restaurant sur le BelRive », « Accueil ») ; carte 3 liens (« Côté Meuse Restaurant sur le BelRive », « 081/61 57 95 », « info@cotemeuse.com ») ; 404 2 liens (« la page d'accueil », « Réalisé par »).
Mouvement : `hero settled` 2146 ms sur la page capturée ; FPS 60 bureau et mobile.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 38 WARN**.
- Les 20 dernières lignes affichées sont toutes des avertissements de police : `ttf/otf font shipped` (au lieu de woff2) sur carte, groupe-event-traiteur, contact, réservations, et `fonts 376 KB (fewer weights, variable font, subset)` sur terrasse-et-interieur, groupe-event-traiteur, contact, réservations.
- Page la plus lourde : `/cote-meuse/legacy/terrasse-et-interieur/`, ~1043 KB (html 4, JS 1 gz, CSS 5 gz, fonts 376, images 658).
- Le journal complet (38 WARN) est dans `/home/user/KYW-test-restaurant/.logs/cote-meuse-legacy-revue1-audit.log`.

## Lignes FAIL

Aucune.
