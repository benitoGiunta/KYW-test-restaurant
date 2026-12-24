# QA build : davreux-avocats · portfolio

Passe build, version avocat-v2, phase avocats. Faits uniquement (captures, audit, contrôle métier).
Serveur de test : http://127.0.0.1:4520/davreux-avocats/portfolio/ (arrêté après la passe).

## Build

- `scripts/build-site.mjs sites/davreux-avocats-portfolio` : exit 0, 32 pages, sitemap-index.xml généré. Journal : `.logs/davreux-avocats-portfolio-build-build.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/davreux-avocats/portfolio/` | `.shots-davreux-avocats-portfolio-build/home/` | `.shots-davreux-avocats-portfolio-build/home/planche.png` |
| `/matieres/` | `.shots-davreux-avocats-portfolio-build/davreux-avocats-item/` | `.shots-davreux-avocats-portfolio-build/davreux-avocats-item/planche.png` |
| 404 du site `/404.html` | `.shots-davreux-avocats-portfolio-build/404-site/` | `.shots-davreux-avocats-portfolio-build/404-site/planche.png` |

Le dossier `.shots-davreux-avocats-portfolio-build/404/` correspond à la 404 racine du dist (restaurants) : ignoré.

Pages du site non capturées par le crawl (à capturer par l'agent suivant, `shoot.mjs <url> --out …`) : `/avocats/`, `/contact/`, `/mentions/`, `/rendez-vous/`, et les 24 pages `/matieres/<matière>/` (amenagement-territoire, assurances, baux-copropriete, carrieres, circulation-routiere, construction, contrats, dommage-corporel, droit-administratif, droit-civil, droit-commercial, droit-eau, droits-reels, expropriation, famille, immobilier, implantations-commerciales, marches-publics, medias-presse, procedures-collectives, recouvrement, restructurations, societes, sols-dechets, urbanisme-environnement). Le crawl a visité 31 pages (audit), mais seules 3 ont des captures.

## Chiffres par page (report.json)

| Mesure | Accueil | /matieres/ | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 11 contrastNeedsReview) | 0 (serious 0 ; 0 needs review) | 0 (0 needs review) |
| CLS desktop / mobile | 0 / 0 | 0,071 / 0,225 | 0 / 0 |
| LCP desktop / mobile (ms) | 116 / 980 | 40 / 984 | 76 / 936 |
| LCP element desktop / mobile | a#cran-sols-dechets / h1.scene__titre | h1 / h1 | h1 / h1 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments GL cachés | aucun | aucun | aucun |
| Clavier : premier arrêt « Aller au contenu » | oui | oui | oui |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol : changements de style | 2 cibles en couleur seule (bouton « Précédente ») | 1 cible sans réaction (« Tous les avocats ») | 1 cible couleur seule (« Accueil ») |
| Curseur suiveur | oui | — | oui |

Notes : les chiffres des trois pages viennent de leur report.json respectif. Mesures de fps desktop : plancher seulement (rendu logiciel headless).

## Audit (`agents/…/audit.mjs` sur la racine)

- 31 pages crawlées ; page la plus lourde : `/davreux-avocats/portfolio/`, ~339 KB.
- Résultat : **0 FAIL, 12 WARN**.
- WARN :
  - Répétitions de phrases : « Gestion des sols et des déchets » (4x), « Droit des médias et de la presse » (3x), « L’avocat de Namur qui la pratique » (18x), « Jean-François Davreux Partner, barreau de Namur » (7x), « Les avocats de Namur qui la pratiquent » (7x), « Frédéric Loute Partner, barreau de Namur » (9x), « Sylvianne Leprince Partner, barreau de Namur » (6x), « Lionel-Albert Baum Partner, barreau de Namur » (5x) — page racine.
  - « Licencié en droit de l’Université Catholique de Louvain. » (2x) — `/avocats/`.
  - Meta description de 47 caractères (cible 50-160) — `/mentions/`.
  - « no robots.txt » et « no sitemap » (site). Le build indique pourtant `sitemap-index.xml` créé : l'audit cherche un autre fichier.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh davreux-avocats portfolio`)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Lignes émises :
- `lien 200 https://avocats.be/deontologie`
- `lien 200 https://avocats.be/trouver-une-avocate`
- `code de déontologie lié sur 32 page(s)`
- `polices tierces : 0`
- `404 du site : dist/davreux-avocats/portfolio/404.html`
- `§9 : Droit du bail de tous types Expertise immobilière Présentat…` (ligne tronquée par la sortie du script)

Point à juger hors script (repéré dans les stops clavier de la 404 site) : le lien `namur@thales.be` apparaît dans le pied de la 404 du site, alors que le site est celui de Davreux avocats.
