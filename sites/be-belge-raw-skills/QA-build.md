# QA build : be-belge / raw-skills

Build : `pnpm build:site sites/be-belge-raw-skills` via `scripts/build-site.mjs`, sortie `dist/be-belge/raw-skills/`, exit 0, 5 pages construites (journal `.logs/be-belge-raw-skills-build-build.log`).

Serveur de test : `serve.mjs dist --port 4504`, arrêté après les captures.

Captures : `.shots-be-belge-raw-skills-build/` (crawl `--crawl --nav`). Journal : `.logs/be-belge-raw-skills-build-shoot.log`.
Audit : `.logs/be-belge-raw-skills-build-audit.log` (4 pages crawlées, contre 3 pages capturées : `maison/` est présente dans l'audit mais n'a pas de dossier de captures).

## Pages

### Accueil (`/be-belge/raw-skills/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-build/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-build/home/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation · 1 `color-contrast` sérieuse absente (voir ci-dessous) · 21 `contrastNeedsReview`
- CLS : bureau 0 · mobile 0
- LCP : bureau 116 ms · mobile 1020 ms (élément `img.photo`)
- Débordement horizontal : aucun (bureau et mobile)
- Éléments cachés (`smallTargets`) : bureau 0 · mobile 1 (`Be Belge… et d’ailleurs`, 160×20)
- Clavier : 0 focus non visible, 0 focus invisible, pas bloqué, pas de lien d'évitement en premier (`skipLinkFirst: false`)
- Réduction de mouvement : 1 texte caché, pas de mouvement
- Survol : le bouton principal « Réserver une table » change de `transform` au survol
- FPS défilement : 60 bureau, 61 mobile (pire frame 17 ms ; headless, logiciel)

### Carte (`/be-belge/raw-skills/carte/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-build/be-belge-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-build/be-belge-item/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation · 0 violation sérieuse · 47 `contrastNeedsReview`
- CLS : bureau 0 · mobile 0
- LCP : bureau 68 ms · mobile 896 ms (élément `img.photo`)
- Débordement horizontal : aucun
- Éléments cachés : bureau 0 · mobile 1 (`Be Belge… et d’ailleurs`, 160×20)
- Clavier : 0 focus non visible, 0 focus invisible, pas bloqué, pas de lien d'évitement en premier
- Réduction de mouvement : 0 texte caché, pas de mouvement
- FPS défilement : 60 bureau, 61 mobile

### Page 404 (`/__shoot-missing-page-…`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-build/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-be-belge-raw-skills-build/404/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 1 violation sérieuse `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 exigés) · 0 `contrastNeedsReview`
- CLS : bureau 0 · mobile 0
- LCP : bureau 28 ms · mobile 212 ms (élément `p`)
- Débordement horizontal : aucun
- Éléments cachés : bureau 1 et mobile 1 (« la page d'accueil », 128×20)
- Clavier : 0 focus non visible, 0 focus invisible, pas bloqué ; le focus quitte la page après le dernier arrêt (`body: focus left the page`)
- FPS défilement : 60 bureau, 60 mobile

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 10 WARN**.

WARN :
1. `/be-belge/raw-skills/` : `twitter:card` absent
2. `/be-belge/raw-skills/carte/` : description de 183 caractères (cible 50-160)
3. `/be-belge/raw-skills/carte/` : `twitter:card` absent
4. `/be-belge/raw-skills/maison/` : description de 177 caractères (cible 50-160)
5. `/be-belge/raw-skills/maison/` : `twitter:card` absent
6. `/be-belge/raw-skills/infos/` : titre de 78 caractères (max 70)
7. `/be-belge/raw-skills/infos/` : `twitter:card` absent
8. `/be-belge/raw-skills/infos/` : 7 tirets em/en dans le texte visible
9. site : pas de `robots.txt` (le fichier existe pourtant dans `dist/be-belge/raw-skills/robots.txt`, l'audit ne le trouve pas à la racine testée)
10. site : pas de `sitemap` (le fichier `sitemap-index.xml` est créé par le build dans `sites/be-belge-raw-skills/dist`)

## Notes de méthode
- Les FPS bureau sont mesurés en headless sur GPU logiciel : plancher, pas mesure matérielle. Le mobile est à 4× de ralentissement CPU et 4G lente.
- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` ne sont pas reconnues (les valeurs `4` et `480` sont signalées « ignoré »), mais les planches sortent quand même en 1920 px de large, soit 4 × 480 ; 19 images par planche.
