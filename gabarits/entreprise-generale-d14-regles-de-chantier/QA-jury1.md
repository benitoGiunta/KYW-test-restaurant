# QA jury 1 : entreprise-generale-d14-regles-de-chantier

Build : `scripts/q.sh entreprise-generale-d14-regles-de-chantier-jury1-build` : exit 0 (5 pages construites). Journal : `.logs/entreprise-generale-d14-regles-de-chantier-jury1-build.log`.
Serveur local : port 4526 (arrêté après les captures).

## Captures et planches

Dossier : `.shots-entreprise-generale-d14-regles-de-chantier-jury1/`

| Page | Dossier | Planche | Rapport |
|---|---|---|---|
| Accueil `/` | `home/` | `home/planche.png` | `home/report.json` |
| Chantiers `/chantiers/` | `gabarits-item/` | `gabarits-item/planche.png` | `gabarits-item/report.json` |
| 404 (`/__shoot-missing-page-*`) | `404/` | `404/planche.png` | `404/report.json` |

Résumé de capture : `.shots-entreprise-generale-d14-regles-de-chantier-jury1/summary.json`. Les planches ont été produites avec 19 images chacune (1920 x 5280).

## Chiffres par page

### Accueil (`home`)
- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 136 ms (`h1.affiche__titre`), CLS 0, débordement horizontal non, éléments cachés 0, petites cibles 0, FPS défilement 60 (pire trame 17 ms).
- Mobile (throttlé) : LCP 1084 ms (`span`), CLS 0, débordement horizontal non, éléments cachés 0, petites cibles 0, FPS défilement 60 (pire trame 17 ms).
- Axe : 0 violation (0 grave), 71 contrastes à vérifier manuellement.
- Clavier : arrêts de focus relevés (premier arrêt : « Aller au contenu »), aucun focus non visible, aucun focus piégé.
- Survol : 3 cibles relevées, changements de couleur ou de soulignement.

### Chantiers (`gabarits-item`)
- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 116 ms (`h1.titre`), CLS 0, débordement horizontal non, éléments cachés 0, petites cibles 0, FPS défilement 60 (pire trame 17 ms).
- Mobile (throttlé) : LCP 996 ms (`img`), CLS 0, débordement horizontal non, éléments cachés 0, petites cibles 0, FPS défilement 60 (pire trame 33 ms).
- Axe : 0 violation (0 grave), 44 contrastes à vérifier manuellement.
- Clavier : arrêts de focus relevés, dont les résumés « Autres photos » ; aucun focus non visible, aucun focus piégé.

### 404
- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 80 ms (`p`), CLS 0, débordement horizontal non, éléments cachés 0, petites cibles 1 (« la page d'accueil », 128 x 20), FPS défilement 61 (pire trame 17 ms).
- Mobile (throttlé) : LCP 264 ms (`p`), CLS 0, débordement horizontal non, éléments cachés 0, petites cibles 1 (même lien), FPS défilement 61 (pire trame 17 ms).
- Axe : 1 violation grave `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis).
- Clavier : arrêts « la page d'accueil », « Réalisé par », puis sortie du document ; aucun focus non visible.

## Audit (`audit.mjs`)
- Journal : `.logs/entreprise-generale-d14-regles-de-chantier-jury1-audit.log`.
- Résultat : 0 FAIL, 2 WARN.
- WARN : « no robots.txt » ; « no sitemap ».
- Crawl : 4 pages. Page la plus lourde : `/chantiers/` (~1496 KB ; 4 HTML, 5 JS gz, 5 CSS gz, 52 polices, 1431 images).

## Notes de méthode
- La commande `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (avertissements « ignoré » dans les journaux `.logs/planche-entreprise-generale-d14-regles-de-chantier-*.log`). Les planches ont été produites malgré cela.
- Les FPS bureau tournent sur GPU logiciel headless (valeur plancher).
