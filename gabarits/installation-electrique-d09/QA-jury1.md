# QA jury 1 : installation-electrique-d09

Source : `gabarits/installation-electrique-d09/`, build `scripts/build-site.mjs` (succès, 15 pages), servi sur `dist/` port 4516 (serveur arrêté ensuite).

## Captures et planches

| Dossier | Page | Planche | Captures |
|---|---|---|---|
| `.shots-installation-electrique-d09-jury1/home/` | `/gabarits/installation-electrique-d09/` | `.shots-installation-electrique-d09-jury1/home/planche.png` | `d-*`, `h-*`, `k-*`, `m-*`, `r-*`, `report.json` |
| `.shots-installation-electrique-d09-jury1/gabarits-item/` | `/gabarits/installation-electrique-d09/conformite/` | `.shots-installation-electrique-d09-jury1/gabarits-item/planche.png` | idem |
| `.shots-installation-electrique-d09-jury1/404/` | `/__shoot-missing-page-*` (page 404 du site) | `.shots-installation-electrique-d09-jury1/404/planche.png` | idem |

Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites en 1920 px de large, 19 images chacune.

## Chiffres des report.json

### Accueil (`home`)

- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 328 ms (`img.objet`), CLS 0,001, débordement horizontal non, FPS scroll 59.
- Mobile (throttled) : LCP 1512 ms (`img.objet`), CLS 0, FPS scroll 54, débordement non.
- Hauteur : bureau 8508 px, mobile 9863 px.
- Débordements : aucun. Éléments cachés (GL) : aucun. Petites cibles tactiles : aucune.
- Mouvement réduit : `moving` false, texte caché 0.
- Clavier : 12 arrêts de tabulation, premier arrêt « Aller au contenu », `skipLinkFirst` false, focus invisible 0, focus non visible 0, piège non.
- Survol : 7 cibles ; `noHoverChange` : 1 (« Dyvelec », h-06) ; `colorOnly` : 5.
- axe : 0 violation, 0 sérieuse ; 69 contrastes « à vérifier ».

### Gabarit lot (`gabarits-item`, `/conformite/`)

- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 160 ms (`h1.titre-page`), CLS 0,001, débordement non, FPS scroll 60.
- Mobile (throttled) : LCP 1256 ms (`h1.titre-page`), CLS 0,001, FPS scroll 58, débordement non.
- Hauteur : bureau 2427 px, mobile 2929 px.
- Débordements : aucun. Éléments cachés : aucun. Petites cibles : aucune.
- Mouvement réduit : `moving` false, texte caché 0.
- Clavier : 12 arrêts (« Devis rénovation » apparaît deux fois dans la liste, « Appeler » en fin), focus invisible 0, focus non visible 0, piège non.
- Survol : 7 cibles ; `noHoverChange` : 1 (« Dyvelec », h-04) ; `colorOnly` : 4 ; h-03 (« 01 Tableau ») sans changement de pixels.
- axe : 0 violation, 0 sérieuse ; 10 contrastes « à vérifier ».

### Page 404 (`404`)

- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 52 ms (`p`), CLS 0. Mobile : LCP 272 ms, CLS 0. Débordement non.
- Petite cible : « la page d'accueil » 128x20 (bureau et mobile).
- axe : 1 violation sérieuse, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- Clavier : « la page d'accueil », « Réalisé par », puis sortie du document.

## Audit (`audit.mjs`)

- 0 FAIL, 4 WARN, 14 pages explorées.
- WARN : phrase répétée 2 fois « À partir de 55 € HTVA » sur `/gabarits/installation-electrique-d09/` ;
- WARN : même phrase répétée 2 fois sur `/gabarits/installation-electrique-d09/lots/tableau/` ;
- WARN : pas de `robots.txt` ;
- WARN : pas de `sitemap`.
- Page la plus lourde : `/gabarits/installation-electrique-d09/realisations/`, environ 2765 Ko (images 2689 Ko, polices 61 Ko).

Aucune modification de source.
