# QA revue 3 : lunch-garden / raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design. Build, capture et audit exécutés sur `http://127.0.0.1:4504/lunch-garden/raw-skills/` (serveur arrêté ensuite).

## Build

- `scripts/build-site.mjs sites/lunch-garden-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/lunch-garden/raw-skills/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/lunch-garden/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue3/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue3/lunch-garden-item/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue3/lunch-garden-item/planche.png` |
| 404 (page manquante, capturée par `--crawl`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue3/404/planche.png` |

Remarque : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré ») ; les planches sont sorties en 1920 px de large, 19 images chacune, sans ces options.

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à revoir | 2 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 132 (`img.marli__img`) | 60 (`h1#titre`) | 36 (`p`) |
| LCP mobile (ms) | 1068 (`img.marli__img`) | 860 (`h1#titre`) | 212 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Scroll FPS desktop / mobile | 61 / 61 | 60 / 61 | 60 / 61 |
| Focus clavier invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier (stuck) | non | non | non |
| Hover : changement de couleur seul | 2 (`Venir à Jambes`, `Accueil`) | 2 (`Formulaire groupes (nouvel onglet)`, `Appeler`) | 0 |
| Hover : cible couverte / sans changement | 0 / 0 | 0 / 0 | 0 / 2 (`la page d'accueil`, `Réalisé par`) |
| Mouvement en réduction de mouvement | non | non | non |
| Texte masqué en réduction de mouvement | 0 | 0 | 0 |

Sources : `.shots-lunch-garden-raw-skills-revue3/<page>/report.json` (champs `errors`, `failed`, `a11y`, `desktop.vitals`, `mobile.vitals`, `desktop.overflowX`, `mobile.overflowX`, `desktop.offenders`, `desktop.smallTargets`, `keyboard`, `hover`, `reduced`).

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 6 WARN**. Pages crawlées : 4. Page la plus lourde : `/lunch-garden/raw-skills/`, environ 646 KB (HTML 15, JS 1 gz, CSS 6 gz, polices 38, images 587).
- WARN :
  - `/lunch-garden/raw-skills/` : 1 tiret cadratin ou demi-cadratin dans le texte visible
  - `/lunch-garden/raw-skills/carte/` : 3 tirets
  - `/lunch-garden/raw-skills/maison/` : 1 tiret
  - `/lunch-garden/raw-skills/infos/` : 1 tiret
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

## Lignes FAIL

Aucune.
