# QA revue 1 : gecko-thai / awwwards (captures et audit)

Build : `scripts/q.sh gecko-thai-awwwards-revue1-build` : exit 0, 5 pages, sortie dans `dist/gecko-thai/awwwards/`.
Serveur local : port 4502 (arrêté après contrôle).
Captures : `shoot.mjs --crawl --nav` : 3 dossiers (404 compris), journal `.logs/gecko-thai-awwwards-revue1-shoot.log`.
Audit : `audit.mjs` : journal `.logs/gecko-thai-awwwards-revue1-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/gecko-thai/awwwards/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-revue1/home/planche.png` |
| Carte `/gecko-thai/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-revue1/gecko-thai-item/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-revue1/gecko-thai-item/planche.png` |
| 404 (page inconnue) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-awwwards-revue1/404/planche.png` |

Les captures complètes sont dans `.shots-gecko-thai-awwwards-revue1/<page>/report.json` (un par page) et `summary.json` (récapitulatif).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| LCP bureau (ms) | 68 | 52 | 28 |
| LCP mobile, throttle (ms) | 1388 | 984 | 220 |
| CLS bureau | 0,001 | 0,008 | 0 |
| CLS mobile | 0 | 0,003 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Violations axe sérieuses | 0 | 0 | 1 |
| Axe « contrast needs review » | 28 | 10 | 0 |
| Cibles tactiles trop petites (bureau / mobile) | 1 / 1 (adresse e-mail en pied de page) | 0 / 0 | 1 / 1 |
| Zones masquées au lecteur d'écran (GL, texte réduit) | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | false (1er arrêt : « Aller au contenu ») | false (idem) | false |
| Survol sans changement | 0 | 1 | 2 |
| Élément hors écran / blocage clavier | aucun | aucun | aucun |

Détail des violations axe (404) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (exigé 4,5:1).

Fps (sans GPU, indicatif) : 60 bureau et 60 mobile sur les trois pages.

Remarque du rapport : les FPS bureau sont mesurés sur un GPU logiciel (plancher, pas une mesure matérielle) ; les chiffres mobiles valent à 4x de ralentissement CPU.

## Audit (audit.mjs)

Résultat : **0 FAIL, 14 WARN**.

Les 14 WARN :
- 12 × « phrase répétée » (horaires et prix répétés) :
  - accueil : « 11 h 30 à 14 h 30 et 17 h 30 à 21 h 30 » (10×), « 17 h 00 à 21 h 30 » (2×), « 11 h 00 à 14 h 00 et 17 h 00 à 21 h 30 » (10×)
  - carte : « Grez-Doiceau veggie 10,00 € poulet 11,50 € boeuf 12,00 € scampis 12,50 » (3×), « Grez-Doiceau 15,50 € Namur Non listé à la carte de Namur. » (3×), « 11 h 30 à 14 h 30 et 17 h 30 à 21 h 30 » (5×), « 11 h 00 à 14 h 00 et 17 h 00 à 21 h 30 » (5×)
  - à propos : « 11 h 30 à 14 h 30 et 17 h 30 à 21 h 30 » (5×), « 11 h 00 à 14 h 00 et 17 h 00 à 21 h 30 » (5×)
  - réservation : « 11 h 30 à 14 h 30 et 17 h 30 à 21 h 30 » (10×), « 17 h 00 à 21 h 30 » (2×), « 11 h 00 à 14 h 00 et 17 h 00 à 21 h 30 » (10×)
- 2 × site : « no robots.txt » et « no sitemap ». Le build a pourtant écrit `sitemap-index.xml` (journal du build) ; l'audit ne le détecte pas.

Poids de la page la plus lourde (accueil) : environ 294 Ko (HTML 4, JS 61 Ko gz, CSS 6 Ko gz, polices 64, images 159).

## Lignes FAIL

Aucune.
