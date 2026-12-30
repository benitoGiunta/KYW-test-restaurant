# QA build : chez-rouge / raw-skills (passe build, phase test)

Source : `dist/chez-rouge/raw-skills/`, servi en local sur le port 4504 (serveur arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-build/<page>/`. Planches : `.../<page>/planche.png`.

## Build

- `scripts/q.sh chez-rouge-raw-skills-build-build node scripts/build-site.mjs sites/chez-rouge-raw-skills` : exit 0, 5 pages construites, sitemap créé.

## Pages captées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/chez-rouge/raw-skills/` | `.shots-chez-rouge-raw-skills-build/home/` | `.shots-chez-rouge-raw-skills-build/home/planche.png` |
| Carte `/carte/` | `.shots-chez-rouge-raw-skills-build/chez-rouge-item/` | `.shots-chez-rouge-raw-skills-build/chez-rouge-item/planche.png` |
| 404 (URL absente) | `.shots-chez-rouge-raw-skills-build/404/` | `.shots-chez-rouge-raw-skills-build/404/planche.png` |

Note : le crawl de l'audit a trouvé 4 pages (`/`, `/carte/`, `/maison/`, `/infos/`). Le shoot n'a capté que 3 dossiers ; `/maison/` et `/infos/` n'ont pas de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (sérieuse : contraste) |
| Axe : contraste à vérifier | 28 | 61 | n.d. |
| LCP desktop (ms) | 76 | 56 | 32 |
| LCP mobile, bridé (ms) | 1392 | 864 | 236 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement desktop / mobile | 61 / 60 | 60 / 60 | 61 / 61 |
| Éléments de type canvas/GL cachés | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Survol : cibles sans réaction | 0 / 7 | 0 / 7 | 2 / 2 |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Détails utiles :
- 404, axe `color-contrast` (sérieux, 2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (exigé 4,5:1).
- 404, cible trop petite : lien « la page d'accueil », 128 × 20 px.
- 404, survol : les 2 cibles testées ne réagissent pas (`react: none`).
- Accueil et carte : pas de violation axe, pas de cible trop petite, survol réactif sur 7 cibles sur 7.

## Audit (`scripts/q.sh chez-rouge-raw-skills-build-audit`)

- Résultat : **0 FAIL, 6 WARN**, exit 0.
- WARN `/chez-rouge/raw-skills/` : 2 tirets cadratins/demi-cadratins dans le texte visible.
- WARN `/chez-rouge/raw-skills/carte/` : 2 tirets (idem).
- WARN `/chez-rouge/raw-skills/maison/` : 2 tirets (idem).
- WARN `/chez-rouge/raw-skills/infos/` : 12 tirets (idem).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. Le build a pourtant créé `sitemap-index.xml` dans `sites/chez-rouge-raw-skills/dist` ; le contrôle de l'audit ne le détecte pas (à vérifier).
- Poids de la page la plus lourde : environ 590 Ko (images 540 Ko, polices 40 Ko, JS 1 Ko gz, CSS 5 Ko gz).

## Remarques d'outil

- `scripts/planche.py` : `--colonnes` et `--largeur` sont lus, mais l'analyse des arguments les traite aussi comme des images (`ignoré 4`, `ignoré 480`). Les planches sont produites (1920 × 5280 px, 19 images) ; le message est sans effet sur le résultat.
- `curl` direct est refusé par le hook de sobriété : passer par `scripts/q.sh`.
