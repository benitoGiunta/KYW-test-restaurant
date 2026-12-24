# QA build : avocats-heger-awwwards (passe build, avocat-v1)

Build : `scripts/build-site.mjs sites/avocats-heger-awwwards` → exit 0, 7 pages construites, `dist/avocats-heger/awwwards/`.
Serveur local : `serve.mjs dist --port 4502`, arrêté après la passe.
Captures : `shoot.mjs --crawl --nav` → 3 dossiers (le crawl de capture n'a pas suivi toutes les pages ; l'audit en a crawlé 6).
Journaux : `.logs/avocats-heger-awwwards-build-*.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocats-heger/awwwards/` | `.shots-avocats-heger-awwwards-build/home/` | `.shots-avocats-heger-awwwards-build/home/planche.png` |
| `/avocats-heger/awwwards/matieres/` | `.shots-avocats-heger-awwwards-build/avocats-heger-item/` | `.shots-avocats-heger-awwwards-build/avocats-heger-item/planche.png` |
| 404 (page inexistante, test de la capture) | `.shots-avocats-heger-awwwards-build/404/` | `.shots-avocats-heger-awwwards-build/404/planche.png` |

Note : `planche.py` n'a pas reconnu `--colonnes` et `--largeur` (traités comme fichiers, « ignoré »). Les planches sont produites avec la disposition par défaut (1920 px de large, 19 images chacune).

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) ; 9 contrastes à vérifier | 0 (0 grave) ; 5 contrastes à vérifier | 1 (`color-contrast`, grave, 2 nœuds) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (élément) | 68 ms (h1.display) | 48 ms (h1.display) | 40 ms (p) |
| LCP mobile (élément) | 764 ms (p.lead) | 780 ms (p.lead) | 216 ms (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 0 (« la page d'accueil » 128x20 sur 404) |
| Éléments GL cachés | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus clavier absent (noVisibleFocus) | 0 | 0 | 0 |
| Focus bloqué (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 2 | 2 |
| Survol changeant seulement la couleur | 3 | 3 | 0 |
| Mouvement en réduit (moving) | non | non | non |
| Texte caché en réduit | 0 | 0 | 0 |
| Mouvement au repos | non | non | non |

Vitesse de défilement : 60 img/s, pire trame 17 ms sur les pages mesurées.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 7
  - `/avocats-heger/awwwards/matieres/` : phrase répétée 6 fois « Appeler au sujet de cette matière »
  - `/avocats-heger/awwwards/cabinet/` : « Avocat collaborateur au barreau de Namur » (3 fois) ; « Droit des assurances et des responsabilités » (4 fois) ; « Droit de l’indemnisation des dommages corporels » (2 fois) ; « Droit du bail et des conflits de voisinage » (2 fois)
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Crawl : 6 pages. Page la plus lourde : `/avocats-heger/awwwards/rendez-vous/`, environ 146 Ko (HTML 3, JS 61 Ko gz, CSS 5 Ko gz, polices 34, images 43).
