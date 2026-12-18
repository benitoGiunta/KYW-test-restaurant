# QA revue 3 : le-darville / legacy (faits)

Build : `scripts/q.sh le-darville-legacy-revue3-build` exit 0, 9 pages construites (`dist/le-darville/legacy/`).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4503`, arrêté après usage.
Journaux : `.logs/le-darville-legacy-revue3-shoot.log`, `.logs/le-darville-legacy-revue3-audit.log`.

## Captures et planches

Pages capturées par `shoot.mjs --crawl --nav` (3 dossiers) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-darville/legacy/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue3/home//planche.png` |
| Menus et carte `/le-darville/legacy/menus-et-carte/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue3/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue3/le-darville-item//planche.png` |
| Page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue3/404//planche.png` |

Remarques : `planche.py` n'accepte pas `--colonnes` ni `--largeur` : ces options sont traitées comme des fichiers (« ignoré ») et la planche est faite au format par défaut (1920 x 5280, 19 images). Le crawl a visité 8 pages (audit), mais la capture n'a produit que 3 dossiers. Résumé : `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue3/summary.json`.

## Chiffres (report.json / summary.json)

| Indicateur | Accueil | Menus et carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| LCP desktop (ms) | 544 (img) | 352 (h1) | 48 (p) |
| CLS desktop | 0,002 | 0,003 | 0 |
| LCP mobile (ms, throttlé) | 1140 (img) | 716 (span.desc) | 232 (p) |
| CLS mobile | 0,001 | 0,018 | 0 |
| Débordement horizontal | non | non | non |
| Cibles tactiles < 24 px (desktop) | 0 mobile, plusieurs desktop (liens 22 px) | 0 mobile | 1 (« la page d'accueil » 128x20) |
| Éléments GL cachés | 0 | 0 | 0 |
| Réduction de mouvement | non | non | non |
| Retour visuel au survol (hover) | 2 sans changement, 4 couleur seule | 1 sans changement, 5 couleur seule | 2 sans changement, 0 couleur seule |
| Focus clavier visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| FPS desktop / mobile (headless, plancher) | 60 / 61 | 61 / 60 | 60 / 61 |
| Mouvement inactif (`idleMotion`) | false | false | false |

Ordre de tabulation (accueil) : « Aller au contenu », logo, Menus et carte, Noël Nouvel An, Photos, Séminaires, Nos chambres, Chèque cadeau, Réservation et contact, Réserver, Réserver une table, Voir la carte. Le lien « Aller au contenu » apparaît en premier dans la liste des arrêts, mais le drapeau `skipLinkFirst` vaut false sur les trois pages.

Ordre de tabulation (404) : « la page d'accueil », « Réalisé par », puis sortie de la page.

## Audit (`audit.mjs`, 8 pages crawlées, plus lourde : `/le-darville/legacy/photos/` ~3170 Ko)

- Résultat : **0 FAIL, 83 WARN**.
- Exemples de WARN : fontes en TTF/OTF au lieu de WOFF2 (ex. `/le-darville/legacy/reservation/`, 376 Ko de fontes).

## Lignes FAIL

Aucune.
