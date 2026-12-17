# QA revue 1 — zorba-jambes / portfolio (faits)

Build : `scripts/q.sh zorba-jambes-portfolio-revue1-build` : exit 0, 7 pages, `dist/zorba-jambes/portfolio/`.
Serveur local : `serve.mjs dist --port 4501`, arrêté après contrôle.
Captures : `.shots-zorba-jambes-portfolio-revue1/` (shoot : 3 dossiers seulement, voir « Périmètre »).

## Périmètre des captures

- Le shoot (`--crawl --nav`) n'a produit que 3 dossiers de page : `home`, `zorba-jambes-item` (URL réelle `/carte/`), `404`.
- L'audit a crawlé 6 pages (`/`, `/carte/`, `/histoire/`, `/terrasse/`, `/emporter/`, `/reservation/`). Histoire, terrasse, emporter et réservation n'ont pas de capture dans ce lot.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/zorba-jambes/portfolio/` | `.shots-zorba-jambes-portfolio-revue1/home/` | `.shots-zorba-jambes-portfolio-revue1/home/planche.png` |
| Carte `/carte/` | `.shots-zorba-jambes-portfolio-revue1/zorba-jambes-item/` | `.shots-zorba-jambes-portfolio-revue1/zorba-jambes-item/planche.png` |
| 404 | `.shots-zorba-jambes-portfolio-revue1/404/` | `.shots-zorba-jambes-portfolio-revue1/404/planche.png` |

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (contraste à vérifier : 23) | 0 (contraste à vérifier : 13) | 1 sérieuse : `color-contrast` ×2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop | 0,011 | 0,009 | 0 |
| LCP desktop | 84 ms (`p.hero__slogan`) | 52 ms (`p.lead`) | 24 ms (`p`) |
| CLS mobile | 0,009 | 0 | 0 |
| LCP mobile | 2852 ms (`img`) | 1072 ms (`p.lead`) | 212 ms (`p`) |
| Débordement horizontal | non | non | non |
| Éléments cachés (texte masqué) | 0 | 0 | 0 |
| Cibles tactiles petites (mobile) | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles au survol | 7 | 6 | 2 |
| Mouvement (reduced motion) | non | non | non |
| FPS défilement mobile | 60 | 60 | 61 |

Notes : les FPS desktop sont ceux d'un rendu logiciel headless (plancher seulement). Le CLS desktop vaut ≠ 0 sur l'accueil et la carte.

## Audit (`audit.mjs`)

- 0 FAIL, 14 WARN.
- WARN répétés sur les 6 pages : phrase « Horaires du jour Midi et soir, fermé le mardi Avenue du Bourgmestre Je » répétée 2× par page ; « 11:30 à 14:00, 18:00 à 22:00 » répétée 6× à 12× par page.
- WARN site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde (accueil) : environ 708 Ko ; HTML 7, JS 75 (gz), CSS 7 (gz), polices 69, images 550.

## Journaux

- `.logs/zorba-jambes-portfolio-revue1-build.log`
- `.logs/zorba-jambes-portfolio-revue1-shoot.log`
- `.logs/zorba-jambes-portfolio-revue1-audit.log`
- `.logs/planche-home.log`, `.logs/planche-zorba-jambes-item.log`, `.logs/planche-404.log`

Notes sur les outils : `scripts/planche.py` affiche « ignoré 4 » et « ignoré 480 » (valeurs des options prises pour des fichiers) ; les planches sont produites avec 4 colonnes et 480 px. Le premier lancement du serveur est mort avant la capture (connexion refusée) ; relancé détaché et capture refaite.
