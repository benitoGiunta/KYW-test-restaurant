# QA revue 2 — oh-happy-food / raw-skills

Faits uniquement (captures, rapports et audit sur le build local `dist/oh-happy-food/raw-skills/`, servi sur 127.0.0.1:4504).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue2/home/planche.png` |
| Ateliers (`/ateliers/`) | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue2/oh-happy-food-item/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue2/oh-happy-food-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue2/404/planche.png` |

Rapports : `<dossier>/report.json`. Résumé des captures : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-raw-skills-revue2/summary.json`.

## Chiffres par page

| Mesure | Accueil | Ateliers | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (52 contrast « needs review ») | 0 (47 contrast « needs review ») | 1 serious : `color-contrast`, 2 nœuds `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, requis 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 96 / 1708 | 80 / 1068 | 40 / 216 |
| FPS défilement mobile | 60 | 61 | 60 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments GL cachés bureau | 0 | 0 | 0 |
| Clavier : focus invisible | 3 champs `input` (focus invisible), `stuck: true` | aucun | aucun |
| Clavier : focus sans indicateur visible | aucun | aucun | aucun |
| Texte caché en mouvement réduit | 0, pas de mouvement | 0, pas de mouvement | 0, pas de mouvement |

Notes :
- Accueil, clavier : le parcours Tab s'arrête sur 3 `input` dont le focus n'est pas visible, et le rapport marque `stuck: true`.
- 404, axe : la violation de contraste concerne la mention du pied de page (`.kyw-footer__note`) et un `span` du même ton.
- LCP mobile accueil 1708 ms, sous l'entrée `img.photo` (rapport de bureau : 96 ms).

## Audit (`audit.mjs`, site entier, 4 pages explorées)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap
- Poids de la page la plus lourde : ~1129 Ko (images 1071 Ko).

## Notes de déroulement

- Une première tentative de capture a échoué (`ERR_CONNECTION_REFUSED`) : le serveur local s'était arrêté à la fin de l'appel qui le lançait. Il a été relancé en arrière-plan et la capture complète a été refaite ; les chiffres ci-dessus viennent de cette seconde passe.
- Le crawl ne remonte que 3 pages de captures (accueil, ateliers, 404) ; l'audit en compte 4.
- Le serveur local est arrêté. Aucun fichier source modifié, aucun commit.
