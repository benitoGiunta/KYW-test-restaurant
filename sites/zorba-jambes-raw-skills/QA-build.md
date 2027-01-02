# QA build : zorba-jambes / raw-skills

Passe : build · Phase : test · Serveur local : http://127.0.0.1:4504/zorba-jambes/raw-skills/ (arrêté après usage)

## Build
- `scripts/build-site.mjs sites/zorba-jambes-raw-skills` : exit 0, 5 pages construites, sortie `dist/zorba-jambes/raw-skills/`.
- Journal : `.logs/zorba-jambes-raw-skills-build-build.log`.

## Pages capturées
Dossier de captures : `.shots-zorba-jambes-raw-skills-build/<page>/` (report.json et PNG par page).

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil | `.shots-zorba-jambes-raw-skills-build/home/` | `.shots-zorba-jambes-raw-skills-build/home/planche.png` |
| Carte (`/carte/`) | `.shots-zorba-jambes-raw-skills-build/zorba-jambes-item/` | `.shots-zorba-jambes-raw-skills-build/zorba-jambes-item/planche.png` |
| 404 (URL inexistante, sondée par le crawl) | `.shots-zorba-jambes-raw-skills-build/404/` | `.shots-zorba-jambes-raw-skills-build/404/planche.png` |

Note planche : `scripts/planche.py` ne lit pas correctement `--colonnes`/`--largeur` (ils sont pris pour des images, avertissements « ignoré 4 » et « ignoré 480 »). Les planches sont produites en 1920 px de large (4 colonnes × 480 px), donc le résultat est utilisable.

## Chiffres (summary.json et report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (color-contrast x2) |
| Axe : contraste à vérifier | 6 | 16 | non renseigné |
| CLS desktop | 0 | 0 | 0 |
| LCP desktop (ms) | 80 (img) | 92 (h1#titre) | 32 (p) |
| CLS mobile | 0 | 0 | 0 |
| LCP mobile (ms, 4x CPU, 4G lent) | 1036 (img) | 1060 (img) | 216 (p) |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles petites | 1 (« LE ZORBA, ACCUEIL » 128x16, mobile 107x14) | 1 | 1 |
| Éléments cachés contenant du texte (reduced) | 0 | 0 | 0 |
| Mouvement en réduction de mouvement | non | non | non |
| Focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué (clavier) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Hover sans changement | 0 | 0 | 2 |
| Contraste seul pour information | 0 | 1 | 0 |
| FPS scroll desktop / mobile | 60 / 61 | 60 / 60 | 60 / 61 |

Détail des violations :
- 404 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, ratio 4,36:1 (minimum 4,5:1).

Clavier (accueil) : 12 arrêts de tabulation, dont « Aller au contenu » en premier ; `skipLinkFirst` est à faux parce que le premier arrêt est bien ce lien, donc à vérifier dans le rapport si le critère est inversé.

## Audit (`audit.mjs`)
- Résultat : 0 FAIL, 3 WARN.
- WARN `/zorba-jambes/raw-skills/` : meta description de 173 caractères (cible 50 à 160).
- WARN `site` : pas de robots.txt.
- WARN `site` : pas de sitemap (le build crée pourtant `sitemap-index.xml` dans `dist`, à vérifier côté audit).
- Poids de la page la plus lourde : `/zorba-jambes/raw-skills/carte/`, environ 571 Ko (HTML 8, JS 1 gz, CSS 6 gz, polices 55, images 502).
- Journal : `.logs/zorba-jambes-raw-skills-build-audit.log`.

## Journaux
- `.logs/zorba-jambes-raw-skills-build-shoot.log`, `.logs/zorba-jambes-raw-skills-build-audit.log`, `.logs/serve-raw-skills.log`.
