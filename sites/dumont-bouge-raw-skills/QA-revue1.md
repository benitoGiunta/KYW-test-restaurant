# QA revue 1 : dumont-bouge / raw-skills

Faits extraits des `report.json` et de l'audit (aucune analyse de design).
Build : `sites/dumont-bouge-raw-skills` construit sans erreur (`dist/dumont-bouge/raw-skills/`).
Serveur local : `dist` sur le port 4504 (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/dumont-bouge/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue1/home/planche.png` |
| Carte `/dumont-bouge/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue1/dumont-bouge-item/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue1/dumont-bouge-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-raw-skills-revue1/404/planche.png` |

Lacune : l'audit a crawlé 4 pages (accueil, `carte/`, `maison/`, `infos/`), mais la capture n'a produit que 3 dossiers.
Les pages `maison/` et `infos/` n'ont pas de captures ni de rapport de capture.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (`color-contrast`, sérieux, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « contrast needs review » | 20 | 22 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 100 (`img.scene__photo`) | 72 (`img.ouverture-carte__photo`) | 32 (`p`) |
| LCP mobile (ms, élément) | 1580 (`img`) | 1108 (`img.ouverture-carte__photo`) | 216 (`p`) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cible (taille) bureau / mobile | 1 / 0 | 0 / 0 | 1 / 1 |
| Offenders (débordement) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| H1 bureau / mobile | identique | « La carte de la maison » | « Page introuvable » |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage de focus | non | non | non |
| Clavier : premier arrêt = lien d'évitement | non (1er arrêt : « Aller au contenu ») | non | non |
| Arrêts clavier | 12 | 12 | 3 |

Notes :
- Accueil bureau : lien « Toute la carte du tea-room » de 202 × 23 px, signalé comme cible inférieure à la taille minimale (version bureau uniquement).
- 404 : 1 cible hors taille sur bureau et sur mobile (non détaillée dans le rapport résumé).
- Le contrôle « premier arrêt = lien d'évitement » retourne `false` alors que le premier arrêt mesuré est « Aller au contenu » : la mesure du script est à vérifier.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 12 WARN**. Pages crawlées : 4. Page la plus lourde : `/dumont-bouge/raw-skills/`, ~847 Ko.

WARN :
1. `/dumont-bouge/raw-skills/` : 3 tirets em/en dans le texte visible.
2. `/dumont-bouge/raw-skills/carte/` : 6 tirets em/en dans le texte visible.
3. `carte/` : phrase répétée 2 fois, « sauce : poivre vert, béarnaise ou Sambre-et-Meuse +3,50 € . »
4. `carte/` : phrase répétée 2 fois, « Banane, chocolat chaud, chantilly 12,00 € »
5. `carte/` : phrase répétée 2 fois, « Mikado 12,50 € Glace vanille, chantilly, chocolat chaud. »
6. `carte/` : phrase répétée 2 fois, « Dumont 12,00 € Glace vanille, caramel au beurre salé, chantilly. »
7. `carte/` : phrase répétée 2 fois, « Comédie française 10,80 € Glace vanille, chantilly. »
8. `/dumont-bouge/raw-skills/maison/` : 1 tiret em/en dans le texte visible.
9. `/dumont-bouge/raw-skills/infos/` : 9 tirets em/en dans le texte visible.
10. `site` : pas de `robots.txt`.
11. `site` : pas de `sitemap`.
12. `infos/` : image de 527 Ko (`04-facade.Bcn724Zu_1qbUqG.webp`), compression AVIF/WebP possible.

Aucun FAIL.
