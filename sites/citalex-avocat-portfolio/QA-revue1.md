# QA revue1 : citalex-avocat, variante portfolio (version avocat-v1)

Faits seulement, extraits des `report.json` et du journal d'audit. Aucune analyse de design.

Conditions : build `dist/citalex-avocat/portfolio/` (journal `.logs/citalex-avocat-portfolio-revue1-build.log`, 21 pages). Serveur local sur le port 4502 (le port 4501 était occupé par un autre processus, non arrêté). Serveur arrêté après la mesure.

## Captures et planches

Le crawl de `shoot.mjs` a retenu 3 pages (la page d'audit en couvre 20, voir plus bas). Dossiers et planches :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/citalex-avocat/portfolio/` | `.shots-citalex-avocat-portfolio-revue1/home/` | `.shots-citalex-avocat-portfolio-revue1/home/planche.png` |
| `/matieres/` (dossier `citalex-avocat-item`) | `.shots-citalex-avocat-portfolio-revue1/citalex-avocat-item/` | `.shots-citalex-avocat-portfolio-revue1/citalex-avocat-item/planche.png` |
| Page 404 (`__shoot-missing-page`) | `.shots-citalex-avocat-portfolio-revue1/404/` | `.shots-citalex-avocat-portfolio-revue1/404/planche.png` |

Remarque : `scripts/planche.py` a lu `--colonnes 4 --largeur 480` comme des fichiers (« ignoré »), les planches sont donc sorties en 1920 px de large avec 19 images chacune, sans les colonnes demandées.

## Chiffres par page (report.json)

| Mesure | Accueil | /matieres/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle (`color-contrast`, sérieuse, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe, à vérifier (contraste) | 203 | 71 | n.d. |
| CLS desktop | 0,001 | 0 | 0 |
| CLS mobile | 0,001 | 0 | 0 |
| LCP desktop | 92 ms (h1) | 88 ms (h1) | 28 ms (p) |
| LCP mobile (throttlé) | 916 ms (p) | 876 ms (span.ligne__detail) | 208 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS de défilement desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien d'évitement « Aller au contenu » premier arrêt | non (champ `skipLinkFirst` = false ; le premier arrêt est ce lien) | idem | n.d. |
| Survol : cibles testées / sans réaction | 8 / 0 | 7 / 1 | 2 / 2 |

## Audit (`audit.mjs`, 20 pages crawlées)

- Résultat : **0 FAIL, 30 WARN**. Journal : `.logs/citalex-avocat-portfolio-revue1-audit.log`.
- WARN par page :
  - `/citalex-avocat/portfolio/` : 5 (répétitions de phrases : « Le choix est opéré… » 2x ; « § 1 § 2 … § 7 » 6x ; « → § 6 Demande de rendez-vous » 5x ; « 10h30 à 12h00, 14h00 à 17h00 » 4x ; « Durant les vacances scolaires… » 2x)
  - `/avocats/` : 2 ; `/avocats/geraldine-ledoux/` : 1 ; `/avocats/veronique-dancot/` : 1
  - `/contact/` : 2 ; `/honoraires/` : 1 ; `/mentions/` : 1 ; `/rendez-vous/` : 2
  - `/matieres/` : 2 ; chaque sous-page de matière (droit civil, droit commercial et sociétés, droit des biens, droit de la construction, droit familial, droit immobilier et bail, droit pénal, administrations provisoires, faillites, règlement collectif de dettes, liquidation de sociétés) : 1 chacune
  - Site : 2 (« no robots.txt », « no sitemap »)
- Types de WARN : tous « sentence repeated » sauf les 2 WARN site.
- Poids de la page la plus lourde : `/avocats/` ~315 Ko (HTML 3, JS 7 gz, CSS 5 gz, polices 142, images 158).

## Lignes FAIL

Aucune.
