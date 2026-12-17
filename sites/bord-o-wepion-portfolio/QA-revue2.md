# QA revue 2 : bord-o-wepion, portfolio

Build : `sites/bord-o-wepion-portfolio` → `dist/bord-o-wepion/portfolio/` (exit 0, 7 pages construites).
Serveur local : port 4501, arrêté après captures.

## Captures

Dossiers (report.json, captures d-*, m-*, h-*, k-*, r-*) et planches (4 colonnes, 480 px) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue2/home/planche.png` |
| La carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue2/bord-o-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue2/bord-o-wepion-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-revue2/404/planche.png` |

Remarques sur la capture :
- `shoot.mjs --crawl --nav` n'a produit que 3 dossiers de pages (accueil, carte, 404). Les pages écailler, histoire, réservation et terrasse ne sont pas capturées.
- `audit.mjs` a parcouru 6 pages (`/`, `/carte/`, `/ecailler/`, `/terrasse/`, `/histoire/`, `/reservation/`). Les deux outils n'ont pas la même couverture.
- `planche.py` affiche « ignoré 4 » et « ignoré 480 » : les valeurs de `--colonnes` et `--largeur` sont lues comme fichiers. Les options sont bien appliquées (planches de 1920 px de large, 19 images chacune).

## Chiffres par page (report.json)

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (serious) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| LCP desktop | 72 ms (span.nom__l1) | 108 ms (p.lead) | 92 ms (p) |
| LCP mobile (throttled) | 1060 ms (span.nom__w) | 892 ms (p.lead) | 220 ms (p) |
| CLS desktop | 0,031 | 0,001 | 0 |
| CLS mobile | 0,016 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Mouvement en réduit | non | non | non |
| Focus clavier sans contour visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Skip link en premier | non | non | non |
| Hover sans changement | 0 | 2 | 0 |
| Dépend de la couleur seule | 2 | 0 | 0 |
| Mouvement au repos | oui | oui | non |
| Titre de page | « Bord'O \| Brasserie au bord de la Meuse, Wépion » | « La carte \| Bord'O » | « Page introuvable · KYW » |

Ordre du focus clavier (accueil) : lien d'évitement, logo, carte, écailler, terrasse, maison, réservation (téléphone), Réserver, Comptoir de l'Écailler, La carte, Réserver une table, Voir la carte.

Ordre du focus clavier (carte) : lien d'évitement, logo, carte, écailler, terrasse, maison, réservation (téléphone), Réserver une table, Comptoir de l'Écailler, +32 81 81 22 29, brasserie@bord-o.be, Réserver une table.

Page 404 : focus sur « la page d'accueil », puis « Réalisé par », puis sortie de page.

## Audit (audit.mjs)

Résultat : **0 FAIL, 10 WARN**.

WARN :
- `/bord-o-wepion/portfolio/` : phrase répétée 6 fois, « 12:00 à 14:30, 18:30 à 22:30 »
- `/bord-o-wepion/portfolio/carte/` : phrase répétée 2 fois, « 4 € la boule / 8 € les deux boules »
- `/bord-o-wepion/portfolio/carte/` : phrase répétée 6 fois, « 12:00 à 14:30, 18:30 à 22:30 »
- `/bord-o-wepion/portfolio/ecailler/` : phrase répétée 2 fois, « 2 huîtres plates de Zélande 3/0 »
- `/bord-o-wepion/portfolio/ecailler/` : phrase répétée 6 fois, « 12:00 à 14:30, 18:30 à 22:30 »
- `/bord-o-wepion/portfolio/terrasse/` : phrase répétée 6 fois, horaires ci-dessus
- `/bord-o-wepion/portfolio/histoire/` : phrase répétée 6 fois, horaires ci-dessus
- `/bord-o-wepion/portfolio/reservation/` : phrase répétée 6 fois, horaires ci-dessus
- site : pas de `robots.txt`
- site : pas de `sitemap`

Poids de la page la plus lourde : `/bord-o-wepion/portfolio/terrasse/`, environ 538 Ko (html 4, JS 7 gz, CSS 6 gz, polices 41, images 480).

Note : la page 404 et le `robots.txt` / sitemap sont signalés comme absents par l'audit, alors que `sitemap-index.xml` est généré au build (`dist/bord-o-wepion/portfolio/`). Le contrôle du sitemap de l'audit ne retrouve pas ce fichier à la racine du site testé.
