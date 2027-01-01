# QA revue 3 — brasserie-entre-nous / raw-skills (faits)

Build : `dist/brasserie-entre-nous/raw-skills/` (build OK, 5 pages). Serveur local port 4504, arrêté.
Journaux : `.logs/brasserie-entre-nous-raw-skills-revue3-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue3/home/planche.png` |
| /carte/ (crawl, brasserie-entre-nous-item) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue3/brasserie-entre-nous-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue3/brasserie-entre-nous-item/planche.png` |
| page 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-revue3/404/planche.png` |

Les trois planches (1920 x 5280) sont générées. Le script `planche.py` a affiché « ignoré 4 » et « ignoré 480 » : les options `--colonnes 4 --largeur 480` ne sont pas reconnues comme telles par le script tel qu'appelé.

Remarque sur la crawl : la page `carte/` apparaît sous le nom de dossier `brasserie-entre-nous-item`, et la page 404 est capturée comme une page à part entière.

## Chiffres (report.json, bureau / mobile)

| Page | LCP bureau | LCP mobile | CLS bureau | CLS mobile | Débordement X | Erreurs console | Requêtes en échec |
|---|---|---|---|---|---|---|---|
| / | 72 ms | 820 ms | 0 | 0 | non | 0 | 0 |
| carte | 52 ms | 736 ms | 0,001 | 0 | non | 0 | 0 |
| 404 | 28 ms | 228 ms | 0 | 0 | non | 0 | 0 |

Éléments cachés (`glHidden`) : aucun sur les trois pages. Éléments débordant (`offenders`) : aucun.

Cibles tactiles sous 24 px (`smallTargets`, relevé informatif) : présentes sur les trois pages, par exemple « Lire toute la carte » 522x22, « Horaires et accès » 148x22, les liens téléphone, e-mail et réseaux (hauteur 20 px). Dimensions mesurées, non jugées.

Clavier :
- / : arrêts de focus relevés dans l'ordre du DOM (le premier est le lien « Aller au contenu » ; `skipLinkFirst` = false) ; pas de focus invisible, pas de focus bloqué.
- carte : mêmes constats ; pas de focus invisible, pas de focus bloqué.
- 404 : 2 arrêts (« la page d'accueil », « Réalisé par ») puis sortie du document ; pas de focus invisible, pas de focus bloqué.

Survol : relevé présent sur les pages / et carte (cibles `primary` qui réagissent, propriétés modifiées).

Axe (violations) :
- / : 0
- carte : 0
- 404 : 1 violation, `color-contrast` (impact serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, ratio 4,36:1 (seuil 4,5:1).

Notes du rapport : FPS bureau mesuré sur rendu logiciel headless (plancher, non représentatif) ; mobile mesuré en CPU 4x ralenti, 4G lente.

## Audit (audit.mjs)

Résultat : 0 FAIL, 6 WARN.

WARN :
1. `/brasserie-entre-nous/raw-skills/` : 5 tirets em/en dans le texte visible
2. `/brasserie-entre-nous/raw-skills/carte/` : 5 tirets em/en
3. `/brasserie-entre-nous/raw-skills/maison/` : 5 tirets em/en
4. `/brasserie-entre-nous/raw-skills/infos/` : 6 tirets em/en
5. site : pas de `robots.txt` détecté à l'URL servie
6. site : pas de `sitemap` détecté à l'URL servie

Le build a pourtant écrit un `sitemap-index.xml` dans `sites/brasserie-entre-nous-raw-skills/dist` ; le contrôle de l'audit porte sur l'URL servie, non sur ce fichier.

Fichiers modifiés : ce fichier seul. Aucun fichier source modifié, aucun commit.
