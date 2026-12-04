# QA build : de-vous-a-nous / awwwards (phase test)

Build : `scripts/build-site.mjs sites/de-vous-a-nous-awwwards`, exit 0, 5 pages (journal `.logs/de-vous-a-nous-awwwards-build-build.log`).
Serveur local : `dist/` sur port 4502, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav`, 3 dossiers écrits (`report.json` dans chacun). L'audit a crawlé 4 pages (home, carte, histoire, reservation) ; seules 3 ont des captures (voir plus bas).

## Pages et captures

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /de-vous-a-nous/awwwards/ | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-build/home/planche.png` |
| La carte | /de-vous-a-nous/awwwards/carte/ | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-build/de-vous-a-nous-item/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-build/de-vous-a-nous-item/planche.png` |
| 404 (page introuvable) | /__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-build/404/planche.png` |

Non capturées : /histoire/ et /reservation/ (présentes dans le crawl de l'audit, absentes des dossiers de captures).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 1 (color-contrast, serious, 2 nœuds) | 1 (color-contrast, serious, 2 nœuds) | 1 (color-contrast, serious, 2 nœuds) |
| axe : needs review | 7 | 4 | 0 |
| LCP desktop | 72 ms (span.pile__mot) | 128 ms (span) | 44 ms (p) |
| CLS desktop | 0,006 | 0 | 0 |
| LCP mobile (throttlé) | 1128 ms (span.pile__mot) | 1992 ms (img) | 284 ms (p) |
| CLS mobile | 0,016 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 : « la page d'accueil » 128x20 |
| Éléments GL cachés | 0 | 0 | 0 |
| FPS scroll desktop (pire frame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non (focus sorti du document après 2 arrêts) |
| Clavier : lien d'évitement en premier | non | non | non |
| Texte masqué (reduced motion) | 1 | 1 | 0 |

Détail axe :
- Accueil : `address > .doux` et `.pied__col:nth-child(3) > .doux`, #4f5d56 sur #2b1e17, 2,33:1 (seuil 4,5:1).
- Carte : mêmes deux nœuds, même ratio 2,33:1.
- 404 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs)

Résultat : 0 FAIL, 9 WARN.
- WARN meta description de l'accueil : 184 caractères (cible 50 à 160).
- WARN phrase répétée 2 fois « Photos : De Vous à Nous. » : accueil, carte, histoire, reservation, et reservation (3 WARN sur cette page au total pour les phrases répétées : « Samedi 19 h à 21 h », « Dimanche 12 h à 14 h », « Photos : De Vous à Nous. »).
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap.
- Poids de la page la plus lourde (accueil) : environ 742 Ko ; 60 Ko JS (gz), 6 Ko CSS (gz), 78 Ko polices, 593 Ko images.

## Notes

- Les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les chiffres mobile sont ceux qui comptent (4x CPU, 4G lente).
- La planche est générée avec `--colonnes 4 --largeur 480` (sortie 1920 px de large, 19 images par planche). `planche.py` affiche des lignes « ignoré 4 / ignoré 480 » : ce sont les valeurs des options lues comme fichiers, sans effet sur le résultat.
