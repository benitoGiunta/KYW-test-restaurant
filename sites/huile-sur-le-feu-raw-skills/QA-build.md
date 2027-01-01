# QA build : huile-sur-le-feu / raw-skills

Faits extraits des journaux et rapports. Aucune analyse de design.

## Build

- Commande : `node scripts/build-site.mjs sites/huile-sur-le-feu-raw-skills`, exit 0, 5 pages construites en 1,63 s.
- Sortie : `dist/huile-sur-le-feu/raw-skills/`.
- Journal : `.logs/huile-sur-le-feu-raw-skills-build-build.log`.

## Captures et planches

Le crawl a produit 3 dossiers de captures (le journal de shoot indique « 3 pages shot »). Les pages `maison/` et `infos/` figurent dans l'audit mais n'ont pas de dossier de captures.

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/huile-sur-le-feu/raw-skills/` | `.shots-huile-sur-le-feu-raw-skills-build/home/` | `.shots-huile-sur-le-feu-raw-skills-build/home/planche.png` |
| Carte | `/huile-sur-le-feu/raw-skills/carte/` | `.shots-huile-sur-le-feu-raw-skills-build/huile-sur-le-feu-item/` | `.shots-huile-sur-le-feu-raw-skills-build/huile-sur-le-feu-item/planche.png` |
| 404 (sonde de page absente) | `/__shoot-missing-page-…` | `.shots-huile-sur-le-feu-raw-skills-build/404/` | `.shots-huile-sur-le-feu-raw-skills-build/404/planche.png` |

- Chaque planche fait 1920 x 5280 px, 19 images.
- Le paramètre `--largeur 480` n'a pas été pris en compte par `planche.py` (message « ignoré 480 »). Les planches sont au format par défaut.
- Index global : `.shots-huile-sur-le-feu-raw-skills-build/summary.json`.

## Chiffres par page (summary.json et report.json)

| Page | axe serious | colorOnly | erreurs | focus invisible | sans focus visible | hover sans changement | petites cibles | texte caché (reduced) | hero stable (ms) | FPS bureau | FPS mobile | CLS mobile | LCP mobile (ms) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3162 | 61 | 61 | 0 | 1024 |
| Carte | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2834 | 61 | 61 | 0 | 1048 |
| 404 | 1 | 0 | 0 | 0 | 2 | 1 | 0 | 0 | 2250 | 60 | 60 | 0 | 272 |

Autres mesures :

- LCP bureau : Accueil 156 ms, Carte 116 ms, 404 56 ms.
- CLS bureau : 0 sur les trois pages.
- Hauteur de page bureau / mobile : Accueil 4015 / 4742 px, Carte 5606 / 10758 px, 404 900 / 844 px.
- Contraste (axe « needs review ») : Accueil 29, Carte 156, 404 0.
- Clavier (arrêts de tabulation) : Accueil 12, Carte 12, 404 3.
- Erreurs console, requêtes en échec, débordement horizontal : aucun champ correspondant dans les rapports. Le champ `errors` du summary vaut 0 sur les trois pages.

Violations axe relevées :

- 404 : `color-contrast`, gravité serious, 2 nœuds. `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis.
- Accueil et Carte : aucune violation serious.

Détail Carte : `colorOnly` = 1 (non détaillé dans le rapport).

Notes du rapport : les FPS bureau tournent en rendu logiciel headless (plancher, pas une mesure matérielle). Les métriques mobiles sont faites à 4x de ralentissement CPU, en 4G lente.

## Audit (audit.mjs)

Résultat : 0 FAIL, 12 WARN.

Lignes WARN :

- `/huile-sur-le-feu/raw-skills/` : `missing twitter:card`
- `/huile-sur-le-feu/raw-skills/` : 4 tirets em/en dans le texte visible
- `/huile-sur-le-feu/raw-skills/` : phrase répétée 2 fois, « Du mardi au samedi, 12 h – 14 h 30 et 18 h – 21 h 15. »
- `/huile-sur-le-feu/raw-skills/` : phrase répétée 2 fois, « Fermé le lundi et le dimanche. »
- `/huile-sur-le-feu/raw-skills/carte/` : `missing twitter:card`
- `/huile-sur-le-feu/raw-skills/carte/` : 2 tirets em/en dans le texte visible
- `/huile-sur-le-feu/raw-skills/maison/` : `missing twitter:card`
- `/huile-sur-le-feu/raw-skills/maison/` : 2 tirets em/en dans le texte visible
- `/huile-sur-le-feu/raw-skills/infos/` : `missing twitter:card`
- `/huile-sur-le-feu/raw-skills/infos/` : 12 tirets em/en dans le texte visible
- site : `no robots.txt`
- site : `no sitemap`

Audit : 4 pages explorées, page la plus lourde `/huile-sur-le-feu/raw-skills/carte/` à environ 812 Ko.

## Serveur

- Lancé sur le port 4504 (PID 22132), puis arrêté par `kill`.
- Journal : `.logs/serve-raw-skills.log`.
