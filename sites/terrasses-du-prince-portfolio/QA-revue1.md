# QA revue 1 : Les Terrasses du Prince, portfolio

Faits mesurés (captures, audit, report.json). Aucune analyse de design. Serveur local `dist/` sur le port 4501, arrêté après usage.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terrasses-du-prince/portfolio/` | `.shots-terrasses-du-prince-portfolio-revue1/home/` | `.shots-terrasses-du-prince-portfolio-revue1/home/planche.png` |
| Carte (item) `/terrasses-du-prince/portfolio/carte/` | `.shots-terrasses-du-prince-portfolio-revue1/terrasses-du-prince-item/` | `.shots-terrasses-du-prince-portfolio-revue1/terrasses-du-prince-item/planche.png` |
| 404 `/__shoot-missing-page-*` | `.shots-terrasses-du-prince-portfolio-revue1/404/` | `.shots-terrasses-du-prince-portfolio-revue1/404/planche.png` |

Le rapport de captures est `.shots-terrasses-du-prince-portfolio-revue1/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds) |
| Contraste à vérifier (axe) | 4 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 80 / 1052 | 160 / 1036 | 52 / 228 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol : changement de couleur seul | 5 | 0 | 0 |
| Texte caché (reduced motion) | 0 | 0 | 0 |

Détails :
- 404, axe `color-contrast` : `.kyw-footer__note` et `span` en `#6b787d` sur `#fbfaf8`, ratio 4,36:1, 4,5:1 requis.
- 404, petite cible : « la page d'accueil », 128x20 (desktop et mobile).
- Accueil, survol : 5 cibles changent seulement de couleur ; exemple : `button "Lunch en semaine"` (shot h-02).
- Accueil, 4 contrastes à vérifier manuellement (axe, « needs review »).

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 8 WARN**. 6 pages crawlées ; poids max : `/salle/`, ~991 KB.
- 6 WARN identiques : « sentence repeated 2x : "Midi et soir, sauf le samedi midi" » sur `/`, `/carte/`, `/formules/`, `/salle/`, `/histoire/`, `/reservation/`.
- 2 WARN site : pas de `robots.txt`, pas de `sitemap`.

## Lignes FAIL

Aucune.

## Notes de procédure

- Le shoot a traité 3 dossiers (home, terrasses-du-prince-item, 404) ; l'audit a crawlé 6 pages.
- Les 6 WARN de phrase répétée et les 2 WARN site ne sont pas repris dans les captures.
