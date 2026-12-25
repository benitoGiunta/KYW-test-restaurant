# QA build : strepenne-avocat / portfolio (avocat-v3, passe build)

Build : `scripts/build-site.mjs`, exit 0, 6 pages (404, cabinet, contact, index, matieres, mentions), sitemap-index créé.
Serveur : port 4895, « serving » en 1re ligne, arrêté après captures.

## Captures par page

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/strepenne-avocat/portfolio/` | `.shots-strepenne-avocat-portfolio-build/home/` | `.shots-strepenne-avocat-portfolio-build/home/planche.png` |
| Matières `/matieres/` | `.shots-strepenne-avocat-portfolio-build/strepenne-avocat-item/` (nom donné par le shoot) | `.shots-strepenne-avocat-portfolio-build/strepenne-avocat-item/planche.png` |
| 404 du site | `.shots-strepenne-avocat-portfolio-build/404-site/` | `.shots-strepenne-avocat-portfolio-build/404-site/planche.png` |

Dossier `404/` à la racine des captures = 404 de la racine de dist/ (restaurants), ignorée.
Contrôle v3 : planches de l'accueil et de Matières ouvertes, aucune page d'erreur navigateur, serveur vivant pendant le shoot. Chiffres ci-dessous valides.
Note outil : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») ; planches produites à la largeur par défaut (1920 px).

Pages non capturées par le crawl : `/cabinet/`, `/contact/`, `/mentions/`. Les 3 restent à capturer par l'agent suivant.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 0 (0) |
| Contraste à revoir (axe) | 18 | 23 | 7 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / - |
| LCP bureau (ms) | 56 (h1.fourche__titre) | 44 (h1.route__titre) | 56 (h1.route__titre) |
| LCP mobile (ms) | 1100 (p.lead) | 1080 (h1.route__titre) | 1060 (p.lead) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible | 2 (liens #voie-impots-directs / -indirects, noVisibleFocus) | 0 | 0 |
| Clavier : piège | non | non | non |

Note : les chiffres de FPS bureau sont en rendu logiciel (plancher, pas une mesure matérielle) ; les chiffres mobiles sont ceux qui comptent.

## Audit (audit.mjs)

0 FAIL, 4 WARN :
- `/matieres/` : phrase répétée 2 fois « Droit des contrats et de la distribution »
- `/matieres/` : phrase répétée 2 fois « Droit de la concurrence, des pratiques du commerce et de la consommation »
- site : pas de robots.txt
- site : pas de sitemap (le sitemap-index existe pourtant dans dist/ : à vérifier, probablement non détecté à la racine du site)

## Contrôle métier (controle-metier.sh strepenne-avocat portfolio)

ALERTE préférentiel (annuaire de la personne ?) : occurrences du mot « préférentielle(s) » dans les titres et méta (« Matières préférentielles », « Trois autres matières préférentielles », « Les matières préférentielles de Me Laurent Strepenne », og/twitter description, « l'une des matières préférentielles de Me Laurent Strepenne »).
Mentions : protection des données présente.
pied KYW : surcharge ≥ 17 px (font-size: 1.0625rem).
Lien code de déontologie https://avocats.be/deontologie : 200, lié sur 6 page(s).
Polices tierces : 0. 404 du site : dist/strepenne-avocat/portfolio/404.html.
