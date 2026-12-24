# QA revue 1 — avocat-boudry, variante portfolio (avocat-v1)

Faits uniquement, extraits des `report.json` et de l'audit. Build : `dist/avocat-boudry/portfolio/`. Serveur local : `http://127.0.0.1:4501/avocat-boudry/portfolio/` (arrêté après la session).

Périmètre des captures : 3 dossiers (home, `matieres/` nommé `avocat-boudry-item`, 404). L'audit a crawlé 11 pages ; les 8 autres ne sont pas capturées.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-boudry/portfolio/` | `.shots-avocat-boudry-portfolio-revue1/home/` | `.shots-avocat-boudry-portfolio-revue1/home/planche.png` |
| `/matieres/` | `.shots-avocat-boudry-portfolio-revue1/avocat-boudry-item/` | `.shots-avocat-boudry-portfolio-revue1/avocat-boudry-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `.shots-avocat-boudry-portfolio-revue1/404/` | `.shots-avocat-boudry-portfolio-revue1/404/planche.png` |

## Chiffres par page

| Mesure | Accueil | /matieres/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe serious/critical | 0 | 0 | 1 (`color-contrast`, serious) |
| Contraste « à vérifier » | 204 | 37 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | non mesuré / non mesuré |
| LCP desktop (élément) | 92 ms (h1) | 72 ms (h1) | 28 ms (p) |
| LCP mobile (élément) | 1116 ms (p) | 1024 ms (p) | 208 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop | 8 (dont § 1 à § 7, 17x22 px) | 0 | 1 (« la page d'accueil », 128x20) |
| Cibles tactiles petites mobile | 0 | 0 | 1 |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché en mouvement réduit | 0 | — | — |
| Mouvement réduit (`moving`) | false | — | — |

Clavier (accueil) : aucun focus invisible, aucun élément sans focus visible, pas de piège de focus (`stuck` false), 12 arrêts de tabulation. Le lien d'évitement « Aller au contenu » apparaît en premier dans les arrêts, mais le drapeau `skipLinkFirst` vaut `false` : à vérifier.

FPS desktop : sous rendu logiciel headless, valeur plancher seulement (note du rapport).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. 11 pages crawlées ; page la plus lourde `/avocat-boudry/portfolio/` (~241 KB ; HTML 7, JS 7 gz, CSS 6 gz, polices 142, images 78).

WARN :
1. `/avocat-boudry/portfolio/` : phrase répétée 3 fois, « Sur rendez-vous, y compris le samedi. »
2. `/avocat-boudry/portfolio/` : phrase répétée 7 fois, « § 1 § 2 § 3 § 4 § 5 § 6 § 7 »
3. `/avocat/` : phrase répétée 2 fois, « Sur rendez-vous, y compris le samedi. »
4. `/contact/` : phrase répétée 2 fois, « Sur rendez-vous, y compris le samedi. »
5. `/ouvrir-un-dossier/` : phrase répétée 2 fois, « Sur rendez-vous, y compris le samedi. »
6. site : pas de `robots.txt`
7. site : pas de `sitemap`

Le build a écrit `sitemap-index.xml` dans `sites/avocat-boudry-portfolio/dist` (log de build). La cause du WARN « no sitemap » n'a pas été vérifiée.
