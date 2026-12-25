# QA revue 2 — proesmans-avocat / portfolio (avocat-v2)

Faits seulement (capture, audit, contrôle métier). Build : `dist/proesmans-avocat/portfolio/`, 9 pages construites (8 pages + 404). Serveur de capture : `dist` sur le port 5485, arrêté après la capture.

## Pages capturées par le crawl

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/proesmans-avocat/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-portfolio-revue2/home/planche.png` |
| Particuliers (`/particuliers/`) | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-portfolio-revue2/proesmans-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-portfolio-revue2/proesmans-avocat-item/planche.png` |
| 404 du site (`404.html`, capture dédiée) | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-portfolio-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-portfolio-revue2/404-site/planche.png` |

Le crawl a aussi produit `.shots-proesmans-avocat-portfolio-revue2/404/` (URL inexistante sur le serveur). Cette page n'est pas celle du site ; elle sert de repère et n'est pas comptée ci-dessous.

## Chiffres (report.json / summary.json)

| Page | Erreurs console | Requêtes en échec | Axe (sérieux) | CLS desktop / mobile | LCP desktop / mobile (ms) | Débordement x | Cibles trop petites | Texte caché (réduit) | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 / 0 | 112 / 980 | non | 0 | 0 | 0 focus invisible, 0 focus absent, pas de blocage |
| Particuliers | 0 | 0 | 0 | 0 / 0 | 84 / 936 | non | 0 | 0 | 0 focus invisible, 0 focus absent, pas de blocage |
| 404 du site | 0 | 0 | 0 | 0 / 0 | 120 / 980 | non | 0 | 0 | pas de blocage |

- FPS (headless, plancher seulement) : 60 bureau et 60 mobile sur accueil et particuliers ; 404 du site non relevé dans summary.json.
- Animation au repos : absente sur accueil et particuliers (`idleMotion` faux). Mouvement sous `prefers-reduced-motion` : aucun.
- Saut d'accès : absent sur les trois pages (`skipLinkFirst` faux ; le premier arrêt clavier est « Aller au contenu »).
- Page la plus lourde du site (audit) : `/contact/`, environ 508 Ko (images 363 Ko, polices 75 Ko, JS 63 Ko gz, CSS 5 Ko gz).

Violations axe détaillées : aucune sur accueil, particuliers et 404 du site.

Pour information, la page de repli du serveur (`/__shoot-missing-page-…`, non comptée) présente une violation axe sérieuse : `color-contrast` sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`
  (Le build a pourtant créé `sitemap-index.xml` dans `dist/`.)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh proesmans-avocat portfolio`)

- Aucune ligne ALERTE, « à juger » ni « montant sur ».
- Lignes obtenues : 8 pages analysées ; liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie` ; code de déontologie lié sur 1 page ; polices tierces : 0 ; 404 du site : `dist/proesmans-avocat/portfolio/404.html`.

## Pages du site non capturées par le crawl

À capturer par l'agent suivant :

- `/entreprises/`
- `/avocats/`
- `/contact/`
- `/exposer-votre-situation/`
- `/honoraires/`
- `/mentions/`

## Pièges rencontrés

- `scripts/planche.py` a pris `--colonnes 4` et `--largeur 480` pour des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec les valeurs par défaut (1920 px de large, 19 et 14 vignettes).
