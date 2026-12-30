# QA build : pizzeria-de-boninne · raw-skills

Passe : build · Phase : test · Rôle : captures · Serveur local : `dist/` sur 127.0.0.1:4504 (arrêté)

## Build

- `scripts/build-site.mjs sites/pizzeria-de-boninne-raw-skills` : exit 0, 5 pages construites en 1,22 s.
- Sortie : `dist/pizzeria-de-boninne/raw-skills/`.

## Captures et planches

Dossiers : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-build/`

| Page | URL | Dossier de captures | Fichiers | Planche |
|---|---|---|---|---|
| Accueil | `/pizzeria-de-boninne/raw-skills/` | `.../home/` | 41 | `.../home/planche.png` |
| Carte (`carte/`) | `/pizzeria-de-boninne/raw-skills/carte/` | `.../pizzeria-de-boninne-item/` | 41 | `.../pizzeria-de-boninne-item/planche.png` |
| 404 | URL inexistante | `.../404/` | 29 | `.../404/planche.png` |

- Pages `maison/` et `infos/` : crawlées par l'audit, sans dossier de captures.
- Planches : `python3 scripts/planche.py … --colonnes 4 --largeur 480`, exit 0 pour les trois.

## Chiffres par page (`report.json`)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (35 à vérifier) | 0 (49 à vérifier) | 1 grave (`color-contrast`) |
| LCP bureau | 128 ms (`section.scene`) | 96 ms (`p.chapeau`) | 52 ms (`p`) |
| LCP mobile | 984 ms (`h2#parts-titre.cartouche__titre`) | 976 ms (`p.chapeau`) | 256 ms (`p`) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte masqué, réduit) | 0 | 0 | 0 |
| Cibles tactiles réduites bureau / mobile | 7 / 7 | 7 / 8 | 1 / 1 |
| FPS défilement bureau | 60 (pire trame 17 ms) | 60 (17 ms) | 60 (17 ms) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : `skipLinkFirst` / `stuck` | false / false | false / false | false / false |

Détail axe, 404 : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`), `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Mobile : le rapport indique `throttled: true` sur les trois pages.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 8 WARN**. Aucune ligne FAIL.
- WARN :
  1. `/pizzeria-de-boninne/raw-skills/` : 5 tirets em/en dans le texte visible.
  2. `/pizzeria-de-boninne/raw-skills/carte/` : 3 tirets em/en dans le texte visible.
  3. `/pizzeria-de-boninne/raw-skills/carte/` : phrase répétée 2 fois, « I Pizzas au feu de bois ».
  4. `/pizzeria-de-boninne/raw-skills/carte/` : phrase répétée 2 fois, « II Pizzas spéciales au feu de bois ».
  5. `/pizzeria-de-boninne/raw-skills/maison/` : 3 tirets em/en dans le texte visible.
  6. `/pizzeria-de-boninne/raw-skills/infos/` : 5 tirets em/en dans le texte visible.
  7. site : pas de `robots.txt`.
  8. site : pas de `sitemap`. (Le build a écrit `sitemap-index.xml` dans `sites/pizzeria-de-boninne-raw-skills/dist`.)
- Audit : 4 pages crawlées ; page la plus lourde ~204 KB.

## Notes d'exécution

- Serveur : `serve.mjs dist --port 4504`, arrêté après les captures (vérifié : aucun processus sur le port).
- Captures : `shoot.mjs --crawl --nav`, 3 pages shootées (dont 404), 0 échec de capture.
