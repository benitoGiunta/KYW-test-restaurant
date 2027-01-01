# QA revue 2 : grill-des-amis / raw-skills

Build : `scripts/build-site.mjs sites/grill-des-amis-raw-skills` exit 0, 5 pages produites (dist/grill-des-amis/raw-skills/).
Serveur local : `serve.mjs dist --port 4504`, arrêté après captures.
Journaux : `.logs/grill-des-amis-raw-skills-revue2-{build,shoot,audit}.log`.

## Captures et planches

Captures : `/home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-revue2/`

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil `/grill-des-amis/raw-skills/` | `.shots-grill-des-amis-raw-skills-revue2/home/` | `.shots-grill-des-amis-raw-skills-revue2/home/planche.png` |
| carte `/carte/` | `.shots-grill-des-amis-raw-skills-revue2/grill-des-amis-item/` | `.shots-grill-des-amis-raw-skills-revue2/grill-des-amis-item/planche.png` |
| 404 (page d'erreur crawlée) | `.shots-grill-des-amis-raw-skills-revue2/404/` | `.shots-grill-des-amis-raw-skills-revue2/404/planche.png` |

Note : le shoot a produit 3 dossiers de page. L'audit a crawlé 4 pages dont `/maison/` (~496 KB, 454 KB d'images) qui n'a pas de dossier de captures.

## Chiffres par page (report.json)

| Indicateur | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4.36:1 pour 4.5:1 requis) |
| Axe needs-review (contraste) | 20 | 5 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 128 | 104 | 40 |
| LCP mobile (ms) | 972 | 1004 | 240 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés WebGL (`glHidden`) | 0 | 0 | 0 |
| Offenders desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Temps de chargement desktop (ms) | 50 | 53 | n.d. |
| Stabilisation mobile (ms) | 3704 | 3315 | n.d. |

Clavier, premiers arrêts de tabulation :
- accueil : « Aller au contenu », « Le Grill des amiS, accueil », LA CARTE, LA MAISON, INFOS, RÉSERVER (NOUVEL ONGLET), RÉSERVER UNE TABLE (NOUVEL ONGLET), ...
- carte : idem, puis LE MIDI, LES ENTRÉES, À PARTAGER, ...
- 404 : « la page d'accueil », « Réalisé par », puis sortie du document (body).
- `skipLinkFirst` vaut false sur les trois pages, alors que le premier arrêt est le lien « Aller au contenu ». Le drapeau est à vérifier côté audit.

Notes du rapport : FPS desktop mesuré en headless sur GPU logiciel (plancher, pas une mesure réelle). Mobile à ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

Résultat : 0 FAIL, 3 WARN.
- WARN `/grill-des-amis/raw-skills/` : 2 tirets em/en dans le texte visible.
- WARN `site` : pas de robots.txt.
- WARN `site` : pas de sitemap (le sitemap-index.xml est pourtant généré dans dist par le build ; à vérifier le chemin audité).

Pages crawlées : 4. Page la plus lourde : `/grill-des-amis/raw-skills/maison/` (~496 KB ; html 4, JS 1 gz, CSS 6 gz, polices 31, images 454).

## Lignes FAIL

Aucune.
