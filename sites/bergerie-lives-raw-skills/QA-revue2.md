# QA revue 2 — bergerie-lives / raw-skills (captures)

Build : `scripts/q.sh bergerie-lives-raw-skills-revue2-build` exit 0 (`dist/bergerie-lives/raw-skills/`, 6 pages).
Serveur : `serve.mjs dist --port 4504`, arrêté après contrôle.
Captures : `shoot.mjs --crawl --nav` (journal `.logs/bergerie-lives-raw-skills-revue2-shoot.log`).
Audit : `audit.mjs` (journal `.logs/bergerie-lives-raw-skills-revue2-audit.log`), 5 pages crawlées.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bergerie-lives/raw-skills/` | `.shots-bergerie-lives-raw-skills-revue2/home/` | `.shots-bergerie-lives-raw-skills-revue2/home/planche.png` |
| Fiche `/bergerie-lives/raw-skills/sejourner/` | `.shots-bergerie-lives-raw-skills-revue2/bergerie-lives-item/` | `.shots-bergerie-lives-raw-skills-revue2/bergerie-lives-item/planche.png` |
| Page 404 (`__shoot-missing-page-…`) | `.shots-bergerie-lives-raw-skills-revue2/404/` | `.shots-bergerie-lives-raw-skills-revue2/404/planche.png` |

Note : seuls 3 dossiers de captures existent alors que l'audit crawle 5 pages (dont `infos/`, sans dossier de captures).
Planches : 1920 × 5280 px, 19 images chacune. `scripts/planche.py` a ignoré `--colonnes 4` et `--largeur 480` (lus comme fichiers) : la mise en page par défaut a été utilisée.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche sejourner | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 156 (img) | 112 (img) | 44 (p) |
| LCP mobile (ms) | 1340 (img) | 1596 (img) | 252 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 2 / 3 | 2 / 3 | 1 / 1 |
| Éléments WebGL cachés desktop | 0 | 0 | 0 |
| Éléments hors-cadre (offenders) desktop | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol sans changement | 0 | 0 | 2 (liens « la page d'accueil », « Réalisé par ») |
| Mouvement en réduit motion | non | non | non |

Détail des cibles trop petites (accueil) : texte « La Bergerie de Lives » (200 × 21 px, mobile), « 0493 86 10 29 » (110 × 20 px), « labergeriedelives@gmail. » (223 × 20 px).
Détail axe 404 : `color-contrast`, serious, 2 nœuds.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  - `/bergerie-lives/raw-skills/infos/` : phrase répétée 2 fois « Rue de Mosanville 100 5101 Lives-sur-Meuse (Namur) »
  - `/bergerie-lives/raw-skills/infos/` : phrase répétée 2 fois « Pour les horaires, contactez le domaine par téléphone ou par e-mail. »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Poids de la page la plus lourde : `/bergerie-lives/raw-skills/`, ~706 KB (images 653, fontes 43, CSS 5 gz, JS 1 gz, HTML 4).
