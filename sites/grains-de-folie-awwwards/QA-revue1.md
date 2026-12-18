# QA revue 1 — grains-de-folie (awwwards)

Faits seulement, extraits des captures et des report.json. Aucune analyse de design.
Serveur local : `dist/` servi sur `http://127.0.0.1:4502/grains-de-folie/awwwards/` (arrêté après les captures).
Build : exit 0, 5 pages, journal `.logs/grains-de-folie-awwwards-revue1-build.log`.

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/grains-de-folie/awwwards/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue1/home/planche.png` |
| Carte (formules) | `/grains-de-folie/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue1/grains-de-folie-item/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue1/grains-de-folie-item/planche.png` |
| 404 (page inexistante, trouvée par le crawl) | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-awwwards-revue1/404/planche.png` |

Note : les planches ont été produites avec `python3 scripts/planche.py <sortie> <fichiers…> --colonnes 4 --largeur 480`. Le script ne lit pas `--colonnes` ni `--largeur` (ses valeurs « 4 » et « 480 » sont prises pour des fichiers, signalées « ignoré »). Les planches sont donc aux réglages par défaut : 1920 × 5280 px, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP bureau (ms) | 56 (`p.lead`) | 52 (`h2.n`) | 20 (`p`) |
| LCP mobile (ms) | 2396 (`img`) | 908 (`p.lead`) | 208 (`p`) |
| CLS bureau | 0 | 0,001 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px bureau / mobile | 6 / 8 | 6 / 5 | 1 / 1 |
| Violations axe | 1 (color-contrast, sérieux) | 1 (color-contrast, sérieux) | 1 (color-contrast, sérieux) |
| Axe « à vérifier » (contrastNeedsReview) | 44 | 22 | 0 |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Mouvement en préférence réduite (texte caché / en mouvement) | 0 / non | 0 / non | 0 / non |
| FPS de défilement bureau (pire trame) | 60 (17 ms) | — | — |

Détail des violations axe :
- Accueil, Carte : `.horloge` (#ffffff sur #e8e6e0, 1,24:1, 4,5:1 requis).
- 404 : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis).

Cibles tactiles petites (exemples relevés) : Accueil bureau « Voir sur le plan » 91×17, « Accueil » 46×17, « Formules » 59×17, « Histoire » 49×17, « Devis » 34×17, « Site actuel de Grains de… » 182×17 ; Accueil mobile : « Garden party », « Walking dinner », « Dîner assis », « Food truck » 159×20.

Chargement mobile (ralenti 4G, CPU ×4) : Accueil `settledMs` 4388, `loadMs` 2368 ; Carte `loadMs` et `settledMs` dans `grains-de-folie-item/report.json`.

Ordre de tabulation (Accueil) : « Aller au contenu », « Grains de Folie », « Formules », « Histoire », « Devis », « Demander un devis », « Appeler le +32 497 02 13 46 », « Garden party », « Walking dinner », « Dîner assis », « Buffet chaud et froid », « Food truck ».

Survol : Accueil, « Demander un devis » et « Appeler… » répondent (`react` pixels/moves selon la cible), détail dans `hover` de chaque report.json.

## Audit (`audit.mjs`, journal `.logs/grains-de-folie-awwwards-revue1-audit.log`)

- Lignes FAIL : 0.
- Nombre de WARN : 2.
  - WARN site : « no robots.txt ».
  - WARN site : « no sitemap ». À noter : le build indique pourtant `sitemap-index.xml` créé dans `sites/grains-de-folie-awwwards/dist`.
- Total de l'audit : « 0 FAIL, 2 WARN ».
- Poids de la page la plus lourde : ~883 KB (HTML 5, JS 61 gz, CSS 6 gz, polices 75, images 737).

## Fichiers modifiés

Aucun fichier source modifié. Seuls les dossiers `.shots-grains-de-folie-awwwards-revue1/`, `.logs/` et le présent fichier sont produits. Rien n'est commité.
