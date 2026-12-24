# QA build : themis-ambre · legacy

Faits seulement, extraits des `report.json` et de l'audit. Build : `dist/themis-ambre/legacy/`, 14 pages construites (log `.logs/themis-ambre-legacy-build-build.log`). Serveur de test : `dist/` sur `127.0.0.1:4503`, arrêté en fin de passe.

## Captures et planches

Le shoot a produit 3 dossiers de page (crawl et navigation). Les 13 autres pages ne sont pas capturées par ce passage.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/themis-ambre/legacy/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-build/home/planche.png` |
| Cabinet `/cabinet/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-build/themis-ambre-item/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-build/themis-ambre-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-build/404/planche.png` |

Note : `planche.py` n'accepte pas les options `--colonnes` et `--largeur` ; elles ont été lues comme des fichiers (« ignoré »). Les planches ont été produites avec les réglages par défaut (1920 × 5280 px, 19 images chacune).

## Chiffres par page

| Mesure | Accueil | Cabinet | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 364 ms (h1) | 372 ms (p.lead) | 36 ms (p) |
| CLS desktop | 0,015 | 0,005 | 0 |
| LCP mobile (throttled) | 732 ms (p.lead) | 660 ms (p) | 204 ms (p) |
| CLS mobile | 0,036 | 0,005 | 0 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 1 : « Rencontrer l’équipe » 151×22 (desktop et mobile) | 1 : « la page d'accueil » 128×20 |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 61 / 60 | 61 / 61 | 61 / 60 |
| Focus visible manquant | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Animation au repos | non | non | non |
| Mouvement avec réduction | non | non | non |
| Survol sans changement | 3 | 2 | 2 |
| Information par couleur seule | 2 | 2 | 0 |

Ordre de tabulation (accueil) : lien « Aller au contenu », téléphone, courriel, logo, Le cabinet, Domaines, Médiation, Honoraires, Contact, téléphone, Demander un rendez-vous, Sociétés et entreprises.

Ordre de tabulation (cabinet) : lien « Aller au contenu », téléphone, courriel, logo, Le cabinet, Domaines, Médiation, Honoraires, Contact, Présentation, L’équipe, Domaines.

Ordre de tabulation (404) : « la page d'accueil », « Réalisé par », sortie du document.

Notes du rapport : les FPS desktop tournent sur GPU logiciel headless (plancher, pas une mesure réelle) ; les chiffres mobiles sont à 4× de ralentissement CPU.

## Audit (`audit.mjs`)

- 13 pages explorées depuis `/themis-ambre/legacy/`.
- Bilan : 0 FAIL, 150 WARN.
- Page la plus lourde : `/themis-ambre/legacy/` (~607 Ko) ; HTML 4, JS 1 (gz), CSS 5 (gz), polices 435 Ko, images 162.
- Les WARN relevés concernent presque tous les polices : fichiers `.ttf`/`.otf` livrés (il faudrait du woff2) sur les pages `cabinet/informations-legales/` et `cabinet/deontologie/`, et « fonts 435 KB (fewer weights, variable font, subset) ».
- Aucune ligne FAIL.

## Problèmes de l'outil (pour mémoire)

- Premier lancement du serveur sur le port 4503 : le processus est mort entre le shoot et l'audit (`EADDRINUSE` au redémarrage, un autre processus tenait le port). L'audit a d'abord échoué (2 FAIL, « start page did not load ») ; il a été relancé sur un serveur neuf et a passé.
- Le shoot n'a capturé que 3 pages sur 13 explorées par l'audit.
