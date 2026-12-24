# QA build : evrard-avocat / legacy (avocat-v1, passe build)

Serveur local : `dist/` servi sur `http://127.0.0.1:4503/evrard-avocat/legacy/` (arrêté après les mesures).
Build : `scripts/build-site.mjs` exit 0, 7 pages construites (404, autres-matieres, contact, index, infractions, mentions, victimes).

## Captures et planches

Les dossiers de captures sont dans `/home/user/KYW-test-restaurant/.shots-evrard-avocat-legacy-build/`.
Un passage de capture (`shoot.mjs --crawl --nav`) n'a produit que 3 dossiers de pages :

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/evrard-avocat/legacy/` | `.shots-evrard-avocat-legacy-build/home/` | `.shots-evrard-avocat-legacy-build/home/planche.png` |
| Infractions (gabarit « item ») | `/evrard-avocat/legacy/infractions/` | `.shots-evrard-avocat-legacy-build/evrard-avocat-item/` | `.shots-evrard-avocat-legacy-build/evrard-avocat-item/planche.png` |
| 404 (URL inexistante, `/__shoot-missing-page-…`) | — | `.shots-evrard-avocat-legacy-build/404/` | `.shots-evrard-avocat-legacy-build/404/planche.png` |

Chaque planche : 19 images (13 `d-*` bureau, 6 `m-*` mobile), 4 colonnes, 480 px de large, 1920 x 5280 px.
Pages non capturées : autres-matieres, contact, mentions, victimes (présentes dans l'audit).

## Chiffres (report.json, relevé le 24/12/2026)

| Mesure | Accueil | Infractions | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious) |
| Contraste à vérifier (axe) | 1 | 0 | 0 |
| LCP bureau (ms) | 348 | 360 | 24 |
| CLS bureau | 0.001 | 0.001 | 0 |
| LCP mobile (ms) | 680 | 708 | 272 |
| CLS mobile | 0.005 | 0 | 0 |
| FPS défilement bureau / mobile | 60 / 60 | 61 / 61 | 60 / 61 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 2 | 1 | 2 |
| Survol : changement de couleur seul | 3 | 2 | 0 |
| Mouvement en préférence réduite | non | non | non |

Détail axe (404) : `color-contrast`, 2 nœuds, `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8` = 4,36:1 (seuil 4,5:1).

Pour le relevé : les mesures de FPS bureau sont faites en navigateur sans GPU (plancher, pas une mesure matérielle), selon la note du rapport.

## Audit (`audit.mjs`)

- 6 pages explorées (victimes, autres-matieres, contact, mentions et les deux pages de l'accueil/infractions).
- **0 FAIL**, **63 WARN**.
- Les WARN portent sur les polices : fichiers `ttf/otf` embarqués (à convertir en woff2), et poids de police de 849 KB sur chaque page (variable, sous-ensemble). La page la plus lourde est `/evrard-avocat/legacy/victimes/` (~980 KB).

## Écarts à traiter par la session suivante

1. Capture incomplète : 3 pages capturées sur 7 (autres-matieres, contact, mentions, victimes non capturées). Le `--crawl` de `shoot.mjs` n'a pas suivi la navigation du site ; à relancer par page (`shoot.mjs <url> --out …`).
2. Le serveur partagé du port 4503 (lancé par une autre session) s'est arrêté pendant le premier passage de capture ; le second passage a été fait sur un serveur propre.
3. La ligne « 404 » porte sur une URL inexistante servie par le serveur, pas sur `404.html` ; la mesure du gabarit 404 réel reste à faire.
4. `scripts/planche.py` lit `--colonnes 4` et `--largeur 480` comme des fichiers (avertissements « ignoré »), mais applique bien les valeurs : aucun effet sur les planches produites.
