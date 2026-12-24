# QA build : rive-avocats-awwwards (variante awwwards, passe build)

Serveur : `dist/` servi sur http://127.0.0.1:4502/rive-avocats/awwwards/ (arrêté après la capture).
Build : `scripts/build-site.mjs`, exit 0, 7 pages construites, sitemap créé.

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /rive-avocats/awwwards/ | `.shots-rive-avocats-awwwards-build/home/` | `.shots-rive-avocats-awwwards-build/home/planche.png` |
| Matières | /rive-avocats/awwwards/matieres/ | `.shots-rive-avocats-awwwards-build/rive-avocats-item/` | `.shots-rive-avocats-awwwards-build/rive-avocats-item/planche.png` |
| 404 (page inexistante) | /__shoot-missing-page-… | `.shots-rive-avocats-awwwards-build/404/` | `.shots-rive-avocats-awwwards-build/404/planche.png` |

Note : `shoot.mjs --crawl --nav` a capturé 3 pages ; `audit.mjs` en a crawlé 6. Les planches ont été produites par `planche.py` avec 19 vignettes chacune ; les options `--colonnes` et `--largeur` n'ont pas été reconnues (lues comme fichiers, ignorées), la planche est sortie en 1920 × 5280.

## Chiffres des report.json

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 règle (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à vérifier (contraste) | 5 | 1 | 0 |
| LCP desktop | 516 ms (`p.chapo`) | 32 ms (`h2.traversee__nom`) | 32 ms (`p`) |
| LCP mobile (throttled) | 2132 ms (`p.chapo`) | 1848 ms (`p.chapo`) | 236 ms (`p`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites (mobile) | 1 (« Rencontrer l’équipe », 150×21) | 7 (noms des avocates, 131×21) | 1 (« la page d’accueil », 128×20) |
| Cibles tactiles petites (desktop) | 0 | 0 | 0 |
| Focus clavier sans contour visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Survol sans changement visuel | 3 cibles sur 7 | 5 cibles sur 7 | 2 cibles sur 2 |
| Mouvement en réduit (texte masqué / animé) | 0 / non | 0 / non | 0 / non |
| FPS défilement desktop (software GPU) | 60 | 60 | 60 |

Premier arrêt clavier de l’accueil : lien « Aller au contenu ».

## Audit (audit.mjs)

- 6 pages crawlées, page la plus lourde : `/rive-avocats/awwwards/` (~492 Ko ; HTML 4, JS 60 gz, CSS 4 gz, polices 55, images 368).
- Résultat : **0 FAIL, 4 WARN**.
  - `/rive-avocats/awwwards/matieres/` : phrase répétée 3 fois, « Me Juliette Richir et Me Violaine Velle ».
  - `/rive-avocats/awwwards/rendez-vous/` : saut de niveau de titre h1 → h3.
  - site : pas de robots.txt.
  - site : pas de sitemap (sitemap généré par le build dans `dist/`, non détecté par l’audit).

## Logs

- Build : `.logs/rive-avocats-awwwards-build-build.log`
- Captures : `.logs/rive-avocats-awwwards-build-shoot.log`
- Audit : `.logs/rive-avocats-awwwards-build-audit.log`
- Serveur : `.logs/serve-awwwards.log` (PID 15055, arrêté)
