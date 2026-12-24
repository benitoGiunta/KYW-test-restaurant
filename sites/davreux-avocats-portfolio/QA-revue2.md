# QA revue 2 : davreux-avocats, portfolio (avocat-v2)

Build : `sites/davreux-avocats-portfolio` → `dist/davreux-avocats/portfolio/` (32 pages HTML, exit 0).
Serveur local : `dist/` sur http://127.0.0.1:4520/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/davreux-avocats/portfolio/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-portfolio-revue2/home/planche.png` |
| Matières (`matieres/index.html`, dossier « davreux-avocats-item ») | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-portfolio-revue2/davreux-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-portfolio-revue2/davreux-avocats-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-portfolio-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-portfolio-revue2/404-site/planche.png` |
| 404 racine `dist/` (hors site, ignorée) | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-portfolio-revue2/404/planche.png` |

Remarque : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers source (« ignoré 4 », « ignoré 480 » dans le journal `.logs/davreux-avocats-portfolio-revue2-planche.log`) ; les planches ont été produites malgré tout (largeur 1920 px).

## Chiffres par page (report.json)

Valeurs issues de `report.json` (champs `errors`, `failed`, `a11y`, `desktop`, `mobile`, `keyboard`).

| Champ | Accueil | Matières | 404 site | 404 racine |
|---|---|---|---|---|
| Erreurs console | 0 | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0,001 / 0 | 0,001 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile | null / null | null / null | null / null | null / null |
| Temps de chargement desktop / mobile (ms) | 108 / 2953 (mobile throttled) | 70 / 1914 (throttled) | 89 / 1870 (throttled) | 35 / 404 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non | non / non |
| Éléments hors zone / petites cibles desktop | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 1 (desktop) |
| Éléments hors zone / petites cibles mobile | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 1 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non | non |
| Lien d'évitement en premier | non | non | non | non |
| H1 | « THALES Namur, avocats » | « Les matières pratiquées à Namur » | « Cette page n’existe pas » | « Page introuvable » |

Les LCP sont à null dans tous les rapports (la mesure n'a pas renvoyé de valeur).

## Audit (`audit.mjs`)

- Pages explorées : 31 (crawl depuis `http://127.0.0.1:4520/davreux-avocats/portfolio/`).
- Page la plus lourde : `/davreux-avocats/portfolio/`, environ 339 Ko.
- Résultat : **0 FAIL, 11 WARN**. Aucune ligne FAIL.
- Journal : `/home/user/KYW-test-restaurant/.logs/davreux-avocats-portfolio-revue2-audit.log`.

## Contrôle métier

Script : `agents/avocat/v2/controle-metier.sh davreux-avocats portfolio` (31 pages).

- lien 200 https://avocats.be/deontologie
- lien 200 https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 32 page(s)
- polices tierces : 0
- 404 du site : `dist/davreux-avocats/portfolio/404.html`
- §9 : « Droit du bail de tous types » suivi de « Expertise immobilière » (extrait de contexte, ligne coupée par le script)

Aucune ligne ALERTE, « à juger » ni « montant sur ».

## Pages du site non capturées par le crawl

Le crawl a capturé l'accueil (`index.html`), une page matières (`matieres/index.html`) et la 404 du site. Non capturées :

- `avocats/index.html`
- `contact/index.html`
- `mentions/index.html`
- `rendez-vous/index.html`
- `matieres/` : 24 pages de matières (`amenagement-territoire`, `assurances`, `baux-copropriete`, `carrieres`, `circulation-routiere`, `construction`, `contrats`, `dommage-corporel`, `droit-administratif`, `droit-civil`, `droit-commercial`, `droit-eau`, `droits-reels`, `expropriation`, `famille`, `immobilier`, `implantations-commerciales`, `marches-publics`, `medias-presse`, `procedures-collectives`, `recouvrement`, `restructurations`, `societes`, `sols-dechets`, `urbanisme-environnement`), chacune `matieres/<slug>/index.html`.

L'agent suivant doit capturer ces pages.
