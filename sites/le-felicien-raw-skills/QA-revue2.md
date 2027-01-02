# QA revue 2 — le-felicien / raw-skills

Build : `scripts/q.sh le-felicien-raw-skills-revue2-build` exit 0 (5 pages, `dist/le-felicien/raw-skills/`).
Serveur : port 4504, arrêté après les captures.
Journaux : `.logs/le-felicien-raw-skills-revue2-{build,shoot,audit}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-felicien/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue2/le-felicien-item/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue2/le-felicien-item/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue2/404/planche.png` |

Remarques : `shoot.mjs --crawl` n'a capturé que 3 pages (accueil, carte, 404). Les pages `/maison/` et `/infos/` relevées par l'audit ne sont pas capturées. Les planches ont été produites sans les options `--colonnes 4 --largeur 480` (`planche.py` les a lues comme fichiers, « ignoré ») : 19 vignettes, 1920 × 5280 px.

## Mesures (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contraste à vérifier (axe) | 47 | 151 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (élément) | 144 ms (`img.scene__photo`) | 92 ms (`img`) | 40 ms (`p`) |
| LCP mobile (élément) | 772 ms (`header.entete`) | 884 ms (`header.entete`) | 252 ms (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128 × 20) |
| Éléments cachés (texte réduit, `glHidden`) | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus sans contour visible / focus invisible / piège | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Arrêts de tabulation | 12 | 12 | 3 |
| Mouvement réduit (texte caché / animation) | 0 / non | 0 / non | 0 / non |

Remarque : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, non représentatif). Vitesses mobiles en CPU × 4 et 4G lente.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 10 WARN**, 4 pages crawlées.

WARN :
1. `/le-felicien-raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/` : phrase répétée 2× : « Avenue d'Ecolys 2 bte 3, 5020 Suarlée (Namur) ».
3. `/carte/` : 2 tirets em/en.
4. `/maison/` : méta-description de 173 caractères (cible 50-160).
5. `/maison/` : 2 tirets em/en.
6. `/infos/` : 16 tirets em/en.
7. `/infos/` : phrase répétée 2× : « Avenue d'Ecolys 2 bte 3, 5020 Suarlée (Namur) ».
8. `/infos/` : phrase répétée 2× : « Instagram (nouvel onglet) Facebook (nouvel onglet) ».
9. site : pas de robots.txt.
10. site : pas de sitemap.

Poids : page la plus lourde `/le-felicien/raw-skills/`, environ 513 Ko (HTML 5, JS 1 gz, CSS 3 gz, polices 40, images 464).
