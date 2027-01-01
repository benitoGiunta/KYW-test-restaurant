# QA build : brasserie-entre-nous-raw-skills

Faits extraits des report.json et de l'audit. Aucune analyse de design. Serveur local : `dist/` sur 127.0.0.1:4504, chemin `/brasserie-entre-nous/raw-skills/`.

## Build

- `scripts/build-site.mjs sites/brasserie-entre-nous-raw-skills` : exit 0, 5 pages construites (index, carte, maison, infos, 404), sortie dans `dist/brasserie-entre-nous/raw-skills/`.
- Journal : `.logs/brasserie-entre-nous-raw-skills-build-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-entre-nous/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-build/home/planche.png` |
| Carte `/carte/` (dossier `brasserie-entre-nous-item`) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-build/brasserie-entre-nous-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-build/brasserie-entre-nous-item/planche.png` |
| 404 (page introuvable, capturée par le crawl) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-raw-skills-build/404/planche.png` |

Le crawl n'a capturé que ces 3 dossiers. Les pages `/maison/` et `/infos/` n'ont pas de dossier de captures, mais l'audit les couvre.

## Chiffres par page (shoot)

| Page | Erreurs console | Requêtes en échec | Axe (sérieux) | CLS desktop / mobile | LCP desktop / mobile (ms) | Débordement horizontal | Cibles tactiles petites | Texte caché | Focus sans contour / invisible | Hover sans changement | FPS desktop / mobile | Mouvement réduit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 1 (color-contrast x1) | 0 / 0 | 80 / 800 | non | 8 | 0 | 0 / 0 | 0 | 60 / 60 | non |
| Carte | 0 | 0 | 1 (color-contrast x1) | 0 / 0 | 64 / 764 | non | 7 | 0 | 0 / 0 | 0 | 60 / 60 | non |
| 404 | 0 | 0 | 1 (color-contrast x2) | 0 / 0 | 40 / 220 | non | 1 | 0 | 0 / 0 | 2 | 60 / 61 | non |

Chargement : accueil 48 ms desktop, 1013 ms mobile (throttled) ; carte 32 / 962 ms ; 404 16 / 404 ms.
Éléments cachés (`glHidden`) : aucun. Lien d'évitement en premier : non sur les trois pages. Animation au repos : non.

## Audit (`audit.mjs`, 4 pages, journal `.logs/brasserie-entre-nous-raw-skills-build-audit.log`)

- FAIL : 0
- WARN : 7
  - `/brasserie-entre-nous/raw-skills/` : 5 tirets em/en dans le texte visible
  - `/carte/` : 5 tirets em/en dans le texte visible
  - `/maison/` : 5 tirets em/en dans le texte visible
  - `/infos/` : 11 tirets em/en dans le texte visible
  - `/infos/` : phrase répétée 2 fois, « Rue des Carmes 83, 5000 Namur »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Note : le build a pourtant écrit `sitemap-index.xml` dans `dist/` (journal de build), l'audit ne le trouve pas.
