# QA build : grains-de-folie-legacy

Faits extraits des `report.json` et de l'audit. Aucun jugement de design.
Serveur local : `dist/` servi sur http://127.0.0.1:4503 (arrêté après les captures).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/grains-de-folie/legacy/` | `.shots-grains-de-folie-legacy-build/home/` | `.shots-grains-de-folie-legacy-build/home/planche.png` |
| Page 404 (`__shoot-missing-page-…`) | `.shots-grains-de-folie-legacy-build/404/` | `.shots-grains-de-folie-legacy-build/404/planche.png` |
| Gabarit page intérieure (`/a-propos/`) | `.shots-grains-de-folie-legacy-build/grains-de-folie-item/` | `.shots-grains-de-folie-legacy-build/grains-de-folie-item/planche.png` |

L'audit a crawlé 7 pages ; la capture ne couvre que les 3 gabarits ci-dessus.

## Chiffres par page

### Accueil (`home`)
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation (13 contrastes « à vérifier »)
- CLS : desktop 0,297 ; mobile 0,243
- LCP : desktop 672 ms (élément `span.fit`) ; mobile 748 ms (élément `img`)
- Débordement horizontal : aucun (desktop et mobile)
- Cibles tactiles petites : desktop 2 (téléphone 102x22, e-mail 143x22) ; mobile 1 (« GRAINS DE FOLIE » 207x20)
- Éléments cachés (WebGL) : aucun
- Clavier : 12 arrêts ; pas de focus invisible, pas de focus bloqué
- FPS défilement : desktop 61 ; mobile 61

### 404 (`404`)
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 1 violation sérieuse, `color-contrast` sur 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- Titre de la page : « Page introuvable · KYW »
- CLS : desktop 0 ; mobile 0
- LCP : desktop 36 ms ; mobile 216 ms
- Débordement horizontal : aucun
- Cibles tactiles petites : desktop 1
- Clavier : 2 arrêts puis sortie du document ; pas de focus invisible
- FPS défilement : desktop 60 ; mobile 60

### Gabarit intérieur (`grains-de-folie-item`, capture de `/a-propos/`)
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation (13 contrastes « à vérifier »)
- CLS : desktop 0,072 ; mobile 0,114
- LCP : desktop 476 ms (élément `img`) ; mobile 716 ms (élément `p`)
- Débordement horizontal : aucun (desktop et mobile)
- Cibles tactiles petites : desktop 2 (téléphone, e-mail)
- Clavier : 12 arrêts ; pas de focus invisible, pas de focus bloqué
- FPS défilement : desktop 60 ; mobile 61

## Audit (`audit.mjs`)

Lignes FAIL :
- `FAIL  /grains-de-folie/legacy/devis/'%20+%20telHref%20+%20'  HTTP 404 for an internal link`

Nombre de WARN : 73

Résumé de l'audit : 7 pages crawlées ; page la plus lourde `/grains-de-folie/legacy/formules/` (~889 KB ; 310 KB de polices, 568 KB d'images).

## Notes
- La planche `planche.py` n'a pas reçu `--colonnes` ni `--largeur` (le script lit les options par paires et ignore ces valeurs) : planches générées avec sa disposition par défaut, 1920 px de large, 19 vignettes chacune.
- Les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle), d'après les notes du rapport.
