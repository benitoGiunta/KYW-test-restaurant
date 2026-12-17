# QA revue 1 — bord-o-wepion / awwwards (faits, sans analyse de design)

Build : `scripts/q.sh bord-o-wepion-awwwards-revue1-build` → exit 0, 5 pages construites, dist/bord-o-wepion/awwwards/.
Serveur local : port 4502 (arrêté après contrôle). Captures : `.shots-bord-o-wepion-awwwards-revue1/`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bord-o-wepion/awwwards/` | `.shots-bord-o-wepion-awwwards-revue1/home/` | `.shots-bord-o-wepion-awwwards-revue1/home/planche.png` |
| Carte `/bord-o-wepion/awwwards/carte/` | `.shots-bord-o-wepion-awwwards-revue1/bord-o-wepion-item/` | `.shots-bord-o-wepion-awwwards-revue1/bord-o-wepion-item/planche.png` |
| 404 (page introuvable, `__shoot-missing-page`) | `.shots-bord-o-wepion-awwwards-revue1/404/` | `.shots-bord-o-wepion-awwwards-revue1/404/planche.png` |

Remarque : les planches ont été produites sans les options `--colonnes 4 --largeur 480` (planche.py les a lues comme des fichiers et a ignoré « 4 » et « 480 ») : 1920 × 5280 px, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (color-contrast, 2 nœuds) |
| Axe contrastNeedsReview | 4 | 1 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0,001 | 0 / 0 |
| LCP bureau (ms) | 68 (p.hero__accroche) | 116 (div.split-line) | 40 (p) |
| LCP mobile throttlé (ms) | 1040 (p.hero__accroche) | 964 (p.page-tete__chapo) | 212 (p) |
| Hauteur bureau / mobile (px) | 7731 / 6956 | 12892 / 9919 | 900 / 844 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 bureau, 0 mobile | 0 | bureau : « la page d'accueil » 128×20 ; mobile : idem |
| Hover sans changement | 0 | 0 | 1 (« la page d'accueil » ; « Réalisé par » non primaire) |
| Hover colorOnly | 2 (« Découvrir le lieu », « Voir les plateaux ») | 2 (« Carte des boissons… », « Bord’O ») | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non (sortie du document après « Réalisé par ») |
| Mouvement en réduit (reduced-motion) : texte caché / animation | 0 / non | 0 / non | 0 / non |
| Titre h1 | « Bord’O » | « La carte » | « Page introuvable » |

Notes : accueil — mouvement au repos (idleMotion) actif, défilement 60 fps (pire trame 17 ms) ; carte — pas de mouvement au repos ; WebGL absent sur les trois pages.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2 — « no robots.txt », « no sitemap » (sur l'URL locale 127.0.0.1:4502)
- 4 pages explorées ; page la plus lourde : `/bord-o-wepion/awwwards/` ~1053 Ko (HTML 5, JS 60 Ko gz, CSS 6 Ko gz, polices 116, images 866).

## Lignes FAIL

Aucune ligne FAIL dans l'audit.
