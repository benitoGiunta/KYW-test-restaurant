# QA revue 2 — humblet-avocats / legacy

Faits seulement (build, captures, audit). Aucun fichier source modifié.

## Build

- `scripts/build-site.mjs sites/humblet-avocats-legacy` : exit 0, 12 pages construites, `dist/humblet-avocats/legacy/`.

## Captures et planches

Dossiers de captures (racine `/home/user/KYW-test-restaurant/`) :

| Page | Dossier | Planche |
|---|---|---|
| Accueil | `.shots-humblet-avocats-legacy-revue2/home/` | `.shots-humblet-avocats-legacy-revue2/home/planche.png` |
| Fiche cabinet (`/cabinet/`) | `.shots-humblet-avocats-legacy-revue2/humblet-avocats-item/` | `.shots-humblet-avocats-legacy-revue2/humblet-avocats-item/planche.png` |
| 404 | `.shots-humblet-avocats-legacy-revue2/404/` | `.shots-humblet-avocats-legacy-revue2/404/planche.png` |

- `shoot.mjs --crawl` n'a capturé que 3 pages (accueil, fiche cabinet, 404) ; l'audit a crawlé 11 pages. Les 8 autres pages (matières, honoraires, contact, rendez-vous, équipe, fiches avocats, mentions légales) n'ont pas de capture.
- Planches : la commande `planche.py` a reçu `--colonnes 4 --largeur 480` ; le script a signalé « ignoré 4 » et « ignoré 480 » et a produit des planches de 1920 px de large, 19 vignettes.

## Chiffres des report.json

| Page | Erreurs console | Requêtes en échec | Violations axe (serious) | CLS bureau / mobile | LCP bureau / mobile | Débordement horizontal | Cibles tactiles trop petites | Clavier |
|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 / 0 | 60 ms (img) / 876 ms (img) | non / non | 0 / 0 | 12 arrêts, pas de focus invisible, pas de blocage |
| Fiche cabinet | 0 | 0 | 0 | 0 / 0 | 68 ms (img) / 1204 ms (img) | non / non | 0 / 0 | 12 arrêts, pas de focus invisible, pas de blocage |
| 404 | 0 | 0 | 1 (`color-contrast`, 2 nœuds) | 0 / 0 | 36 ms (p) / 228 ms (p) | non / non | 1 bureau (`la page d'accueil` 128×20), 1 mobile (même lien) | 3 arrêts, focus sorti de la page en fin de tabulation |

- 404, violation `color-contrast` (serious) : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
- Accueil et fiche cabinet : 0 violation axe, 0 contraste à vérifier manuellement.
- Chaque page : fond WebGL non activé (`glOn: false`), aucun élément caché listé (`glHidden: []`).
- Fluidité défilement bureau : 60 fps, frame la plus lente 17 ms (accueil et fiche). Le rapport précise que ce chiffre est un plancher (rendu logiciel headless).
- Chargement mobile (`loadMs`) : accueil 864 ms, fiche 1185 ms, 404 417 ms. Mobile bridé en CPU 4x et 4G lente.
- Accueil : `h1` « Avocats à Saint-Servais, Namur ». Fiche : `h1` « Le cabinet ». 404 : `h1` « Page introuvable ».

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 25 WARN**.

FAIL : aucun.

WARN (25) :
- 22 WARN de métadonnées, « no canonical link » et « missing twitter:card » (2 par page) pour `/`, `/cabinet/`, `/equipe/`, `/matieres/`, `/honoraires/`, `/contact/`, `/rendez-vous/`, `/equipe/benedicte-humblet/`, `/equipe/gaylord-gabrielli/`, `/equipe/noemie-mura/`, `/mentions-legales/` (11 pages).
- 1 WARN de contenu : `/mentions-legales/`, phrase répétée 2 fois : « Photographies : Olivier Gilgean et Sophie Lex. »
- 2 WARN de site : « no robots.txt », « no sitemap ». Le build écrit pourtant `sitemap-index.xml` dans `dist/` (voir le journal de build).

Décompte : 22 + 1 + 2 = 25, conforme à la synthèse de l'audit. Le « 2 WARN par page » sur 11 pages donne 22 ; le journal ne contient que ces lignes.

## Pour la suite

- Contraste du pied de page sur la page 404 (`#6b787d` sur `#fbfaf8`, 4,36:1).
- Lien « la page d'accueil » de la 404 trop petit (128×20 px) sur bureau et mobile.
- Captures à compléter pour les 8 pages non capturées.
