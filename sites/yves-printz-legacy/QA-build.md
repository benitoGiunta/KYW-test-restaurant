# QA build — yves-printz-legacy (passe build, avocat-v1)

Faits seuls, extraits des `report.json` et de l'audit. Build : `dist/yves-printz/legacy/`, 9 pages construites, sans erreur.
Serveur local : `dist` sur 127.0.0.1:4503 (arrêté après la passe).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yves-printz/legacy/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-build/home/planche.png` |
| Nos valeurs `/nos-valeurs/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-build/yves-printz-item/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-build/yves-printz-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-build/404/planche.png` |

Remarque : les planches ont été faites avec les valeurs par défaut de `planche.py` (3 colonnes, 640 px) ; les options `--colonnes` et `--largeur` ne sont pas lues par le script (elles étaient prises pour des images).
Le crawl (audit) a trouvé 7 pages ; le shoot n'en a capturé que 3 types (accueil, nos-valeurs, 404). Les pages `contact`, `mentions-legales`, `nos-avocats`, `nos-honoraires` n'ont pas de captures dans cette passe.

## Chiffres par page (report.json)

| Mesure | Accueil | Nos valeurs | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| LCP desktop / mobile (ms) | 392 / 728 | 324 / 764 | 40 / 244 |
| CLS desktop / mobile | 0.001 / 0.002 | 0.001 / 0.001 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites | 0 | 0 | 1 (desktop et mobile : « la page d'accueil » 128x20) |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | non |
| Survols testés | 5 | 5 | 5 |
| Mouvement en réduit | 0 texte masqué, pas de mouvement | idem | idem |

Détails utiles :
- Accueil, tab order : 12 arrêts, premier « Aller au contenu » (lien d'évitement) ; pas de focus invisible.
- Nos valeurs : 12 arrêts, mêmes intitulés de navigation ; le dernier arrêt est « Prendre rendez-vous ».
- 404 : violation color-contrast sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, requis 4,5:1). Le titre de la page 404 est « Page introuvable · KYW » (gabarit KYW, pas le site).
- Scroll FPS (desktop, headless) : 60 fps, pire trame 17 ms, sur les trois pages. Mesure indicative : rendu logiciel.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 51 WARN**.
- Aucune ligne FAIL de contenu (le seul « FAIL » du journal est le résumé « 0 FAIL, 51 WARN »).
- WARN observés dans les 40 dernières lignes du journal (le journal complet a 51 WARN au total, non détaillés ici) :
  - polices `.ttf`/`.otf` livrées (par exemple `S6uyw4BMUTPHvxk.ttf`) sur `contact`, `mentions-legales`, `nos-honoraires` : conseil « utiliser woff2 » ;
  - « fonts 467 KB (fewer weights, variable font, subset) » sur `nos-avocats`, `nos-honoraires`, `contact`, `mentions-legales`.
- Poids : page la plus lourde `/yves-printz/legacy/` environ 686 KB (HTML 3, JS 1 gz, CSS 5 gz, polices 467 KB, images 210 KB).

Fin du fichier.
