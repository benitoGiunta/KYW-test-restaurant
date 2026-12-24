# QA revue 3 — avocats-heger / portfolio (avocat-v1)

Build : `scripts/q.sh avocats-heger-portfolio-revue3-build` (exit 0, 19 pages, dist/avocats-heger/portfolio/).
Serveur : `serve.mjs dist --port 4501`, arrêté après la capture.
Captures : `.shots-avocats-heger-portfolio-revue3/` (sous-dossiers par page, rapport `report.json` dans chacun).
Audit : crawl de 18 pages, 0 FAIL, 3 WARN.

## Pages capturées (3 sur 18 crawlées)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocats-heger/portfolio/` | `.shots-avocats-heger-portfolio-revue3/home/` | `.shots-avocats-heger-portfolio-revue3/home/planche.png` |
| Honoraires `/avocats-heger/portfolio/honoraires/` | `.shots-avocats-heger-portfolio-revue3/avocats-heger-item/` | `.shots-avocats-heger-portfolio-revue3/avocats-heger-item/planche.png` |
| 404 (URL inexistante, contrôle) | `.shots-avocats-heger-portfolio-revue3/404/` | `.shots-avocats-heger-portfolio-revue3/404/planche.png` |

## Chiffres par page (report.json)

| Mesure | Accueil | Honoraires | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 68 | 48 | 28 |
| LCP mobile (ms) | 968 | 968 | 224 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) | 0 | 0 | 0 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement mobile | 60 | 60 | 60 |
| Axe : violations | 0 | 0 | 1 serious : color-contrast x2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contrastes à revoir | 7 | 8 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement visuel | 0 | 2 (sur 7 cibles) | 2 (sur 2 cibles) |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Note : sur la page Honoraires, un survol a seulement modifié une couleur de soulignement (`colorOnly`) ; sur l'accueil, un survol a changé la couleur et la bordure (`color`).

## Audit (audit.mjs)

- FAIL : aucun.
- WARN (3) :
  1. `/avocats-heger/portfolio/avocats/fauconval/` : phrase répétée 2 fois « Droit de la chasse et des dégâts de gibier ».
  2. site : pas de `robots.txt`.
  3. site : pas de `sitemap`.
- Mention : le crawl a trouvé 18 pages ; seules 3 ont été capturées (accueil, honoraires, 404 de contrôle).

## Points factuels à traiter (revue 3)

- Contraste insuffisant (axe, serious) sur `.kyw-footer__note` et un `span` en #6b787d sur #fbfaf8 (404 uniquement dans cette capture ; le pied de page est commun).
- Cible tactile de 128x20 px (lien « la page d'accueil ») sur la 404.
- Phrase répétée sur la fiche avocat Fauconval.
- Absence de `robots.txt` et de sitemap signalée par l'audit (le sitemap-index.xml est pourtant créé au build : à vérifier).
