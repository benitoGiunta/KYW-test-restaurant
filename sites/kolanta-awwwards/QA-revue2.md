# QA revue 2 : kolanta / awwwards (faits seulement)

Statut : **incomplet**. Build OK. Page `home` capturée et chiffrée. Page `carte` (kolanta-item) : capture échouée (ERR_CONNECTION_REFUSED : le serveur 4502 avait été arrêté par ma commande `kill` avant la fin des captures ; 37 fichiers partiels, pas de report.json). Audit exécuté après l'arrêt du serveur : résultats non valides (0 page explorée, 2 FAIL liés à l'arrêt du serveur).

## Build
- `scripts/q.sh kolanta-awwwards-revue2-build` : exit 0, 5 pages, `dist/kolanta/awwwards/`.

## Page home (`/kolanta/awwwards/`)
- Captures : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue2/home/` (report.json, d-*, m-*, h-*, k-*, r-*)
- Planche : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue2/home/planche.png` (19 images ; les options `--colonnes`/`--largeur` ont été lues comme fichiers, sans effet sur la sortie, avertissement sans conséquence)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 0 serious ; 22 contrastNeedsReview (à revoir)
- LCP : desktop 88 ms (h1.display) ; mobile 1964 ms (img)
- CLS : desktop 0 ; mobile 0
- Scroll FPS : desktop 60 (worst frame 17 ms) ; mobile 59 (worst frame 50 ms)
- Débordement horizontal : aucun (desktop et mobile)
- Cibles tactiles petites : 0 (desktop et mobile) ; éléments hors cadre (offenders) : 0
- Clavier : aucun focus invisible, aucun noVisibleFocus, lien d'évitement en premier : non (`skipLinkFirst: false`), aucun piège (`stuck: false`). Arrêts de focus : 12, dont « Aller au contenu » en premier.
- Survol : 1 cas `colorOnly` (h-04, carte Pad thaï)
- Mouvement réduit : 0 texte caché, `moving: false`
- Réglages : `glOn` false (desktop et mobile)

## Page carte (`/kolanta/awwwards/carte/`, kolanta-item)
- Captures : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue2/kolanta-item/` (17 à 36 fichiers au moment de l'arrêt : d-00 à d-07, d-90 à d-92, k-01 à k-04 présents selon l'avancement)
- Planche : non produite (pas de report.json, et le dossier est incomplet)
- Capture : `shootFailed` (ERR_CONNECTION_REFUSED) ; chiffres non disponibles

## Audit (audit.mjs)
- Exécuté serveur arrêté : « 0 pages crawled », 2 FAIL (`start page ... did not load as HTML`, `HTTP fetch failed for an internal link`), 0 WARN. Ces FAIL sont un artefact d'arrêt du serveur, pas un constat sur le site. À relancer.

## Reste à faire
- Ne pas arrêter le serveur avant la fin de la capture (ordre fautif dans cette passe).
- Relancer le serveur (`node .claude/skills/awwwards/scripts/serve.mjs dist --port 4502`) puis la capture `kolanta-item` seule (`shoot.mjs http://127.0.0.1:4502/kolanta/awwwards/carte/ --out .shots-kolanta-awwwards-revue2/kolanta-item`), puis `audit.mjs`, puis la planche de `kolanta-item`.
