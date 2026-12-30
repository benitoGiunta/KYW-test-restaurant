# QA build : mon-epi / raw-skills

Passe : build · Phase : test · Rôle : captures
Build : `dist/mon-epi/raw-skills/` (exit 0, 5 pages construites, sitemap créé).
Serveur de test : `http://127.0.0.1:4504/mon-epi/raw-skills/` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-mon-epi-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-mon-epi-raw-skills-build/home/planche.png` |
| Carte (`carte/`, mon-epi-item) | `/home/user/KYW-test-restaurant/.shots-mon-epi-raw-skills-build/mon-epi-item/` | `/home/user/KYW-test-restaurant/.shots-mon-epi-raw-skills-build/mon-epi-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-mon-epi-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-mon-epi-raw-skills-build/404/planche.png` |

Le premier essai de capture (serveur pas encore démarré) a échoué en `ERR_CONNECTION_REFUSED` ; il a été refait après démarrage du serveur. Seules les captures de la deuxième passe sont retenues.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (serious : color-contrast x2) | 0 | 1 (serious : color-contrast x2) |
| CLS bureau / mobile | 0,005 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 120 / 988 | 92 / 1008 | 36 / 228 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| FPS scroll bureau (pire trame ms) | 60 (33) | 57 (33) | 61 (17) |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus sans style visible | 0 | 0 | 0 |
| Clavier : focus invisible | 1 (« Appeler pour commander ») | 1 (« Appeler pour commander ») | 0 |
| Clavier : focus bloqué | non | non | non (« body: focus left the page ») |
| Lien d'évitement en premier | non | non | non |

Détail axe :
- Accueil : `color-contrast` sur `.moulin__texte > .etiquette` (#e3c387 sur #ab3f29, 3,57:1, requis 4,5:1) et `#titre-moulin > em` (#df613b sur #ab3f29, 1,7:1, requis 3:1).
- 404 : `color-contrast` sur `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, requis 4,5:1).
- Carte : 0 violation ; 116 contrastes « à vérifier » (needs review).

Remarque sur le focus : sur l'accueil et la carte, le lien « Appeler pour commander » est signalé comme focus invisible (un arrêt de tabulation sans style de focus visible mesurable).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- Pages explorées : 4 (log : « 4 pages crawled from http://127.0.0.1:4504/mon-epi/raw-skills/ »).
- Page la plus lourde : `/mon-epi/raw-skills/carte/`, environ 362 Ko (html 5, JS 1 gz, CSS 6 gz, polices 25, images 324).

Lignes FAIL : aucune.
