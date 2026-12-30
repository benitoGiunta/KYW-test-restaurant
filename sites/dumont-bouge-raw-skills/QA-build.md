# QA build — dumont-bouge / raw-skills (rôle captures, passe build, phase test)

Build : `sites/dumont-bouge-raw-skills` → `dist/dumont-bouge/raw-skills/` (exit 0, 5 pages construites).
Serveur statique : `dist` sur 127.0.0.1:4504, arrêté (PID 32184, tué).
Journaux : `.logs/dumont-bouge-raw-skills-build-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/dumont-bouge/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-build/home/planche.png` |
| Carte `/dumont-bouge/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-build/dumont-bouge-item/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-build/dumont-bouge-item/planche.png` |
| Page 404 (URL de test inexistante) | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-build/404/planche.png` |

Chaque planche : 4 colonnes, 19 vignettes (d-* bureau, m-* mobile), 1920 × 5280 px.
Note outil : `scripts/planche.py` lit `--colonnes`/`--largeur` mais traite leurs valeurs (`4`, `480`) comme des images et affiche « ignoré » trois fois dans le journal. Le rendu est correct malgré ces avertissements.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Axe : contraste à vérifier | 20 | 22 | 0 |
| LCP bureau (ms) | 120 | 112 | 36 |
| LCP mobile throttlé (ms) | 1660 | 1016 | 244 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 1 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier sans style visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | non relevé | non relevé | non relevé |
| Mouvement en préférence réduite | non | non | non |
| Texte caché en préférence réduite | 0 | 0 | 0 |

Détails utiles :
- Axe, 404 : `color-contrast` sérieux sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) et un `span` voisin.
- Cible petite, accueil bureau : « Toute la carte du tea-room », 202 × 23 px. Accueil mobile : aucune. Carte : aucune. 404 : une sur chaque support.
- Clavier, accueil : première cible « Aller au contenu » (lien d'évitement), mais le champ `skipLinkFirst` vaut `false` dans le rapport ; à vérifier.
- Carte, clavier : la liste de tabulation finit par un champ « INPUT » puis un bouton « Effacer » (recherche).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 12 WARN** (4 pages explorées ; poids le plus lourd : accueil, ~845 Ko).

WARN :
1. Accueil : 3 tirets em/en dans le texte visible.
2. Carte : 6 tirets em/en.
3. Carte : 5 phrases répétées deux fois (« sauce : poivre vert, béarnaise ou Sambre-et-Meuse +3,50 € », « Banane, chocolat chaud, chantilly 12,00 € », « Mikado 12,50 € … », « Dumont 12,00 € … », « Comédie française 10,80 € … »).
4. Maison : 1 tiret em/en.
5. Infos : 9 tirets em/en.
6. Site : pas de `robots.txt`.
7. Site : pas de `sitemap`.
8. Infos : image de 527 Ko (`04-facade…webp`), compression AVIF/WebP possible.

Note : le rapport d'audit indique 4 pages crawlées, dont la page 404 de test. Les pages du site construit sont accueil, carte, maison et infos.
