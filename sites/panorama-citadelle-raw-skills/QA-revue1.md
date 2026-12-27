# QA revue 1 : panorama-citadelle, variante raw-skills

Faits uniquement (build, captures, audit local sur http://127.0.0.1:4504/panorama-citadelle/raw-skills/).

## Build

- `scripts/q.sh … build-site` : exit 0, 5 pages construites, sortie dans `dist/panorama-citadelle/raw-skills/`.

## Captures

Dossiers (report.json dans chacun) et planches (contact sheet, défauts de `scripts/planche.py`) :

| Page | Dossier | Planche | Captures |
|---|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue1/home/planche.png` | 40 fichiers |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue1/panorama-citadelle-item/` | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue1/panorama-citadelle-item/planche.png` | 40 fichiers |
| 404 | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-revue1/404/planche.png` | 28 fichiers |

Note : `shoot.mjs --crawl --nav` a capturé 3 dossiers ; l'audit a crawlé 4 pages (dont `/lieu/` et `/infos/`), sans dossier de captures pour celles-ci.
Note : `scripts/planche.py` lit la valeur de chaque option comme un fichier (`--colonnes 4` devient « 4 » introuvable) : planches faites sans options, 1920 px de large, 8526 px de haut.

## Chiffres des report.json

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier (axe) | 33 | 163 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 96 / 864 | 88 / 912 | 36 / 232 |
| Chargement load desktop / mobile (ms) | 43 / 2528 | 40 / 1433 | 17 / 404 |
| Fin du chargement (loader) desktop | null (pas de loader) | null | null |
| Première image stable desktop (ms) | 2699 | 2404 | 2154 |
| FPS scroll desktop / mobile (pire trame ms) | 60 (33) / 61 (17) | 61 (17) / 61 (17) | 61 (17) / 61 (17) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 1 / 1 : « 081 84 11 34 98x17 » | 1 / 1 : même cible | 1 / 1 : « la page d'accueil 128x20 » |
| Clavier : pile de focus stuck / focus invisible / sans focus visible | non / 0 / 0 | non / 0 / 0 | non / 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : éléments sans changement (noHoverChange) | 0 | 0 | 2 : `h-01 a « la page d'accueil »`, `h-02 a « Réalisé par »` |
| Titre (desktop) | « Le Panorama · Brasserie sous les platanes de la Citadelle de Namur » | « La carte · Le Panorama, Citadelle de Namur » | « Page introuvable · KYW » |
| H1 | « Dîner sous les platanes de la Citadelle » | « La carte de la brasserie » | « Page introuvable » |
| WebGL activé | non | non | non |
| Mouvement réduit : écran encore animé après 1,5 s | non | non | non |

## Audit (`audit.mjs`, site entier)

- Pages crawlées : 4 ; page la plus lourde : `/panorama-citadelle/raw-skills/lieu/`, environ 1213 Ko (html 5, JS 1 gz, CSS 6 gz, polices 36, images 1165).
- Résultat : 0 FAIL, 3 WARN.
- WARN 1 : pas de `robots.txt` (site).
- WARN 2 : pas de sitemap (site).
- WARN 3 : `/panorama-citadelle/raw-skills/infos/` : image `07-facade-pavillon` de 513 Ko (compression AVIF/WebP possible, variante plus petite).
