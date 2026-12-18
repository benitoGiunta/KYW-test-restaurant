# QA revue 2 : brasserie-126 / legacy (captures, faits)

Build : `scripts/q.sh brasserie-126-legacy-revue2-build` exit 0 (dist/brasserie-126/legacy/, 3 pages : index, privacy, 404).
Serveur : `dist` sur 127.0.0.1:4503, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-126/legacy/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-revue2/home/planche.png` (14 images) |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-legacy-revue2/404/planche.png` (19 images) |

Note : la page `privacy` n'a pas été capturée (le crawl et `--nav` n'ont trouvé aucun lien cliquable vers elle).

## Chiffres (report.json)

| Mesure | Accueil | 404 |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Axe violations | 0 (serious 0, contrastNeedsReview 0) | 1 (serious 1) : `color-contrast`, 2 nœuds |
| LCP desktop / mobile | 376 ms / 756 ms (élément : img) | 32 ms / 216 ms (élément : p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| Chargement (load) desktop / mobile | 747 ms / 1656 ms (mobile throttled) | 20 ms / 404 ms |
| FPS scroll desktop / mobile | 60 / 60 (worst frame 17 ms) | 60 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | non relevé |
| Petites cibles tactiles desktop / mobile | aucune / aucune | 1 : « la page d'accueil » 128x20 (desktop et mobile) |
| WebGL (glOn) desktop | false | non relevé |
| Clavier : focus invisible / sans focus visible / lien d'évitement en premier / blocage | 0 / 0 / non / non (12 arrêts de tabulation) | 0 / 0 / non / non |

Hover : report `home` contient les clés colorOnly, covered, cursorFollower, noHoverChange, targets.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 6
  1. `/brasserie-126/legacy/` : phrase répétée 5 fois « 12 h 00 à 14 h 30 et 18 h 00 à 20 h 30 »
  2. site : pas de robots.txt
  3. site : pas de sitemap
  4. à 6. `/brasserie-126/legacy/` : trois polices en ttf/otf embarquées (use woff2)
- Page crawlée : 1 ; poids de la page la plus lourde ~306 KB (fonts 231, images 65).

## Anomalies d'outillage

- `scripts/planche.py` lit ses options `--colonnes` et `--largeur` de façon incorrecte : leurs valeurs (4, 480) sont prises pour des images (« ignoré 4 », « ignoré 480 »). Les planches ont été produites avec la disposition par défaut (largeur 1920 px). À corriger dans le script.
- Le fichier `.logs/serve-legacy.pid` contenait le PID du shell (24127), pas celui du processus node (24129) ; c'est le PID node qui a été arrêté.
