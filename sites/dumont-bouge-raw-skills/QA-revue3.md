# QA revue 3 : dumont-bouge / raw-skills (captures)

Build : `scripts/q.sh dumont-bouge-raw-skills-revue3-build` : exit 0, `dist/dumont-bouge/raw-skills/`, 5 pages construites.
Serveur local : `dist` sur http://127.0.0.1:4504/dumont-bouge/raw-skills/ (arrêté après les captures).

## Captures

| Page | Dossier | Planche |
|---|---|---|
| home (accueil) | `.shots-dumont-bouge-raw-skills-revue3/home/` | `.shots-dumont-bouge-raw-skills-revue3/home/planche.png` |
| carte | `.shots-dumont-bouge-raw-skills-revue3/dumont-bouge-item/` | `.shots-dumont-bouge-raw-skills-revue3/dumont-bouge-item/planche.png` |
| 404 | `.shots-dumont-bouge-raw-skills-revue3/404/` | `.shots-dumont-bouge-raw-skills-revue3/404/planche.png` |

Limite constatée : l'audit crawle 4 pages (accueil, `carte/`, `maison/`, `infos/`) mais `shoot.mjs --crawl` n'a capturé que `home`, `carte` et `404`. Les pages `maison/` et `infos/` n'ont pas de captures.

Anomalie d'outil : `scripts/planche.py` lit `--colonnes 4 --largeur 480` comme deux fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont produites (1920 px de large, 19 images chacune) mais les options ne sont pas prises en compte.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | Axe serious | LCP desktop / mobile | CLS desktop / mobile | Débordement X desktop / mobile | Éléments cachés (GL) | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 | 0 | 108 ms / 1564 ms | 0 / 0 | non / non | 0 | 12 arrêts ; pas de focus invisible, pas de piège |
| carte | 0 | 0 | 0 | 0 | 76 ms / 1120 ms | 0 / 0 | non / non | 0 | 12 arrêts ; pas de focus invisible, pas de piège |
| 404 | 0 | 0 | 1 (`color-contrast`, serious) | 1 | 32 ms / 244 ms | 0 / 0 | non / non | 0 | 3 arrêts ; pas de focus invisible, pas de piège |

Détail des autres champs :
- home : contraste « needs review » 21 ; cibles tactiles petites 1 (desktop) : « Toute la carte du tea-room » 202x23 ; 0 sur mobile.
- carte : contraste « needs review » 22 ; 0 cible petite.
- 404 : `color-contrast` sur `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1) ; cible petite 1 : « la page d'accueil » 128x20.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 11 WARN (4 pages crawlées).
- FAIL : aucun.
- WARN `/dumont-bouge/raw-skills/` : 3 tirets em/en dans le texte visible.
- WARN `/dumont-bouge/raw-skills/carte/` : 6 tirets em/en dans le texte visible.
- WARN `/dumont-bouge/raw-skills/carte/` : 5 phrases répétées 2 fois (prix et descriptions de la carte, ex. « Banane, chocolat chaud, chantilly 12,00 € »).
- WARN `/dumont-bouge/raw-skills/maison/` : 1 tiret em/en.
- WARN `/dumont-bouge/raw-skills/infos/` : 9 tirets em/en.
- WARN site : pas de `robots.txt`, pas de `sitemap`.

Poids : page la plus lourde `/dumont-bouge/raw-skills/` ~847 KB (images 802 KB, polices 31).
