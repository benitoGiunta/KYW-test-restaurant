# QA final — entreprise-generale-d15-maison-par-maison

Build : `node scripts/build-site.mjs gabarits/entreprise-generale-d15-maison-par-maison` : exit 0, 13 pages (journal `.logs/entreprise-generale-d15-maison-par-maison-final-build.log`).
Serveur : `dist` sur `http://127.0.0.1:4528/`, base `/gabarits/entreprise-generale-d15-maison-par-maison/`. Serveur arrêté après la passe (PID 30637).
Captures : `.shots-entreprise-generale-d15-maison-par-maison-final/`.
Audit du site : `node .claude/skills/awwwards/scripts/audit.mjs` : 0 FAIL, 2 WARN (`no robots.txt`, `no sitemap`). 12 pages crawlées, page la plus lourde ~1294 KB.

## Accueil : `/gabarits/entreprise-generale-d15-maison-par-maison/`

- Captures : `.shots-entreprise-generale-d15-maison-par-maison-final/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-final/home/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0 ; mobile 0
- LCP : desktop 120 ms (img) ; mobile 1616 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés (hiddenText / glHidden) : 0 / aucun
- Cibles tactiles petites : aucune
- Clavier : 12 arrêts de tabulation, pas de focus invisible, pas de piège, lien d'évitement absent en premier (`skipLinkFirst: false`)
- Survol : 8 cibles, toutes réagissent (7 par déplacement/transformation, 2 par pixels sans propriété CSS changée, `h-04` et `h-08`) ; aucune sans changement
- Mouvement réduit : écran immobile à 1,5 s
- Défilement : 60 fps, pire trame 17 ms (desktop et mobile)
- Titre : « Entreprise Depasse | Entreprise générale à Malonne (Namur) »

## Les numéros : `/gabarits/entreprise-generale-d15-maison-par-maison/numeros/`

- Captures : `.shots-entreprise-generale-d15-maison-par-maison-final/gabarits-item/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-final/gabarits-item/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0 ; mobile 0
- LCP : desktop 100 ms (img) ; mobile 1224 ms (p.lead)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0
- Cibles tactiles petites : aucune
- Clavier : 12 arrêts, pas de focus invisible, pas de piège
- Survol : 7 cibles, toutes réagissent ; aucune sans changement
- Mouvement réduit : écran immobile
- Défilement : 60 fps, pire trame 17 ms (desktop et mobile)
- Titre : « Les numéros | Entreprise Depasse »

## Page 404 (sondée par `shoot.mjs --crawl`, URL `/__shoot-missing-page-…`)

- Captures : `.shots-entreprise-generale-d15-maison-par-maison-final/404/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-final/404/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 120 ms (p) ; mobile 208 ms (p)
- Débordement horizontal : non
- Cibles tactiles petites : « la page d'accueil » 128x20 (desktop et mobile)
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») puis sortie du document ; pas de focus invisible
- Survol : `h-01` et `h-02` sans changement
- Titre : « Page introuvable · KYW »

## Lignes FAIL de l'audit

Aucune.

## Nombre de WARN de l'audit

2 (`no robots.txt`, `no sitemap`).

## Remarques de mesure (rapport du script)

- Les FPS desktop tournent en headless sur GPU logiciel ; valeurs à lire comme plancher.
- Les mesures mobiles sont faites à 4x de ralentissement CPU, slow 4G.
- Aucune modification de source.
