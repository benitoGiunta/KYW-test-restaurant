# QA revue 3 — atelier-de-bossime / raw-skills

Build : `scripts/q.sh atelier-de-bossime-raw-skills-revue3-build` : exit 0, `dist/atelier-de-bossime/raw-skills/`, 5 pages.
Serveur local : port 4504, arrêté après les captures.
Captures : `crawl --nav`, 3 pages. Audit : `audit.mjs` sur la page d'accueil, 4 pages crawlées.

## Pages

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/atelier-de-bossime/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue3/home/planche.png` |
| Fiche `atelier-de-bossime-item` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue3/atelier-de-bossime-item/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue3/atelier-de-bossime-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue3/404/planche.png` |

Planches : 19 images chacune, 3 colonnes, 640 px (valeurs par défaut, voir note).

## Chiffres par page

| Mesure | Accueil | Fiche | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious, 10 contrast à revoir) | 0 (0 serious, 18 contrast à revoir) | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 48 / 1228 | 48 / 988 | 36 / 216 |
| Chargement load desktop / mobile (ms) | 49 / 1203 | 29 / 1039 | 20 / 396 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Élément GL masqué | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 61 / 60 | 60 / 61 | 60 / 60 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / animations actives | 0 / non | 0 / non | 0 / non |

Détails clavier : l'accueil a 12 arrêts de tabulation, la fiche 12, le 404 3 (dont « focus left the page » sur le corps).
Le lien d'évitement « Aller au contenu » est présent sur l'accueil et la fiche, mais pas en premier (`skipLinkFirst: false`).

## Audit (`audit.mjs`, 4 pages crawlées)

- 0 FAIL, 2 WARN :
  - WARN site : pas de robots.txt
  - WARN site : pas de sitemap
- Poids de la page la plus lourde : ~661 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 56, images 593).

## Notes

- Le script `scripts/planche.py` ne sait pas lire `--colonnes` et `--largeur` : les valeurs `4` et `480` sont prises pour des images (« ignoré »). Les planches sont donc faites avec les valeurs par défaut (3 colonnes, 640 px). Le bug est dans l'analyse des options (`opts=dict(zip(...))`, `args` ne filtre pas les valeurs).
- Les mesures desktop FPS sont faites en headless sur GPU logiciel : plancher, pas mesure réelle (note du rapport).
- Le mobile est simulé à 4x de ralentissement CPU, 4G lente.
- Pas d'analyse de design. Aucun fichier source modifié, aucun commit.
