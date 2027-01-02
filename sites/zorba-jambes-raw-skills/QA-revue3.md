# QA revue 3 — zorba-jambes / raw-skills

Faits mesurés (build, captures, audit). Aucune analyse de design. Sources : `.shots-zorba-jambes-raw-skills-revue3/<page>/report.json`, journal `.logs/zorba-jambes-raw-skills-revue3-audit.log`.

## Build

- `scripts/build-site.mjs sites/zorba-jambes-raw-skills` : exit 0, 5 pages construites, sortie `dist/zorba-jambes/raw-skills/`.
- Serveur statique `dist` sur port 4504 : HTTP 200 sur `/zorba-jambes/raw-skills/`, arrêté après les captures.

## Captures

- Crawl `shoot.mjs --crawl --nav` : 3 pages photographiées (journal : « 3 pages shot »), 103 PNG au total.
- Dossiers de captures et planches (4 colonnes, 480 px) :

| Page | Dossier de captures | Planche |
|---|---|---|
| `/zorba-jambes/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue3/home/planche.png` |
| `/zorba-jambes/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue3/zorba-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue3/zorba-jambes-item/planche.png` |
| page 404 (URL inexistante de capture) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue3/404/planche.png` |

- Chaque planche : 1920 × 5280 px, 19 images.
- Note : `planche.py` affiche « ignoré 4 » et « ignoré 480 » pour les valeurs des options `--colonnes`/`--largeur` (analyse des arguments incomplète dans le script) ; les planches sont produites malgré cela.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Axe « contrast needs review » | 6 | 15 | 0 |
| LCP desktop (ms) | 72 | 76 | 28 |
| LCP mobile (ms) | 1048 | 1092 | 212 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 1 / 1 | 1 / 1 | 1 / 1 |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Mouvement en réduit-mouvement | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| Survol : sans changement / couleur seule | 0 / 0 | 0 / 1 | 2 / 0 |
| Curseur suiveur détecté | non | non | non |

Notes de lecture :
- Le champ `skipLinkFirst` vaut `false` sur les trois pages, alors que la liste des arrêts de tabulation de l'accueil commence par `a "Aller au contenu"`. Le champ et la liste ne concordent pas ; à vérifier dans le script d'audit.
- Les mesures desktop sont faites sous GPU logiciel headless (plancher, non mesure matérielle). Le mobile est à 4x de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 3 WARN. 4 pages explorées, poids le plus lourd : `/zorba-jambes/raw-skills/carte/` (~572 KB ; html 8, JS 1, CSS 6 en gz ; fonts 55 ; images 502).
- WARN 1 : `/zorba-jambes/raw-skills/` — meta description de 173 caractères (cible 50 à 160).
- WARN 2 : site — pas de `robots.txt`.
- WARN 3 : site — pas de `sitemap` (le build a pourtant produit `sitemap-index.xml` dans `dist`).

## Lignes FAIL

Aucune.
