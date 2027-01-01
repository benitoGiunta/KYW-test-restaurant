# QA revue 2 : dolce-vita-wepion / raw-skills

Faits seulement. Build, captures et audit lancés le 2027-01-01 sur `dist/dolce-vita-wepion/raw-skills/` servi en local (port 4504, arrêté ensuite).

## Build

- `scripts/q.sh dolce-vita-wepion-raw-skills-revue2-build node scripts/build-site.mjs sites/dolce-vita-wepion-raw-skills` : exit 0, 5 pages construites. Journal : `.logs/dolce-vita-wepion-raw-skills-revue2-build.log`.

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue2/`

| Page | Dossier | Planche |
|---|---|---|
| accueil | `.shots-dolce-vita-wepion-raw-skills-revue2/home/` | `.shots-dolce-vita-wepion-raw-skills-revue2/home/planche.png` |
| carte | `.shots-dolce-vita-wepion-raw-skills-revue2/dolce-vita-wepion-item/` | `.shots-dolce-vita-wepion-raw-skills-revue2/dolce-vita-wepion-item/planche.png` |
| 404 | `.shots-dolce-vita-wepion-raw-skills-revue2/404/` | `.shots-dolce-vita-wepion-raw-skills-revue2/404/planche.png` |

Note : l'audit indique 4 pages crawlées, les captures couvrent 3 dossiers (accueil, carte, 404). Les planches ont été faites avec `scripts/planche.py` sans ses options `--colonnes` et `--largeur` (le script les a lues comme des fichiers, ignorés ; sortie 1920 × 5280, 19 images chacune).

## Chiffres par page (report.json)

| Métrique | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 104 / 1124 | 100 / 780 | 28 / 216 |
| FPS scroll mobile | 61 | 60 | 61 |
| Débordement X desktop / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles < 24 px (desktop, mobile) | 8, 8 | 8, 8 | 1, 1 |
| Texte caché (reduced) | 0 | 0 | non mesuré |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 1 (input) | 0 |
| Focus bloqué | non | non | non |

Détails :
- Violation axe 404 : `color-contrast`, `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
- Cibles < 24 px (accueil et carte) : téléphone `081 85 54 20` (105×22), e-mail `dolcevitawepion@gmail.com` (236×22), liens Instagram et Facebook (≈100×22), « Accueil » (61×22), « La carte » (66×22), « La maison » (84×22), « Infos » (40×22).
- Cible 404 : « la page d'accueil » (128×20).
- Focus invisible sur la carte : un `input` (INPUT).
- Ordre clavier : `skipLinkFirst` vaut false sur les trois pages, alors que le premier arrêt relevé est « Aller au contenu » (lien d'évitement présent, non prioritaire dans l'ordre de tabulation).

## Audit (`scripts/…/audit.mjs`)

Journal : `.logs/dolce-vita-wepion-raw-skills-revue2-audit.log`. Résultat : **0 FAIL, 7 WARN**.

Lignes FAIL : aucune.

Lignes WARN :
1. carte : phrase répétée 2× « Suppléments au choix 1 € · suppléments spéciaux 3 € · burrata 4 € »
2. carte : phrase répétée 2× « Accompagnement au choix : pasta fresca, frites ou croquettes (suppl. »
3. carte : phrase répétée 2× « 3 €) · sauce au choix : poivre vert, archiduc, béarnaise ou gorgonzola »
4. infos : phrase répétée 2× « Chaussée de Dinant 1080 5100 Wépion (Namur) »
5. infos : phrase répétée 2× « Instagram (nouvel onglet) Facebook (nouvel onglet) »
6. site : pas de robots.txt
7. site : pas de sitemap

Poids de la page la plus lourde : accueil, environ 1363 Ko (1313 Ko d'images, 39 polices).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
