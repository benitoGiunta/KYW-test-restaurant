# QA build : kolanta-raw-skills (phase test)

Build : `sites/kolanta-raw-skills` → `dist/kolanta/raw-skills/`, exit 0, 5 pages construites (sitemap créé).
Serveur local : port 4504 (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/kolanta/raw-skills/` | `.shots-kolanta-raw-skills-build/home/` | `.shots-kolanta-raw-skills-build/home/planche.png` |
| Carte `/kolanta/raw-skills/carte/` | `.shots-kolanta-raw-skills-build/kolanta-item/` | `.shots-kolanta-raw-skills-build/kolanta-item/planche.png` |

Remarques sur la capture :
- `shoot.mjs --crawl` n'a produit des dossiers que pour l'accueil et la carte, plus une sonde 404 (`__shoot-missing-page`, sans dossier). Le crawl de l'audit a trouvé 4 pages (dont `/maison/` et `/infos/`) : ces deux pages n'ont pas de captures.
- `planche.py` a ignoré `--colonnes 4` et `--largeur 480` (traités comme des fichiers) ; les planches ont été produites avec les réglages par défaut, 1920 px de large, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe (sérieuses) | 2 | 2 |
| CLS desktop | 0 | 0 |
| CLS mobile | 0 | 0 |
| LCP desktop | 92 ms (img.arche__img) | 80 ms (img.arche__img) |
| LCP mobile | 948 ms (img.arche__img) | 912 ms (img.arche__img) |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Cibles tactiles petites | 1 (« Réserver une table », 219x22) | 1 (même lien) |
| FPS défilement desktop / mobile (capture) | 60 / 61 | 60 / 61 |
| Éléments sans focus visible | 0 | 0 |
| Focus invisible / piège clavier | 0 / non | 0 / non |
| Survol sans changement | 0 | 0 |
| Lien d'évitement en premier focus | non | non |

Violations axe :
- `aria-prohibited-attr` (serious), 1 nœud : `.pied__semaine` (identique sur les deux pages).
- `color-contrast` (serious), 1 nœud : `.est-ferme`, texte `#2a0e14` sur `#6c474c`, ratio 2,25:1 (minimum 4,5:1) (identique sur les deux pages).

Sonde 404 (non rattachée à une page) : 0 erreur, 1 violation axe `color-contrast` (2 nœuds), 2 survols sans changement.

## Audit (`audit.mjs`)

- 0 FAIL, 4 WARN.
- WARN `/kolanta/raw-skills/` : phrase répétée 2 fois : « Chaussée de Dinant 717, 5100 Wépion ».
- WARN `/kolanta/raw-skills/infos/` : même phrase répétée 2 fois.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build a pourtant créé `sitemap-index.xml` ; à vérifier.)
- Audit : 4 pages crawlées ; poids de la page la plus lourde `/kolanta/raw-skills/maison/` : environ 757 Ko (images 709).

Journaux : `.logs/kolanta-raw-skills-build-build.log`, `.logs/kolanta-raw-skills-build-shoot.log`, `.logs/kolanta-raw-skills-build-audit.log`.
