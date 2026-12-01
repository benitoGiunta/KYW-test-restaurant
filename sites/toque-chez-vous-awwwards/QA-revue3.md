# QA revue 3 : toque-chez-vous / awwwards (faits)

Build : `dist/toque-chez-vous/awwwards/`, 5 pages construites (`scripts/build-site.mjs`, exit 0).
Serveur de contrôle : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`, arrêté après les mesures.
Captures : `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-awwwards-revue3/`
Journaux : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-awwwards-revue3-*.log`

## Pages et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/toque-chez-vous/awwwards/` | `.shots-toque-chez-vous-awwwards-revue3/home/` | `.shots-toque-chez-vous-awwwards-revue3/home/planche.png` |
| Carte `/toque-chez-vous/awwwards/carte/` | `.shots-toque-chez-vous-awwwards-revue3/toque-chez-vous-item/` | `.shots-toque-chez-vous-awwwards-revue3/toque-chez-vous-item/planche.png` |
| Page 404 (URL inexistante, sondage) | `.shots-toque-chez-vous-awwwards-revue3/404/` | `.shots-toque-chez-vous-awwwards-revue3/404/planche.png` |

Écart : l'audit annonce « 4 pages crawled » ; `shoot.mjs` n'a produit que 3 dossiers (dont le 404 de sondage). La quatrième page n'a pas de dossier de captures.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations (bureau) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe, contrastes à vérifier (bureau) | 20 | 11 | 0 |
| LCP bureau (ms) | 136 (`p.lede`) | 296 (`p.lede`) | 40 (`p`) |
| LCP mobile, throttlé (ms) | 2312 (`p.lede`) | 2268 (`p.lede`) | 268 (`p`) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Chargement load bureau / mobile (ms) | 113 / 2278 | 82 / 2020 | 29 / 436 |
| Débordement horizontal | non | non | non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles tactiles < seuil, bureau / mobile | 0 / 20 | 0 / 11 | 1 / 1 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| WebGL activé | non | non | non |
| Mouvement au repos | oui (départ en haut) | oui (départ en haut) | non |
| Texte masqué / mouvement en réduit | 0 / non | 0 / non | 0 / non |
| Clavier : arrêts de tabulation | 12 | 9 | 3 |
| Clavier : focus sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué (`stuck`) | non | **oui** | non |
| Survol : cibles testées / sans réaction | 7 / 1 | 7 / 1 | 2 / 2 |

Détails utiles :
- Carte, clavier : la séquence de tabulation finit sur `a "0471 79 10 14"` (deux arrêts sur le même lien) ; `stuck: true`.
- Accueil, cibles tactiles mobiles : 20 cibles sous le seuil, en mobile seulement.
- Carte, cibles tactiles mobiles : 11 cibles sous le seuil, en mobile seulement.
- Notes du rapport : FPS bureau mesuré en rendu logiciel headless ; mesures mobiles à 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : `no robots.txt`
- WARN site : `no sitemap` (le build annonce pourtant `sitemap-index.xml` créé dans `sites/toque-chez-vous-awwwards/dist` ; non vérifié au regard de la racine servie)
- Poids de la page la plus lourde : ~1242 Ko (html 5, JS 60 gz, CSS 6 gz, polices 146, images 1025).

## Fichiers modifiés

Aucun fichier source modifié. Seuls ont été écrits : `dist/` par le build (non commité), les captures et planches sous `.shots-*`, les journaux sous `.logs/`, et ce fichier.
