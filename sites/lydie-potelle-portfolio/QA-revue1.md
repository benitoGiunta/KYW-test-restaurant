# QA revue 1 — lydie-potelle / portfolio (avocat-v3)

Build : `scripts/q.sh lydie-potelle-portfolio-revue1-build` exit 0, 17 pages, dist/lydie-potelle/portfolio/.
Serveur : port 6005, journal « serving », arrêté après les captures.
Contrôle des planches : aucune page d'erreur navigateur (accueil, matières, 404 du site).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/lydie-potelle/portfolio/` | `.shots-lydie-potelle-portfolio-revue1/home/` | `.shots-lydie-potelle-portfolio-revue1/home/planche.png` |
| Matières `/matieres/` | `.shots-lydie-potelle-portfolio-revue1/lydie-potelle-item/` | `.shots-lydie-potelle-portfolio-revue1/lydie-potelle-item/planche.png` |
| 404 du site `404.html` | `.shots-lydie-potelle-portfolio-revue1/404-site/` | `.shots-lydie-potelle-portfolio-revue1/404-site/planche.png` |

La capture `404/` est celle de la racine de dist/ (restaurants) : ignorée.
Note : les options `--colonnes 4 --largeur 480` de planche.py ne sont pas reconnues par le script (elles sont lues comme des fichiers) ; la planche est produite avec sa disposition par défaut, 1920 px de large.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 35 contrastNeedsReview) | 0 | 0 |
| LCP desktop | 76 ms | 88 ms | 76 ms |
| LCP mobile (throttled) | 1024 ms | 1020 ms | 1060 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Éléments WebGL cachés | 0 | 0 | 0 |
| FPS scroll mobile | 60 | 60 | 60 |
| Clavier (arrêts de tabulation) | 12 | 12 | 12 |

Les FPS desktop sont mesurés sur GPU logiciel headless : à considérer comme un plancher.

Violations axe du contrôle de la racine 404 (hors site, ignorée) : color-contrast, 2 nœuds.

## Audit (audit.mjs)

16 pages crawlées ; poids le plus lourd : `/a-propos/` ~273 KB.
Résultat : 0 FAIL, 7 WARN.
- WARN « sentence repeated 2x » : « Infractions au code de la route » (/ et message/code-de-la-route/), « Défense pénale devant le tribunal de police » (/), « Indemnisation des victimes d’accidents de la route » (/), « L’écoute attentive est fondamentale dans ma pratique. » (/a-propos/).
- WARN site : pas de robots.txt ; pas de sitemap.

## Contrôle métier (controle-metier.sh lydie-potelle portfolio)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Lignes informatives :
- lien 200 : https://avocats.be/aide-juridique ; https://avocats.be/deontologie
- code de déontologie lié sur 17 page(s)
- polices tierces : 0
- 404 du site : dist/lydie-potelle/portfolio/404.html
- §9 : diplômes listés (Master en droit… ULiège 2020 ; Master en gestion… ULiège 2019) et texte « choix des experts, coordination des évaluations » (sur /a-propos/ et ailleurs)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (font-size:1.0625rem)

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Pages construites non capturées (14) : a-propos/, contact/, honoraires/, mentions/, rendez-vous/, message/accident-du-travail/, message/assurances/, message/code-de-la-route/, message/construction/, message/decheance/, message/dommage-corporel/, message/responsabilite-medicale/, message/tribunal-de-police/, message/victimes-de-la-route/.
Capturées : accueil (index), matieres/, 404.html.
