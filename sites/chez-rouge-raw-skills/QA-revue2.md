# QA revue 2 — chez-rouge / raw-skills

Faits uniquement (mesures des report.json, audit.mjs). Build : `dist/chez-rouge/raw-skills/`, serveur local port 4504 (arrêté).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/chez-rouge/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue2/home/planche.png` |
| carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue2/chez-rouge-item/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue2/chez-rouge-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue2/404/planche.png` |

Non capturée : `/maison/` (trouvée par le crawl de l'audit, absente de la capture : `shoot.mjs` a signalé « 3 pages shot »).

Remarque : `scripts/planche.py` a ignoré les options `--colonnes 4 --largeur 480` (avertissements « ignoré ») ; les planches ont été produites avec les réglages par défaut, 1920 × 5280 px, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (28 « needs review ») | 0 (61 « needs review ») | 1 serious : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 88 (img.photo) | 60 (img.photo) | 32 (p) |
| LCP mobile throttlé (ms) | 1352 (img.photo) | 860 (img.photo) | 220 (p) |
| FPS scroll desktop / mobile | 60 / 61 | 61 / 60 | 61 / 61 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Éléments hors écran / cachés (offenders, glHidden) | 0 | 0 | 0 |
| Cibles tactiles < 24 px | 0 | 0 | 1 (« la page d'accueil » 128 × 20) |
| Texte masqué réduit | 0 | 0 | 0 |
| Focus clavier non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol sans changement | 0 | 0 | 2 (« la page d'accueil », « Réalisé par ») |
| Survol : indication par couleur seule | 0 | 1 | 0 |
| Mouvement idle | non | non | non |
| Lien d'évitement en premier (drapeau `skipLinkFirst`) | false | false | false |

Clavier : la liste des arrêts de tabulation de l'accueil et de la carte commence par « Aller au contenu » (lien d'évitement présent dans l'ordre de tabulation) ; le drapeau `skipLinkFirst` vaut false sur les trois pages.

Titres h1 relevés : accueil « Un bistrot de quartier, rue Saint‑Jean » ; carte « Le menu du moment » ; 404 « Page introuvable ».

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**. Pages crawlées : 4.

- WARN `/chez-rouge/raw-skills/` : 2 tirets cadratin/demi-cadratin dans le texte visible
- WARN `/chez-rouge/raw-skills/carte/` : 2 tirets (idem)
- WARN `/chez-rouge/raw-skills/maison/` : 2 tirets (idem)
- WARN `/chez-rouge/raw-skills/infos/` : 12 tirets (idem)
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`

Poids le plus lourd : `/maison/`, environ 570 Ko (5 HTML, 1 JS gz, 5 CSS gz, 40 polices, 519 images).

## Fichiers

- Journaux : `/home/user/KYW-test-restaurant/.logs/chez-rouge-raw-skills-revue2-build.log`, `...-shoot.log`, `...-audit.log`
- Rapport d'audit complet : `/home/user/KYW-test-restaurant/.logs/chez-rouge-raw-skills-revue2-audit.log`
- Résumé des captures : `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue2/summary.json`
