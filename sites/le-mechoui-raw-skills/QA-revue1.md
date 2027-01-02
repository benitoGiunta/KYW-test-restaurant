# QA revue 1 — le-mechoui / raw-skills (faits)

Build : exit 0 (5 pages, sitemap créé). Serveur local http://127.0.0.1:4504/le-mechoui/raw-skills/ (arrêté après les captures).
Journaux : .logs/le-mechoui-raw-skills-revue1-{build,shoot,audit}.log

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (home) | .shots-le-mechoui-raw-skills-revue1/home/ (40 fichiers) | .shots-le-mechoui-raw-skills-revue1/home/planche.png |
| Carte (le-mechoui-item, /carte/) | .shots-le-mechoui-raw-skills-revue1/le-mechoui-item/ (40 fichiers) | .shots-le-mechoui-raw-skills-revue1/le-mechoui-item/planche.png |
| 404 (page inexistante volontaire) | .shots-le-mechoui-raw-skills-revue1/404/ (28 fichiers) | .shots-le-mechoui-raw-skills-revue1/404/planche.png |

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) ; 26 contraste à vérifier | 0 (0 grave) ; 23 contraste à vérifier | 1 règle color-contrast (grave), 2 nœuds : .kyw-footer__note et span, #6b787d sur #fbfaf8 = 4,36:1 (seuil 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 64 / 1124 | 56 / 912 | 28 / 240 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Clavier : arrêts de tabulation / focus visible absent / focus invisible / blocage | 12 / 0 / 0 / non | 12 / 0 / 0 / non | 3 / 0 / 0 / non |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Notes : FPS bureau (headless, GPU logiciel) non représentatif ; FPS mobile 61 (pire trame 17 ms) sur accueil et carte.

## Audit (audit.mjs)

- 4 pages explorées par le crawl depuis la racine ; poids de la page la plus lourde : ~220 KB (racine).
- Lignes FAIL : aucune (0 FAIL).
- WARN : 2 (résumé de l'audit « 0 FAIL, 2 WARN ») : « no robots.txt », « no sitemap ».
