# QA revue 2 : la-chine-namur-portfolio (rôle captures)

Faits uniquement, mesurés sur le build local (`dist/la-chine-namur/portfolio/`, serveur statique port 4501, arrêté après la capture).

## Build

- `node scripts/build-site.mjs sites/la-chine-namur-portfolio` : exit 0, 7 pages construites, `sitemap-index.xml` créé. Journal : `/home/user/KYW-test-restaurant/.logs/la-chine-namur-portfolio-revue2-build.log`.

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-portfolio-revue2/`
Résumé : `/home/user/KYW-test-restaurant/.shots-la-chine-namur-portfolio-revue2/summary.json`

| Page (dossier) | URL | Dossier | Planche |
|---|---|---|---|
| Accueil | /la-chine-namur/portfolio/ | `.shots-la-chine-namur-portfolio-revue2/home/` | `.shots-la-chine-namur-portfolio-revue2/home/planche.png` |
| Carte (`la-chine-namur-item`) | /la-chine-namur/portfolio/carte/ | `.shots-la-chine-namur-portfolio-revue2/la-chine-namur-item/` | `.shots-la-chine-namur-portfolio-revue2/la-chine-namur-item/planche.png` |
| Page inexistante (`404`) | /__shoot-missing-page-… | `.shots-la-chine-namur-portfolio-revue2/404/` | `.shots-la-chine-namur-portfolio-revue2/404/planche.png` |

- Le crawl de `shoot.mjs --crawl --nav` n'a capturé que 3 pages (accueil, carte, 404). Les pages menus, salle, histoire et réservation n'ont pas de dossier de captures (l'audit, lui, en a crawlé 6).
- Planches : `planche.py` a ignoré les options `--colonnes` et `--largeur` (traitées comme fichiers) ; sortie par défaut, 1920 px de large (4 colonnes de 480 px), 19 images par planche.

## Chiffres par page (report.json / summary.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2) |
| Contraste axe « needs review » | 5 | 0 | 0 |
| LCP desktop (ms) | 56 | 44 | 44 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms) | 1108 | 1092 | 220 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px (desktop) | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Texte caché réduit | 0 | 0 | 0 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survols sans changement (summary) | 0 | 0 | 2 |
| Changements par couleur seule (summary) | 6 | 2 | 0 |
| Mouvement permanent au repos (idleMotion) | oui | oui | non |
| Réduction de mouvement : écran encore mouvant | non | non | non |
| Hero stabilisé (ms, desktop) | 3646 | 2213 | 2161 |

Détail des violations axe (404) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Parcours clavier (accueil) : 12 arrêts de tabulation, « Aller au contenu » en premier, pas de piège (`stuck: false`). Le 404 fait sortir le focus du document après « Réalisé par ».

## Audit (audit.mjs)

- 0 FAIL, 9 WARN.
- WARN répétition de phrase (7) :
  - « Midi et soir, fermé le mercredi » : accueil (x3), carte, menus, salle, histoire, réservation (x2 chacun).
  - « -10 % sur tous les plats à emporter, hors menus, sur commande par télé » : accueil (x2).
- WARN site (2) : « no robots.txt », « no sitemap » (le build a pourtant créé `sitemap-index.xml`).
- Audit : 6 pages crawlées, page la plus lourde `/la-chine-namur/portfolio/salle/` (~900 Ko ; 719 Ko d'images, 61 JS gz, 6 CSS gz, 111 Ko de polices).

## Fichiers de journal

- Capture : `/home/user/KYW-test-restaurant/.logs/la-chine-namur-portfolio-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/la-chine-namur-portfolio-revue2-audit.log`
