# QA build : davreux-avocats / awwwards (avocat-v2, phase avocats)

Build : `dist/davreux-avocats/awwwards/` (6 fichiers HTML : index, cabinet, matieres, mentions, rendez-vous, 404).
Serveur local de test : port 4521, arrêté après les captures.

## Captures et planches

Pages capturées par le crawl (3 pages + 404 synthétique) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/davreux-avocats/awwwards/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-build/home/planche.png` |
| Matières `/matieres/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-build/davreux-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-build/davreux-avocats-item/planche.png` |
| 404 du site `404.html` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-build/404-site/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-build/404-site/planche.png` |
| 404 synthétique du crawl (`__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-davreux-avocats-awwwards-build/404/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (avertissements « ignoré ») ; les planches ont été produites en 1920 px de large.

Pages du site NON capturées (à capturer par l'agent suivant) :
- `/davreux-avocats/awwwards/cabinet/`
- `/davreux-avocats/awwwards/mentions/`
- `/davreux-avocats/awwwards/rendez-vous/`

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| LCP mobile | 928 ms (`p.hero__phrase`) | 864 ms (`p.chapo`) | 904 ms (`p.chapo`) |
| LCP desktop | 64 ms (`p.hero__phrase`) | 76 ms (`h2#personnes-t.titre`) | 72 ms (`h1.display`) |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal mobile / desktop | non / non | non / non | non / non |
| Cibles tactiles trop petites mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments hors cadre (offenders) mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Mouvement en réduit | non | non | non |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Contrastes à vérifier (axe, needs review) | 6 | 3 | 4 |

Page 404 synthétique du crawl (`__shoot-missing-page`) : 1 violation axe `color-contrast` (1 sérieuse), 1 cible tactile trop petite mobile et desktop, LCP mobile 212 ms, CLS 0. Cette page appartient au routage de dist/ (racine), non au site.

Mesures FPS et survol du premier shoot (désactivé pour les pages restaurant) : non reprises ici, hors périmètre des chiffres demandés.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 4
  - `/davreux-avocats/awwwards/cabinet/` : phrase répétée 3 fois « Avocat au barreau de Namur, Partner »
  - `/davreux-avocats/awwwards/cabinet/` : phrase répétée 2 fois « Licencié en droit de l’Université Catholique de Louvain »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Audit crawlé : 5 pages, poids le plus lourd `/cabinet/` (~427 KB ; HTML 4, JS 61 gz, CSS 5 gz, polices 54, images 303).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh`)

Aucune ligne ALERTE, « à juger » ni « montant sur ».

Sortie du contrôle :
- 5 pages
- lien 200 : `https://avocats.be/deontologie`
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/davreux-avocats/awwwards/404.html`
- §9 : « Droit du bail de tous types » / « Expertise immobilière » (extrait de ligne tel que retourné)

## Pièges relevés

- Le serveur de test a été lancé en arrière-plan (PID dans `.logs/davreux-avocats-awwwards-serve.pid`) ; `kill` seul n'a pas suffi à l'arrêter, un `pkill -f` a été tenté après coup. Vérifier qu'aucun processus `serve.mjs … --port 4521` ne subsiste.
- Le crawl n'a capturé que 2 pages du site (accueil, matières) plus les 404 : `cabinet`, `mentions`, `rendez-vous` manquent.
