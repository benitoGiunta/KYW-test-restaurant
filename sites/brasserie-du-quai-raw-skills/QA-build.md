# QA build : brasserie-du-quai-raw-skills

Faits uniquement. Serveur local `dist/` sur http://127.0.0.1:4504 (arrêté après usage).

## Build

- `scripts/build-site.mjs sites/brasserie-du-quai-raw-skills` : exit 0, 5 pages, sortie `dist/brasserie-du-quai/raw-skills/`.
- Journal : `.logs/brasserie-du-quai-raw-skills-build-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche | Fichiers |
|---|---|---|---|
| Accueil `/brasserie-du-quai/raw-skills/` | `.shots-brasserie-du-quai-raw-skills-build/home/` | `.shots-brasserie-du-quai-raw-skills-build/home/planche.png` | 41 |
| Carte `/brasserie-du-quai/raw-skills/carte/` | `.shots-brasserie-du-quai-raw-skills-build/brasserie-du-quai-item/` | `.shots-brasserie-du-quai-raw-skills-build/brasserie-du-quai-item/planche.png` | 41 |
| Page introuvable (sonde `__shoot-missing-page-…`) | `.shots-brasserie-du-quai-raw-skills-build/404/` | `.shots-brasserie-du-quai-raw-skills-build/404/planche.png` | 29 |

- Le crawl de l'audit trouve 4 pages (accueil, carte, maison, infos) ; le shoot n'a de dossier que pour l'accueil, la carte et la sonde 404. Pas de capture pour `maison/` ni `infos/`.
- Chaque planche fait 1920 × 5280 px (4 colonnes, 480 px), 19 images.
- `scripts/planche.py` imprime `ignoré 4` et `ignoré 480` : les valeurs de `--colonnes` et `--largeur` sont lues comme fichiers. Les planches sont produites malgré tout.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (`color-contrast` × 2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contrastes à vérifier | 35 | 4 | 0 |
| LCP desktop | 116 ms | 84 ms | 52 ms |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (throttled) | 1552 ms (img) | 1204 ms (img) | 260 ms (p) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| FPS scroll desktop / mobile | 60 / 60 (logiciel headless, plancher) | 60 / 61 | 60 / 60 |
| Cibles tactiles petites desktop / mobile | 8 / 8 | 8 / 8 | 1 / 1 |
| Éléments débordant le viewport (desktop) | 0 | 0 | 0 |
| Survols testés / sans réaction | 7 / 0 | 7 / 0 | 2 / 2 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Cibles petites sur l'accueil et la carte : téléphone, e-mail, « Réserver une table », Instagram, Facebook, liens de navigation (de 57 × 21 à 193 × 21 px, sous 24 × 24 px).

## Audit (`audit.mjs`)

- Résumé : **0 FAIL, 10 WARN**.
- WARN :
  - accueil : titre de 82 caractères (cible ≤ 70) ;
  - accueil et infos : phrase répétée 2 fois « Tous les jours, de 12 h à 14 h 30 et de 18 h à 21 h 30. » ;
  - carte : 4 phrases répétées 2 fois (tartare de saumon 20 €, Les Normandes n°4, Banc d'écailler, Suggestions de saison) ;
  - maison : meta description de 172 caractères (cible 50 à 160) ;
  - site : pas de `robots.txt`, pas de `sitemap`.

## Notes

- Le FPS desktop tourne en headless sur GPU logiciel : plancher, pas une mesure matérielle.
- Aucun fichier source modifié, aucun commit.
