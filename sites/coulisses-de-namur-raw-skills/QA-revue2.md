# QA revue 2 : coulisses-de-namur / raw-skills

Faits uniquement (build, captures, audit). Serveur : `dist/` sur 127.0.0.1:4504, arrêté après les captures.

## Build

- `scripts/build-site.mjs sites/coulisses-de-namur-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/coulisses-de-namur/raw-skills/`.

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-raw-skills-revue2/`

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /coulisses-de-namur/raw-skills/ | `.shots-coulisses-de-namur-raw-skills-revue2/home/` | `.shots-coulisses-de-namur-raw-skills-revue2/home/planche.png` |
| La carte | /coulisses-de-namur/raw-skills/carte/ | `.shots-coulisses-de-namur-raw-skills-revue2/coulisses-de-namur-item/` | `.shots-coulisses-de-namur-raw-skills-revue2/coulisses-de-namur-item/planche.png` |
| 404 | (URL inexistante) | `.shots-coulisses-de-namur-raw-skills-revue2/404/` | `.shots-coulisses-de-namur-raw-skills-revue2/404/planche.png` |

Les planches ont été produites par `scripts/planche.py` avec les options `--colonnes` et `--largeur` non reconnues (elles ont été lues comme des fichiers, avertissement « ignoré »). Les planches obtenues font 1920 × 5280 px, 19 images chacune.

Les pages `/coulisses/` et `/infos/` sont dans le crawl de l'audit mais n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| axe : needs review contraste | 42 | 53 | 0 |
| LCP desktop | 116 ms (img.scene__photo-img) | 112 ms (h1#titre-carte) | 36 ms (p) |
| LCP mobile | 956 ms (h1#titre-accueil) | 924 ms (h1#titre-carte) | 224 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 1 | 0 / 1 | 1 / 1 |
| FPS défilement desktop / mobile | 61 / 61 | 61 / 61 | 61 / 61 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Mouvement en mouvement réduit (texte caché, animation) | 0 / non | 0 / non | 0 / non |

Détail utile :

- 404, axe color-contrast : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
- Cible tactile petite, mobile : « Les Coulisses, accueil » 118 × 21 px sur l'accueil et sur la carte ; « la page d'accueil » 128 × 20 px sur la 404 (et 1 cible desktop sur la 404, même libellé).
- Titres : accueil « Les Coulisses, à Floreffe » ; carte « La carte, écrite à la craie » ; 404 « Page introuvable ».

## Audit (audit.mjs)

- 4 pages crawlées : `/coulisses-de-namur/raw-skills/`, `carte/`, `coulisses/`, `infos/`.
- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  - tirets em/en dans le texte visible : accueil 5, carte 11, coulisses 3, infos 5 ;
  - site : pas de robots.txt ;
  - site : pas de sitemap (l'audit ne voit pas le `sitemap-index.xml` généré par le build).
- Poids de la page la plus lourde : accueil, ~205 KB ; 4 HTML, 1 JS (gz), 6 CSS (gz), 52 polices, 142 images.

## Notes des rapports

- Les FPS desktop sont mesurés en headless sur GPU logiciel : seulement un plancher.
- Le mobile tourne avec ralentissement CPU 4x et 4G lente.
