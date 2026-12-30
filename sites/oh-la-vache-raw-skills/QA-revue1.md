# QA revue 1 : oh-la-vache / raw-skills (captures)

Build : `sites/oh-la-vache-raw-skills` → `dist/oh-la-vache/raw-skills/` (exit 0, 5 pages construites).
Serveur local : `dist` sur http://127.0.0.1:4504/oh-la-vache/raw-skills/ (arrêté après les captures).
Journaux : `.logs/oh-la-vache-raw-skills-revue1-{build,shoot,audit}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/oh-la-vache/raw-skills/` | `.shots-oh-la-vache-raw-skills-revue1/home/` | `.shots-oh-la-vache-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` | `.shots-oh-la-vache-raw-skills-revue1/oh-la-vache-item/` | `.shots-oh-la-vache-raw-skills-revue1/oh-la-vache-item/planche.png` |
| Page introuvable (sonde `shoot`) | `.shots-oh-la-vache-raw-skills-revue1/404/` | `.shots-oh-la-vache-raw-skills-revue1/404/planche.png` |

Résumé des captures : `.shots-oh-la-vache-raw-skills-revue1/summary.json`. Le shoot a couvert 3 dossiers (accueil, carte, sonde 404). Les pages `/maison/` et `/infos/` sont dans le crawl de l'audit mais n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (color-contrast) |
| Axe : contraste à vérifier | 12 | 9 | 0 |
| LCP bureau | 104 ms | 140 ms | 32 ms |
| LCP mobile (throttled) | 1564 ms | 3440 ms | 256 ms |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement bureau / mobile | 61 / 60 | 58 / 60 | 60 / 61 |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus piégé | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans réaction (sur cibles testées) | 0 / 7 | 0 / 7 | 2 / 2 |

Détails utiles :
- Axe 404 : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).
- Cible petite 404 : « la page d'accueil » 128×20 px (bureau et mobile).
- Accueil : LCP desktop et mobile sur une `img`. Carte : LCP sur une `img` (mobile 3440 ms).
- Clavier accueil : 12 arrêts, premier arrêt « Aller au contenu ». Clavier carte : premier arrêt « Aller au contenu », même tête de navigation (nombre total d'arrêts non relevé dans cette passe).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**. Crawl de 4 pages.

WARN :
- `/oh-la-vache/raw-skills/` : 2 tirets em/en dans le texte visible
- `/oh-la-vache/raw-skills/carte/` : 2 tirets em/en
- `/oh-la-vache/raw-skills/maison/` : 2 tirets em/en
- `/oh-la-vache/raw-skills/infos/` : 9 tirets em/en
- site : pas de `robots.txt`
- site : pas de `sitemap`

Poids : page la plus lourde `/maison/`, ~1029 KB (images 975 KB, polices 43 KB, CSS 6 fichiers, JS 1 fichier gzip).

## Non vérifié dans cette passe

- Planches non relues visuellement (hors périmètre de cet agent).
- Les 12 et 9 contrastes « à vérifier » (accueil, carte) ne sont pas tranchés par axe.
