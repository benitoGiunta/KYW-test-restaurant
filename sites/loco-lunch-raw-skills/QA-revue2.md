# QA revue 2 — loco-lunch / raw-skills (captures)

Build : `dist/loco-lunch/raw-skills/` (exit 0, 5 pages construites). Serveur statique local port 4504, arrêté après capture.
Captures : `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue2/<page>/` (report.json dans chaque dossier).
Mesures desktop : headless, GPU logiciel (plancher, pas une mesure matérielle). Mobile : throttling 4G lent, CPU x4.

## Pages captées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/loco-lunch/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue2/home/planche.png` |
| La carte `/loco-lunch/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue2/loco-lunch-item/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue2/loco-lunch-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue2/404/planche.png` |

Remarque : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (avertissements « ignoré »). Les planches sont produites (1920 × 5280 px, 19 images chacune) mais avec le réglage par défaut du script.

## Chiffres (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop | 84 ms (img.photo) | 64 ms (img.photo) | 48 ms (p) |
| LCP mobile | 1016 ms (img.photo) | 920 ms (img.photo) | 284 ms (p) |
| CLS desktop | 0 | 0,006 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 × 20) |
| FPS défilement desktop / mobile | 60 / 61 | 60 / 60 | 60 / 60 |
| Violations axe | 0 | 0 | 1 règle : `color-contrast` (serious), 2 nœuds |
| Contraste à vérifier (axe) | 3 | 1 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (sortie du corps de page après « Réalisé par ») |
| Lien d'évitement en premier arrêt | non | non | non |
| Mouvement réduit : texte masqué / animé | 0 / non | 0 / non | 0 / non |

Détail axe 404 : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

## Audit (`audit.mjs`, exit 1)

Lignes FAIL :
- `FAIL /loco-lunch/raw-skills/carte/` : `<h3>` texte dupliqué (« T’chin T’chin ») — déplacer les copies décoratives hors du titre.

Avertissements (WARN) : 2
- site : pas de `robots.txt`
- site : pas de `sitemap`

Synthèse de l'audit : 4 pages explorées ; page la plus lourde `/loco-lunch/raw-skills/` ≈ 444 Ko (HTML 5, JS 1 gz, CSS 5 gz, polices 39, images 394).

## Erreurs de script

Aucune. Le `shoot.mjs` a tenté une page 404 par URL inexistante : la requête 404 est bien captée comme page `404`.
