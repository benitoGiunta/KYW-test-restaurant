# QA build : bord-o-wepion / legacy

Source : `sites/bord-o-wepion-legacy/`, build `dist/bord-o-wepion/legacy/`, serveur local `http://127.0.0.1:4503/bord-o-wepion/legacy/`.
Build : exit 0, 5 pages générées (404, carte, écailler, accueil, réservation).
Captures : `.shots-bord-o-wepion-legacy-build/` (3 dossiers de pages). Audit : `0 FAIL, 30 WARN`.

## Pages captées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bord-o-wepion/legacy/` | `.shots-bord-o-wepion-legacy-build/home/` | `.shots-bord-o-wepion-legacy-build/home/planche.png` |
| Carte `/carte/` | `.shots-bord-o-wepion-legacy-build/bord-o-wepion-item/` | `.shots-bord-o-wepion-legacy-build/bord-o-wepion-item/planche.png` |
| 404 (page inexistante, test volontaire) | `.shots-bord-o-wepion-legacy-build/404/` | `.shots-bord-o-wepion-legacy-build/404/planche.png` |

Non captées : `/ecailler/` et `/reservation/` (le crawl en a trouvé 4 pages, le shoot n'en a traité que 3).

## Mesures (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 |
| Contrastes à vérifier (axe) | 6 | 0 | 0 |
| LCP bureau (ms) | 80 | 116 | 56 |
| LCP mobile, ralenti (ms) | 956 | 1216 | 216 |
| CLS bureau | 0 | 0,012 | 0 |
| CLS mobile | 0 | 0 | 0 |
| FPS défilement bureau (headless) | 59 | 60 | 60 |
| FPS défilement mobile | 60 | 60 | 61 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Petites cibles bureau / mobile | 2 / 0 | 3 / 1 | 1 / 1 |
| Éléments cachés (GL, texte) | 0 / 0 | 0 / 0 | 0 / 0 |
| Mouvement réduit : texte caché / animé | 0 / non | 0 / non | 0 / non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : piège | non | non | non |
| Survols (cibles testées) | 6 | 3 | 2 |
| H1 | « Une brasserie nouvelle génération » | « La carte » | « Page introuvable » |

## Violations axe

- 404 : `color-contrast` (sérieux), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (exigé 4,5:1).
- Accueil : 6 contrastes à vérifier (non bloquants, axe ne peut pas trancher).

## Audit

- FAIL : 0
- WARN : 30

## Notes d'outillage

- `scripts/planche.py` lit `--colonnes` et `--largeur` comme fichiers : il affiche « ignoré 4 » et « ignoré 480 ». Les planches sont tout de même produites (1920 px de large, 4 colonnes de 480 px, 19 images chacune).
- `curl` refusé par le hook de sobriété hors enveloppe : passer par `scripts/q.sh`.
