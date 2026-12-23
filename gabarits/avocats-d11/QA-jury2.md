# QA jury 2 : gabarits/avocats-d11

Faits seulement. Aucune source modifiée.

## Build

- Commande : `node scripts/build-site.mjs gabarits/avocats-d11` (journal `.logs/avocats-d11-jury2-build.log`)
- Résultat : succès, 18 pages construites en 2,12 s, sitemap créé dans `gabarits/avocats-d11/dist`.
- Sortie : `dist/gabarits/avocats-d11/`.

## Serveur

- `.claude/skills/awwwards/scripts/serve.mjs dist --port 4520`, PID 6288, arrêté après les contrôles.
- Journal : `.logs/serve-avocats-d11.log`. Réponse HTTP 200 sur `/gabarits/avocats-d11/`.

## Captures

Le `shoot.mjs --crawl --nav` a couvert 3 pages (et non les 17 pages du crawl d'audit) :

| Page | URL | Dossier captures | Planche |
|---|---|---|---|
| Accueil | `/gabarits/avocats-d11/` | `.shots-avocats-d11-jury2/home/` | `.shots-avocats-d11-jury2/home/planche.png` |
| Matières (fiche de gabarit) | `/gabarits/avocats-d11/matieres/` | `.shots-avocats-d11-jury2/gabarits-item/` | `.shots-avocats-d11-jury2/gabarits-item/planche.png` |
| 404 | URL inexistante | `.shots-avocats-d11-jury2/404/` | `.shots-avocats-d11-jury2/404/planche.png` |

Rapports : `.shots-avocats-d11-jury2/<dossier>/report.json`, synthèse : `.shots-avocats-d11-jury2/summary.json`.

Les planches font 1920 x 5280 px, 19 images chacune. Le script `planche.py` a affiché `ignoré 480` : l'option `--largeur 480` n'a pas été reconnue et a été ignorée.

## Chiffres par page

| Indicateur | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` x2) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 144 (span) | 88 (span) | 44 (p) |
| LCP mobile throttlé (ms) | 1220 (span) | 1200 (a.rang) | 248 (p) |
| FPS défilement bureau / mobile | 60 / 59 | 60 / 61 | 61 / 60 |
| Débordement horizontal | non | non | non |
| Petites cibles tactiles | 0 | 0 | 1 (bureau, lien « la page d'accueil » 128x20) |
| Texte caché réduit | 0 | 0 | 0 |
| Éléments de mouvement au repos | oui (`idleMotion` true, idle en haut) | non | non |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Information par couleur seule | 2 | 2 | 0 |
| Hauteur de page bureau / mobile (px) | 7138 / 7600 | 10019 / 13328 | n.d. |

Les 14 captures de défilement, transitions et focus de chaque page sont présentes dans son dossier.

## Audit (`audit.mjs`)

- Bilan : **0 FAIL, 22 WARN**. 17 pages crawlées.
- WARN, phrases répétées (17 lignes) : extraits de citations, noms d'avocats et intitulés de matières répétés sur `/gabarits/avocats-d11/` (4 phrases), `/matieres/` (4 phrases), `/avocats/` (3 phrases) et `/message/...` (4 pages). Liste complète dans le journal de l'audit.
- WARN, titre trop long (> 70 caractères) : `/message/accident-de-la-route/` (72), `/message/tribunal-correctionnel/` (73), `/message/detention-preventive/` (71).
- WARN site : pas de `robots.txt`, pas de `sitemap`. Le sitemap est pourtant créé à l'étape de build (`sitemap-index.xml` dans `dist`) : le contrôle de l'audit ne le retrouve pas.
- Poids de la page la plus lourde (`/avocats/`) : environ 259 Ko.

Journal de l'audit : `.logs/avocats-d11-jury2-audit.log`.
