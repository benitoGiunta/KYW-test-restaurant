# QA build : champs-elysees / raw-skills

Passe : build · Phase : test · Source : `dist/champs-elysees/raw-skills/` servi sur `http://127.0.0.1:4504/champs-elysees/raw-skills/` (serveur arrêté après les captures).

Build : `scripts/build-site.mjs sites/champs-elysees-raw-skills` → exit 0, 5 pages construites (journal `.logs/champs-elysees-raw-skills-build-build.log`).

## Captures et planches

Le shoot (`--crawl --nav`) a produit 3 dossiers de pages. L'audit a crawlé 4 pages (voir plus bas) : l'écart est un fait.

| Page | Dossier de captures | Planche |
|---|---|---|
| `/champs-elysees/raw-skills/` (home) | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-build/home/planche.png` (1920 × 5280, 19 images) |
| `/champs-elysees/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-build/champs-elysees-item/` | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-build/champs-elysees-item/planche.png` (1920 × 5280, 19 images) |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-build/404/planche.png` (1920 × 5280, 19 images) |

Les planches sont sorties à 1920 px de large (4 colonnes × 480 px). Le script `planche.py` a aussi affiché « ignoré » pour `4` et `480` (arguments d'options lus comme fichiers) : sans effet sur le résultat.

Fichiers absents du shoot : `maison/` et `infos/` (crawlés par l'audit, pas captures).

## Chiffres par page (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds, `color-contrast` (serious) |
| LCP desktop (ms) | 112 | 52 | 24 |
| LCP mobile (ms, throttle) | 944 | 1016 | 216 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Hauteur page desktop / mobile (px) | 4175 / 4240 | 3997 / 5969 | 900 / 844 |
| FPS scroll desktop (floor, GPU logiciel) | 61 | 60 | 61 |
| Cibles tactiles < 24 px (desktop) | 7 | 4 | 1 |
| Éléments cachés / texte masqué (reduced motion) | 0 / 0 | 0 / 0 | 0 / 0 |
| Mouvement après chargement, reduced motion | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |

Détail utile :
- Violations axe, 404 : `.kyw-footer__note` et un `span` (`#6b787d` sur `#fbfaf8`, 4,36:1, requis 4,5:1).
- Cibles < 24 px, home : « TOUTE LA CARTE, 94 LIGNES » 252×23 ; « L’HISTOIRE DE LA MAISON » 233×23 ; « HORAIRES ET ACCÈS → » 191×23 ; téléphone 93×16 ; e-mail 166×16 ; « Réserver en ligne ↗ » 132×16 ; « Facebook ↗ » 81×16.
- Cibles < 24 px, carte : téléphone, e-mail, réservation, Facebook (mêmes dimensions).
- Cible < 24 px, 404 : « la page d'accueil » 128×20.
- Page home : LCP desktop et mobile portés par une `img`. Page carte : LCP desktop et mobile portés par une `img`. 404 : LCP porté par un `p`.
- Titre h1 home : « La brasserie de l’avenue Albert Ier à Namur, depuis 1984 ». H1 carte : « La carte, de la croquette à la trappiste ». H1 404 : « Page introuvable ».
- Clavier home : pas de lien d'évitement en premier (`skipLinkFirst: false`, premier arrêt « Aller au contenu » présent dans la liste).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. 4 pages crawlées : `/`, `/carte/`, `/maison/`, `/infos/`. Poids de la page la plus lourde : ~401 KB (home).

WARN :
1. `/champs-elysees/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/carte/` : 2 tirets em/en dans le texte visible.
3. `/maison/` : 2 tirets em/en dans le texte visible.
4. `/infos/` : 9 tirets em/en dans le texte visible.
5. `/infos/` : phrase répétée 2 fois : « Avenue Albert Ier 149, 5000 Namur ».
6. Site : pas de `robots.txt`.
7. Site : pas de `sitemap`.

Remarque de périmètre : `robots.txt` et `sitemap` sont signalés absents par l'audit, alors que le build a écrit `sitemap-index.xml` dans `dist/` (journal de build, ligne « sitemap-index.xml created »). Le fichier `sitemap-index.xml` existe donc ; l'audit ne le détecte pas sous ce nom.

## Fichiers et état

- Aucun fichier source modifié, aucun commit.
- Serveur 4504 arrêté (PID 30498).
- Journaux dans `.logs/champs-elysees-raw-skills-build-*.log`.
