# QA build : les-grignoux-legacy (faits, sans analyse de design)

Build : `node scripts/build-site.mjs sites/les-grignoux-legacy` : exit 0, 5 pages, sitemap créé. Journal : `.logs/les-grignoux-legacy-build-build.log`.
Serveur de contrôle : `dist` sur 127.0.0.1:4503, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/les-grignoux/legacy/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-build/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-build/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-build/les-grignoux-item/` (36 fichiers) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-build/les-grignoux-item/planche.png` |
| Page 404 (sonde) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-build/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-build/404/planche.png` |

Pages non capturées : `/pratique/` et `/autres-brasseries/` (présentes dans le crawl de l'audit, absentes des captures : le shoot n'en a produit que 3 dossiers).

Remarque outil : `scripts/planche.py` lit `--colonnes` et `--largeur` de façon décalée (les valeurs `4` et `480` sont traitées comme des images, avertissements « ignoré »). Les planches ont tout de même été produites (1920 px de large, 19 images chacune).

## Chiffres des report.json

### Accueil (`home`)
- Erreurs console : 1 (`pageerror` : « Transition was aborted because of invalid state. ViewTransition opt-in disabled », desktop).
- Requêtes en échec : 0.
- Axe : 2 violations sérieuses (`color-contrast`, `label-content-name-mismatch`) ; contrastNeedsReview : 0.
- CLS desktop 0,002 ; LCP desktop 64 ms (élément : img).
- LCP mobile 884 ms (élément : h1) ; CLS mobile 0.
- Débordement horizontal : aucun (desktop et mobile).
- Éléments cachés (offenders) : 0 desktop, 0 mobile.
- Cibles tactiles petites : desktop 3 (dont « Trougnouf, CC BY 4.0, Wikimedia Commons » 211x17, « +32 4 222 27 78 » 114x17, « contact@grignoux.be » 153x17) ; mobile 1 (« Brasserie Sauvenière » 214x20).
- Clavier : aucun focus invisible, aucun focus sans indicateur visible, skip link non premier, pas de piège.

### Carte (`les-grignoux-item`, URL `/carte/`)
- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 1 violation sérieuse (`label-content-name-mismatch`).
- CLS desktop 0,005 ; LCP desktop 52 ms (p).
- LCP mobile 764 ms (p) ; CLS mobile 0.
- Débordement horizontal : aucun. Éléments cachés : 0 / 0.
- Cibles petites : desktop 1 (« W.carter, CC0, Wikimedia » 173x17) ; mobile 1 (« Brasserie Sauvenière » 214x20).
- Clavier : aucun focus invisible ni sans indicateur ; pas de piège.

### 404 (sonde `/__shoot-missing-page-*`)
- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 1 violation sérieuse (`color-contrast`).
- CLS desktop 0 ; LCP desktop 28 ms (p). LCP mobile 216 ms (p) ; CLS mobile 0.
- Débordement : aucun. Éléments cachés : 0 / 0.
- Cibles petites : 1 (« la page d'accueil » 128x20) desktop et mobile.
- Hover : 2 cibles sans changement au survol (« la page d'accueil », « Réalisé par »).
- Clavier : aucun focus invisible ni sans indicateur.

Notes du rapport : FPS desktop mesurés sur GPU logiciel headless (plancher, non représentatif) ; mesures mobile à 4x de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`)
- Crawl : 4 pages (`/`, `/carte/`, `/pratique/`, `/autres-brasseries/`). Poids de la page la plus lourde : environ 470 Ko.
- Résultat : **0 FAIL, 10 WARN**. Journal : `.logs/les-grignoux-legacy-build-audit.log`.
- WARN :
  - `missing og:image` sur les 4 pages ;
  - `missing twitter:card` sur les 4 pages ;
  - `no robots.txt` (site) ;
  - `no sitemap` (site ; le build a pourtant écrit `sitemap-index.xml` dans `sites/les-grignoux-legacy/dist`).

## Journaux
- `.logs/les-grignoux-legacy-build-build.log`
- `.logs/les-grignoux-legacy-build-shoot.log`
- `.logs/les-grignoux-legacy-build-audit.log`
- `.logs/les-grignoux-legacy-build-planche-{home,les-grignoux-item,404}.log`
- `.logs/serve-legacy.log`
