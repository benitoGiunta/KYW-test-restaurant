# QA revue 3 : makimono-raw-skills (faits)

Build : `scripts/build-site.mjs sites/makimono-raw-skills` exit 0, 5 pages, dist/makimono/raw-skills/.
Serveur de test : port 4504 (arrêté après captures).
Captures : `.shots-makimono-raw-skills-revue3/<page>/` (report.json par dossier). Planches : `.shots-makimono-raw-skills-revue3/<page>/planche.png`.
Journaux : `.logs/makimono-raw-skills-revue3-{build,shoot,audit}.log`.

## Pages

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/makimono/raw-skills/` | `.shots-makimono-raw-skills-revue3/home/` | `.shots-makimono-raw-skills-revue3/home/planche.png` |
| La carte `/makimono/raw-skills/carte/` | `.shots-makimono-raw-skills-revue3/makimono-item/` | `.shots-makimono-raw-skills-revue3/makimono-item/planche.png` |
| Page 404 (sonde du crawl, `/__shoot-missing-page-*`) | `.shots-makimono-raw-skills-revue3/404/` | `.shots-makimono-raw-skills-revue3/404/planche.png` |

Note : la sonde 404 est rendue par le gabarit KYW (titre « Page introuvable · KYW »), pas par le gabarit makimono.

## Chiffres par page

| Mesure | Accueil | La carte | 404 (KYW) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious, 70 contrast à vérifier) | 0 (0 serious, 342 contrast à vérifier) | 1 règle `color-contrast` serious, 2 nœuds (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1 < 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 128 / 1364 | 112 / 1276 | 52 / 240 (élément `p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 (« la page d'accueil » 128x20) / 1 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| FPS scroll desktop (pire trame ms) | 60 (17) | 60 (33) | 61 (17) |
| Clavier : ordre de focus | Aller au contenu, accueil, carte, la maison, infos, commander, voir la carte, horaires, téléphone (12 arrêts) | Aller au contenu, accueil, carte, la maison, infos, commander, liste « Creative Box », Sushi Rolls, Nigiri, Create.Your.Roll, Poké Bowls, Create.Your.Bowl | la page d'accueil, « Réalisé par », sortie du body |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | oui (« Aller au contenu ») | oui | non |

Notes des rapports : le FPS desktop est mesuré en headless sur GPU logiciel (plancher, pas mesure matérielle) ; le mobile tourne avec ralentissement CPU x4 et 4G lente.

## Audit (`audit.mjs`)

- Crawl : 4 pages, http://127.0.0.1:4504/makimono/raw-skills/
- Page la plus lourde : /makimono/raw-skills/carte/, ~812 KB ; html 9, JS 1 (gz), CSS 6 (gz), polices 40, images 755
- **FAIL : 0**
- **WARN : 6**
  1. `/makimono/raw-skills/` : 4 tirets em/en dans le texte visible
  2. `/makimono/raw-skills/carte/` : 4 tirets em/en dans le texte visible
  3. `/makimono/raw-skills/la-maison/` : 4 tirets em/en dans le texte visible
  4. `/makimono/raw-skills/infos/` : 7 tirets em/en dans le texte visible
  5. site : pas de robots.txt
  6. site : pas de sitemap (le build produit pourtant `sitemap-index.xml` dans dist, à vérifier côté chemin servi)

## Lignes FAIL

Aucune.
