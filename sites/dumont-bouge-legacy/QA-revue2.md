# QA revue 2 : dumont-bouge / legacy (faits)

Build : `sites/dumont-bouge-legacy` → `dist/dumont-bouge/legacy/` (exit 0, 7 pages construites).
Serveur local : `dist` sur 127.0.0.1:4503 (arrêté après les captures).
Journaux : `.logs/dumont-bouge-legacy-revue2-{build,shoot,audit}.log`.

## Captures et planches

Le crawl de `shoot.mjs` a retenu 3 pages (accueil, `/boulangerie/`, 404). L'audit a crawlé 6 pages (dont `/menu/` et `/reservations/`), qui n'ont pas de dossier de captures.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/dumont-bouge/legacy/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-legacy-revue2/home/planche.png` |
| Boulangerie `/boulangerie/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-legacy-revue2/dumont-bouge-item/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-legacy-revue2/dumont-bouge-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-dumont-bouge-legacy-revue2/404/planche.png` |

Les planches ont été produites avec `--colonnes 4 --largeur 480` mais `scripts/planche.py` n'a pas reconnu ces options (erreur « ignoré 4 », « ignoré 480 ») : elles font 1920 × 5280 px, 19 images chacune, avec les paramètres par défaut.

## Mesures (report.json)

| Mesure | Accueil | Boulangerie | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0,001 / 0 | 0,001 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 1836 (img) | 564 (img) | 44 (p) |
| LCP mobile (ms, élément) | 2108 (div.hero__brush) | 2508 (img) | 236 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Fps défilement desktop / mobile | 59 / 60 | 61 / 61 | 60 / 60 |
| Titre H1 | « Dumont Bouge » | « Boulangerie » | « Page introuvable » |
| Éléments masqués WebGL (glHidden) | aucun | aucun | aucun |
| Survols (hover) | 5 | 5 | 5 |
| Clavier : ordre de focus | Lien d'évitement, téléphone, logo, Boulangerie, Pâtisserie, Sandwicherie, Tea-room, Réserver, Réserver une table, Appeler (12 arrêts) | identique (12 arrêts, « Réserver une table » et « Appeler » répétés en fin de page) | « la page d'accueil », « Réalisé par », puis focus hors page |
| Clavier : lien d'évitement en premier | non (`skipLinkFirst` false, mais le premier arrêt est « Aller au contenu ») | idem | non |
| Focus non visible / invisible / bloqué | aucun | aucun | aucun |

Temps de chargement (desktop / mobile ralenti) : accueil load 2148 / 3796 ms, settled 4859 / 6027 ms ; boulangerie load 834 / 2491 ms, settled 3144 / 4600 ms ; 404 load 28 / 409 ms, settled 2198 / 2426 ms.

Titres de page : « Dumont Bouge, pâtisserie, boulangerie et tea-room à Bouge » (accueil), « Boulangerie, Dumont Bouge » (boulangerie), « Page introuvable · KYW » (404).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 66 WARN** sur 6 pages crawlées.
Pages : `/dumont-bouge/legacy/`, `/menu/`, `/reservations/` et les autres pages crawlées.
Poids de la page la plus lourde : `/dumont-bouge/legacy/`, environ 2026 Ko ; HTML 5, JS 1 (gz), CSS 6 (gz), polices 1499 Ko, images 516 Ko.

Les WARN relevés dans le journal concernent les polices : fichiers `.ttf` / `.otf` livrés (à convertir en woff2) sur `/menu/` et `/reservations/` (7 fichiers par page, déjà listés), et « fonts 1499 KB (fewer weights, variable font, subset) ». Le détail complet des 66 WARN est dans `.logs/dumont-bouge-legacy-revue2-audit.log`.

## Points notés pendant la revue

- Le crawl de captures (3 pages) et celui de l'audit (6 pages) ne couvrent pas les mêmes pages ; `/menu/` et `/reservations/` n'ont ni captures ni planche.
- La seule violation axe est sur la page 404 (contraste du pied de page KYW, `.kyw-footer__note` et un `span`, 4,36:1 pour 4,5:1 requis).
- Aucun fichier source modifié, aucun commit.
