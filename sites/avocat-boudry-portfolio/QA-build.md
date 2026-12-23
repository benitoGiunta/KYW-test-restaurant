# QA build : avocat-boudry-portfolio (avocat-v1)

Faits uniquement, extraits des `report.json` et de l'audit. Serveur local `dist/` sur http://127.0.0.1:4501/avocat-boudry/portfolio/ (arrêté après la passe).

Build : `scripts/build-site.mjs sites/avocat-boudry-portfolio` exit 0, 12 pages, sortie `dist/avocat-boudry/portfolio/`.

Captures : `.shots-avocat-boudry-portfolio-build/<page>/` (3 dossiers : `home`, `avocat-boudry-item`, `404`). Planches : `.shots-avocat-boudry-portfolio-build/<page>/planche.png` (1920 px de large, 19 images chacune).

## Par page

| Page | Dossier captures | Planche |
|---|---|---|
| home (`/avocat-boudry/portfolio/`) | `.shots-avocat-boudry-portfolio-build/home/` | `.shots-avocat-boudry-portfolio-build/home/planche.png` |
| item (`/avocat-boudry/portfolio/matieres/`) | `.shots-avocat-boudry-portfolio-build/avocat-boudry-item/` | `.shots-avocat-boudry-portfolio-build/avocat-boudry-item/planche.png` |
| 404 (URL inexistante) | `.shots-avocat-boudry-portfolio-build/404/` | `.shots-avocat-boudry-portfolio-build/404/planche.png` |

### home

- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 144 ms (élément h1), CLS 0, débordement horizontal non, hauteur 7750 px, éléments cachés (WebGL) 0, cibles tactiles petites 8 (ex. `§ 1`, 17x22 px)
- Mobile (ralenti) : LCP 1144 ms (élément p), CLS 0, débordement horizontal non, hauteur 9598 px, cibles petites 0
- Axe : 0 violation
- Clavier : 12 arrêts de focus, lien d'évitement en premier non, focus invisible 0, focus bloqué non
- Survol : 8 cibles, 0 sans changement, 1 changement de couleur seul (`h-07 a "Urbanisme, construction, immobilier et b"`), 0 recouvert
- Mouvement réduit : texte caché 0, animation active non
- Contraste : 204 nœuds à vérifier manuellement (`contrastNeedsReview`)

### avocat-boudry-item (`/matieres/`)

- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 76 ms, CLS 0, débordement non, hauteur 1351 px, cibles petites 0
- Mobile (ralenti) : LCP 1040 ms, CLS 0, débordement non, hauteur 1686 px, cibles petites 0
- Axe : 0 violation
- Clavier : 12 arrêts, lien d'évitement en premier non, focus invisible 0, focus bloqué non
- Survol : 7 cibles, 1 sans changement (`h-04 a "Matières"`), 0 changement de couleur seul
- Contraste : 37 nœuds à vérifier manuellement

### 404

- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 24 ms, CLS 0, débordement non, hauteur 900 px, cibles petites 1 (`la page d'accueil` 128x20 px)
- Mobile (ralenti) : LCP 220 ms, CLS 0, débordement non, hauteur 844 px, cibles petites 1
- Axe : 1 violation, sévérité serious : `color-contrast` (2 nœuds) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- Clavier : 3 arrêts, lien d'évitement en premier non, focus invisible 0, focus bloqué non
- Survol : 2 cibles, 2 sans changement
- Contraste : 0 à vérifier

## Audit (`audit.mjs`, 11 pages explorées)

- Résultat : 0 FAIL, 7 WARN
- WARN :
  - `/avocat-boudry/portfolio/` : phrase répétée 3x « Sur rendez-vous, rendez-vous le samedi proposés. »
  - `/avocat-boudry/portfolio/` : phrase répétée 7x « § 1 § 2 § 3 § 4 § 5 § 6 § 7 »
  - `/avocat-boudry/portfolio/avocat/` : phrase répétée 2x « Sur rendez-vous, rendez-vous le samedi proposés. »
  - `/avocat-boudry/portfolio/contact/` : phrase répétée 2x (même phrase)
  - `/avocat-boudry/portfolio/ouvrir-un-dossier/` : phrase répétée 2x (même phrase)
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Page la plus lourde : `/avocat-boudry/portfolio/`, environ 241 Ko (HTML 7, JS 7 gz, CSS 6 gz, polices 142, images 78)

## Limites

- Les FPS desktop sont mesurés en headless (GPU logiciel) : plancher, pas mesure réelle.
- `scripts/planche.py` lit les options `--colonnes` et `--largeur` par paires : les valeurs `4` et `480` sont signalées « ignoré » dans le journal, mais la planche est bien générée en 4 colonnes de 480 px (1920 px).
- Le shoot a capturé 3 pages (home, `/matieres/`, 404). Les 11 pages du crawl n'ont été captées que par l'audit (pas de captures pour `/avocat/`, `/contact/`, `/honoraires/`, etc.).
