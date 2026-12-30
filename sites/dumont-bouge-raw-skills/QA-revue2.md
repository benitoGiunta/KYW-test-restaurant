# QA revue 2 : dumont-bouge / raw-skills

Faits uniquement (captures, rapports et audit). Serveur local `dist/` sur le port 4504, arrêté après la passe.

## Build

- `scripts/q.sh dumont-bouge-raw-skills-revue2-build` : exit 0, 5 pages construites, journal `.logs/dumont-bouge-raw-skills-revue2-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/dumont-bouge/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue2/home/planche.png` |
| `/dumont-bouge/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue2/dumont-bouge-item/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue2/dumont-bouge-item/planche.png` |

Le crawl a trouvé 4 pages, shoot.mjs en a capturé 3. Seuls les dossiers `home/` et `dumont-bouge-item/` existent ; le troisième état n'a pas de dossier séparé (un `summary.json` est présent à la racine du dossier de captures). La planche a été produite sans les options `--colonnes` et `--largeur` (le script les a lues comme des fichiers, avertissements « ignoré » dans les journaux `.logs/dumont-bouge-raw-skills-revue2-planche-*.log`) ; elle fait 1920 × 5280 px, 19 images.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Axe : violations | 0 (serious 0) | 0 (serious 0) |
| Axe : contrastNeedsReview | 21 | 22 |
| LCP bureau (ms) | 104 | 72 |
| LCP mobile (ms, 4G lent, CPU x4) | 1604 | 1124 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 1 / 0 | 0 / n.d. |
| Clavier : focus sans contour visible | 0 | 0 |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non |
| Clavier : lien d'évitement en premier | non | non |
| Mouvement réduit : texte caché / mouvement | 0 / non | 0 / non |
| FPS défilement bureau (pire trame ms) | 60 (33) | n.d. |
| FPS défilement mobile (pire trame ms) | 61 (17) | n.d. |

Détail utile :
- Accueil, cible petite (bureau) : « Toute la carte du tea-room », 202 × 23 px.
- Carte, ordre de tabulation : l'élément de saisie `input` (libellé accessible « INPUT ») apparaît dans les arrêts de focus.
- Accueil, bureau : `settledMs` 2924, `nav` vers `/dumont-bouge/raw-skills/carte/` sans défilement après navigation.

## Audit (`scripts/q.sh dumont-bouge-raw-skills-revue2-audit`)

- Résultat : **0 FAIL, 11 WARN** (journal `.logs/dumont-bouge-raw-skills-revue2-audit.log`).
- Lignes WARN :
  - accueil : 3 tirets em/en dans le texte visible
  - carte : 6 tirets em/en ; 5 phrases répétées deux fois (prix et descriptions de la carte : « sauce : poivre vert, béarnaise ou Sambre-et-Meuse +3,50 € », « Banane, chocolat chaud, chantilly 12,00 € », « Mikado 12,50 € … », « Dumont 12,00 € … », « Comédie française 10,80 € … »)
  - maison : 1 tiret em/en
  - infos : 9 tirets em/en
  - site : pas de `robots.txt`
  - site : pas de sitemap

Aucun fichier source modifié, aucun commit.
