# QA revue 1 : de-vous-a-nous (portfolio)

Phase : test · Rôle : captures · Passe : revue1. Faits seulement, sans analyse de design.

Build : `dist/de-vous-a-nous/portfolio/` construit sans erreur (7 pages). Serveur local : port 4501, arrêté après contrôle.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-revue1/home/planche.png` |
| Menu (`/menu/`, gabarit item) | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-revue1/de-vous-a-nous-item/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-revue1/de-vous-a-nous-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-revue1/404/planche.png` |

Remarque : `scripts/planche.py` n'a pas pris en compte `--colonnes 4 --largeur 480` (il les a lus comme fichiers, « ignoré 4 », « ignoré 480 »). Les planches produites font 1920 x 5280 px, 19 images chacune.

Le crawl n'a produit que 3 dossiers de captures (un par type de gabarit). L'audit a parcouru 6 pages (voir plus bas).

## Chiffres par page

| Mesure | Accueil | Menu | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`) |
| Contrastes à vérifier (`contrastNeedsReview`) | 23 | 3 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 132 (img) | 68 (p) | 44 (p) |
| LCP mobile (ms) | 1344 (`p.hero__accroche`) | 1200 (p) | 248 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 0 / 1 |
| Éléments masqués dans le canvas WebGL | 0 | 0 | 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Survol : cibles testées / sans changement / couleur seule | 7 / 0 / 1 | 6 / 0 / 0 | 2 / 2 / 0 |
| Curseur suiveur | oui | oui | non |
| FPS défilement bureau (logiciel, plancher) | 60 | 60 | n/d |

Détails utiles :
- Accueil, survol : `h-02 button "La salle à la fresque"` (changement de couleur seul).
- 404, axe `color-contrast` : 1 violation, sérieuse.
- 404, cible trop petite sur mobile : `la page d'accueil` 128x20 px.
- 404, survol sans changement : `la page d'accueil` et `Réalisé par` (liens).
- Accueil, `h1` : « DE VOUS À NOUS » (affiché sur quatre lignes).

## Audit (`audit.mjs`, 6 pages crawlées)

Résultat : **0 FAIL, 7 WARN**. Poids de la page la plus lourde : `/de-vous-a-nous/portfolio/`, environ 1269 Ko (images 1141 Ko, police 109 Ko, 7 scripts gz, 6 feuilles de style gz).

WARN :
1. `/de-vous-a-nous/portfolio/` : phrase répétée 2 fois, « mercredi, jeudi, vendredi et dimanche, 12:00 à 14:00 ».
2. `/de-vous-a-nous/portfolio/` : phrase répétée 2 fois, « mercredi, jeudi, vendredi et samedi, 19:00 à 21:00 ».
3. `/de-vous-a-nous/portfolio/` : phrase répétée 2 fois, « lundi, mardi, samedi midi et dimanche soir ».
4. `/de-vous-a-nous/portfolio/carte/` : phrase répétée 2 fois, « Filet de biche +4 €, fromages à la place du dessert +12 € ».
5. `/de-vous-a-nous/portfolio/reservation/` : phrase répétée 3 fois, « 12:00 à 14:00, 19:00 à 21:00 ».
6. Site : pas de `robots.txt`.
7. Site : pas de `sitemap`.

Fichiers de référence : `/home/user/KYW-test-restaurant/.logs/de-vous-a-nous-portfolio-revue1-audit.log` (journal complet), rapports : `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-portfolio-revue1/<page>/report.json`.

## Points à noter pour la passe suivante

- Le `robots.txt` et le `sitemap` sont signalés absents par l'audit. Le build indique pourtant avoir créé `sitemap-index.xml` (dans `sites/de-vous-a-nous-portfolio/dist`) ; la raison pour laquelle l'audit ne le trouve pas n'a pas été vérifiée.
- Le LCP mobile de l'accueil (1344 ms) est nettement au-dessus du LCP bureau (132 ms), la mesure mobile étant faite en ralentissement CPU 4x.
