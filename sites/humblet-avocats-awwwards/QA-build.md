# QA build : humblet-avocats / awwwards (avocat-v1, passe build)

Build : `scripts/build-site.mjs sites/humblet-avocats-awwwards` OK (7 pages, `dist/humblet-avocats/awwwards/`).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`.
Incident : pendant la première passe de captures, le serveur 4502 s'est arrêté ; les pages `matieres/` et la page 404 ont échoué (ERR_CONNECTION_REFUSED). Elles ont été refaites en ciblé avec un serveur relancé (PID 19154, arrêté ensuite). Les chiffres ci-dessous viennent des passes finales.

## Page d'accueil `/humblet-avocats/awwwards/`

- Captures : `.shots-humblet-avocats-awwwards-build/home/` (d-*, h-*, k-*, m-*)
- Planche : `.shots-humblet-avocats-awwwards-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation sérieuse ; 1 point « contrast à revoir » (`contrastNeedsReview`)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 48 ms (`img.chaises__photo`) ; mobile 1280 ms (`img`)
- FPS (rendu logiciel, plancher) : bureau 60 ; mobile 60
- Débordement horizontal : non (bureau et mobile)
- Cibles tactiles < 24 px : bureau 1 (`X 12x32`) ; mobile 5 (`Faire connaissance avec` 249x22, `Venir à Saint-Servais` 156x22, `Venir à Bois-de-Villers` 167x22, `081/24.16.60` 101x22, `X` 11x32)
- Texte caché réduit : 0
- Clavier : 12 arrêts ; blocage : non ; focus visible absent : 0 ; focus invisible : 0 ; lien d'évitement en premier arrêt : non (indicateur `skipLinkFirst` = false ; premier arrêt rapporté « Aller au contenu »)
- Survol : 2 sans changement ; 1 changement de couleur seule
- Mouvement : hero stabilisé à 2386 ms ; mouvement sous réduction : non ; mouvement au repos : non

## Page `/humblet-avocats/awwwards/matieres/`

- Captures : `.shots-humblet-avocats-awwwards-build/humblet-avocats-item/` (d-*, m-*)
- Planche : `.shots-humblet-avocats-awwwards-build/humblet-avocats-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation sérieuse ; 1 point « contrast à revoir »
- CLS : bureau 0 ; mobile 0
- LCP : bureau 92 ms (`h1.display`) ; mobile 824 ms (`p.chapeau`)
- Débordement horizontal : non (bureau et mobile)
- Cibles tactiles < 24 px : bureau 1 (`X 12x32`) ; mobile 2 (liste non relevée)
- Clavier : 12 arrêts ; blocage : non ; focus visible absent : 0 ; focus invisible : 0 ; lien d'évitement en premier arrêt : non
- Survol : 5 cibles relevées (non dépouillé plus loin)

## Page 404 (`/humblet-avocats/awwwards/page-inexistante/`)

- Captures : `.shots-humblet-avocats-awwwards-build/404/` (d-*, m-*)
- Planche : `.shots-humblet-avocats-awwwards-build/404/planche.png`
- Erreurs console : 5, toutes « 404 Not Found » sur l'URL de test (une par contexte : bureau, clavier, survol, mobile, mouvement réduit) ; requêtes en échec : 5 (toutes 404, attendues pour une page inexistante)
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 44 ms ; mobile 248 ms
- Débordement horizontal : non (bureau et mobile)
- Cibles tactiles < 24 px : bureau 1 ; mobile 1
- Clavier : 3 arrêts ; blocage : non ; focus visible absent : 0 ; focus invisible : 0

## Audit (`audit.mjs`, http://127.0.0.1:4502/humblet-avocats/awwwards/)

- 6 pages explorées ; page la plus lourde ~282 KB (HTML 4, JS 61 gz, CSS 5 gz, polices 34, images 179)
- 0 FAIL, 3 WARN :
  - `/humblet-avocats/awwwards/rendez-vous/` : phrase répétée 2 fois, « Agenda en ligne Voir le plan »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

## Note sur les planches

`scripts/planche.py` lit les options `--colonnes` et `--largeur` par position ; les valeurs (4, 480) passent aussi pour des fichiers (ignorés, « ignoré 4 / 480 » dans le journal). Le rendu est correct : 1920 px de large, 4 colonnes de 480 px.
