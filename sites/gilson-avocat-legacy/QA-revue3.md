# QA revue3 — gilson-avocat / legacy (avocat-v2)

Build : `dist/gilson-avocat/legacy/` (18 pages, exit 0). Serveur local : port 6172, arrêté après les captures.
Crawl : 17 pages. Captures faites sur 3 pages (voir ci-dessous) ; le dossier `404/` (404 racine de `dist/`, restaurants) est ignoré.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| `/gilson-avocat/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue3/home/planche.png` |
| `/gilson-avocat/legacy/competences/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue3/gilson-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue3/gilson-avocat-item/planche.png` |
| `/gilson-avocat/legacy/404.html` (404 du site) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue3/404-site/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue3/404-site/planche.png` |

Résumé de capture : `/home/user/KYW-test-restaurant/.shots-gilson-avocat-legacy-revue3/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Compétences | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| Contraste « à revoir » (axe) | 14 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 56 (h1#titre) | 56 | 52 |
| LCP mobile (ms) | 996 | 872 | 848 |
| Chargement desktop / mobile (ms) | 36 / 1348 | 40 / 893 | 34 / 879 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments hors champ (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS au défilement desktop | 60 (pire trame 17 ms) | 60 (17 ms) | 61 (17 ms) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Éléments WebGL cachés | aucun (WebGL inactif) | aucun | aucun |

Le lien d'évitement (« skip link ») n'est pas en premier focus sur les trois pages.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 62 WARN**.
- Exemples de WARN (extraits du journal) : « no canonical link », « missing twitter:card » sur `/gilson-avocat/legacy/` et `/competences/`.
- Journal complet : `/home/user/KYW-test-restaurant/.logs/gilson-avocat-legacy-revue3-audit.log`.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh gilson-avocat legacy`)

- Aucune ligne ALERTE, « à juger » ni « montant sur ».
- Lignes relevées : `lien 200` sur 4 liens externes (avocats.be : aide-juridique, deontologie, trouver-une-avocate, racine) ; « code de déontologie lié sur 2 page(s) » ; « polices tierces : 0 » ; « 404 du site : dist/gilson-avocat/legacy/404.html » ; 9 lignes « §9 » (extraits de références de publications).
- Journal : `/home/user/KYW-test-restaurant/.logs/gilson-avocat-legacy-revue3-metier.log`.

## Pages du site non capturées par le crawl

À capturer par l'agent suivant :

- `/gilson-avocat/legacy/avocats/` (index)
- `/gilson-avocat/legacy/avocats/clara-degueldre/`
- `/gilson-avocat/legacy/avocats/france-lambinet/`
- `/gilson-avocat/legacy/avocats/guillaume-van-de-laer/`
- `/gilson-avocat/legacy/avocats/olivier-van-de-laer/`
- `/gilson-avocat/legacy/avocats/rita-dortona/`
- `/gilson-avocat/legacy/avocats/steve-gilson/`
- `/gilson-avocat/legacy/avocats/tessa-lecrit/`
- `/gilson-avocat/legacy/contact/`
- `/gilson-avocat/legacy/liens/`
- `/gilson-avocat/legacy/mentions/`
- `/gilson-avocat/legacy/publications/` (index)
- `/gilson-avocat/legacy/publications/publications-steve-gilson/`
- `/gilson-avocat/legacy/publications/conferences-steve-gilson/`
- `/gilson-avocat/legacy/publications/conferences-france-lambinet/`

## Notes d'exécution

- `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme fichiers d'entrée (« ignoré ») : les planches sont sorties avec la mise en page par défaut (1920 px de large).
- Le `curl` nu a été refusé par le hook de sobriété ; la vérification du serveur est passée par `scripts/q.sh`.
