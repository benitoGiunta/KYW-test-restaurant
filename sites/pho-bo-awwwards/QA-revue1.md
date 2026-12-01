# QA revue 1 — pho-bo / awwwards (faits, sans analyse de design)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 5 pages construites, sortie `dist/pho-bo/awwwards/`.
Serveur local : `serve.mjs dist --port 4502` (arrêté après la capture).
Captures : `shoot.mjs --crawl --nav` (3 dossiers de pages). Audit : `audit.mjs` (4 pages explorées, dont `/reservation/`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pho-bo/awwwards/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue1/home/planche.png` |
| Carte `/pho-bo/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue1/pho-bo-item/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue1/pho-bo-item/planche.png` |
| 404 (`__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue1/404/planche.png` |

Page `/reservation/` : non capturée par `shoot.mjs` (absente du crawl de capture), présente dans l'audit.

Les planches ont été produites avec `planche.py`, 4 colonnes, 480 px de large (1920 × 5280 px, 19 images). Le script affiche des lignes « ignoré 4 / ignoré 480 » (ses options sont lues comme des fichiers) ; les planches sont produites malgré ce bruit.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 1 règle : color-contrast, 2 nœuds | 1 : color-contrast, 2 nœuds | 1 : color-contrast, 2 nœuds |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 68 / 1120 | 304 / 1976 | 48 / 216 |
| Hauteur de page desktop / mobile (px) | 7108 / 6067 | 8873 / 8474 | 900 / 844 |
| Cibles tactiles petites desktop / mobile | 1 / 1 (« Ouvrir le plan ») | 1 / 1 (« Ouvrir le plan ») | 1 / 1 (« la page d'accueil ») |
| Clavier : focus bloqué / sans focus visible / focus invisible | non / 0 / 0 | non / 0 / 0 | non / 0 / 0 |
| Survol : changement de couleur seul / sans changement / recouvert | 0 / 0 / 2 (« S, Phở », « M, Loc-lac ») | 1 (« Phở ») / 1 (« La carte ») / 0 | 0 / 2 / 0 |
| Mouvement en réduit-mouvement | non | non | non |
| Titre `<title>` | « Phở Bo \| Street food vietnamienne à emporter, Namur » | « La carte \| Phở Bo » | « Page introuvable · KYW » |

Détail des violations axe :
- Accueil : `.pied__col:nth-child(4) … .horaires__jour` et `.horaires__plage` (#f7d2c5 sur #c8102e, 4,19:1, seuil 4,5:1) : 2 nœuds ; 9 éléments « contrastNeedsReview ».
- Carte : `.is-ferme … .horaires__jour` et `.horaires__plage` (même couleurs, 4,19:1) : 2 nœuds ; 8 à revoir.
- 404 : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1) : 2 nœuds.

Clavier, accueil : 12 arrêts de tabulation, dont le lien d'évitement « Aller au contenu » en premier. Pas de piège de focus.

Notes du rapport : le FPS desktop tourne en headless sur GPU logiciel (plancher, non mesure réelle) ; le mobile est à 4× de ralentissement CPU en 4G lente.

## Audit (`audit.mjs`, 4 pages crawlées)

- FAIL : 0
- WARN : 15
  - 14 × « sentence repeated 2x » sur `/pho-bo/awwwards/` (7 lignes : « 4 plats, de 16,50 € à 20,00 € » et les 6 horaires Lundi à Samedi) et sur `/pho-bo/awwwards/reservation/` (les 6 horaires) — dont la ligne « Lundi 11 h à 15 h 30 » à « Samedi 11 h à 16 h » répétées.
  - 1 × « no robots.txt » (site)
  - 1 × « no sitemap » (site)

Journal complet : `/home/user/KYW-test-restaurant/.logs/pho-bo-awwwards-revue1-audit.log`.

## Lignes FAIL

Aucune (0 FAIL).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/pho-bo-awwwards-revue1-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/pho-bo-awwwards-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/pho-bo-awwwards-revue1-audit.log`
