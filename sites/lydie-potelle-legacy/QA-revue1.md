# QA revue1 : lydie-potelle / legacy (avocat-v3)

Build : `scripts/q.sh lydie-potelle-legacy-revue1-build` exit 0, 11 pages, `dist/lydie-potelle/legacy/`.
Serveur : port 6007, arrêté après les captures. Aucune page d'erreur navigateur dans les planches (vérifié).

## Captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/lydie-potelle/legacy/`) | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-legacy-revue1/home/planche.png` |
| À propos (`/a-propos/`) | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-legacy-revue1/lydie-potelle-item/` | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-legacy-revue1/lydie-potelle-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-legacy-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-legacy-revue1/404-site/planche.png` |

La planche `404/` correspond à la 404 de la racine de `dist/` (restaurants) : ignorée.
Note : `planche.py` ne reconnaît pas les options `--colonnes` et `--largeur` (traitées comme fichiers, avertissements « ignoré »). Les planches sont produites à 1920 px de large, 19 vignettes.

## Chiffres (report.json)

| Indicateur | Accueil | À propos | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | non mesuré |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 80 / 1324 | 44 / 948 | 60 / 640 |
| Débordement horizontal | non / non | non / non | non / non |
| Cibles tactiles petites | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché réduit | 0 | 0 | non mesuré |
| Mouvement réduit | non | non | non mesuré |
| Focus clavier | ordre des arrêts relevé (lien d'évitement en premier) | idem | 4 arrêts |

Hors 404 site, `summary.json` de la 404 du crawl (racine `dist/`, ignorée) : 1 violation axe sérieuse (color-contrast x2).
FPS desktop 60 et mobile 61 (accueil) : plancher mesuré en headless logiciel.

## Audit (`audit.mjs`)

0 FAIL, 3 WARN :
- WARN `/lydie-potelle/legacy/` : phrase répétée 2 fois, « Rue Galliot 15, boîte 5, 5000 Namur »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Crawl : 10 pages. Poids le plus lourd : `/lydie-potelle/legacy/` ~325 Ko (fonts 37, images 279).

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/contact/`
- `/domaines-dexpertise/`
- `/expertise/droit-assurances/`
- `/expertise/droit-circulation-routiere/`
- `/expertise/droit-responsabilite/`
- `/expertise/reparation-du-dommage/`
- `/faqs/`
- `/mentions-legales/`

## Contrôle métier

Commande : `Q_TAIL=60 scripts/q.sh lydie-potelle-legacy-revue1-metier bash agents/avocat/v3/controle-metier.sh lydie-potelle legacy` (exit 0).

Lignes relevées (ALERTE, « à juger », « montant sur ») :
- `§9 :  la demande d'expertises : choix des experts, coordination des évaluations et utili…` (à juger)
- `§9 : ster en droit à finalité spécialisée en gestion, ULiège (2020)` (à juger)
- `§9 : te"> Master en gestion à finalité spécialisée en droit, ULiège (2019) Ma…` (à juger)
- `Mentions : protection des données présente`
- `pied KYW : surcharge ≥ 17 px (font-size:1.0625rem)` (à juger)
- liens `avocats.be/aide-juridique` et `avocats.be/deontologie` : 200
- code de déontologie lié sur 11 page(s)
- polices tierces : 0
- 404 du site : `dist/lydie-potelle/legacy/404.html`

Aucune ligne ALERTE.
