# QA revue 1 — avocat-boudry, variante legacy (avocat-v1)

Build : `scripts/q.sh avocat-boudry-legacy-revue1-build` exit 0 (12 pages, `dist/avocat-boudry/legacy/`).
Serveur local port 4503, arrêté après usage.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-boudry/legacy/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue1/home/planche.png` |
| Fiche `/cabinet-d-avocats-a-namur/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue1/avocat-boudry-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue1/avocat-boudry-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-legacy-revue1/404/planche.png` |

Chaque planche : 19 images, 1920 × 5280 px.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 56 ms (h1) | 76 ms (h1) | 32 ms (p) |
| LCP mobile (throttle) | 732 ms (p.chapo) | 720 ms (p.chapo) | 244 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px desktop / mobile | 1 / 1 : « Lire les conditions et l… » 261×17 | 0 / 0 | 1 / 1 : « la page d'accueil » 128×20 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 61 | 61 / 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte masqué / animation | 0 / aucune | 0 / aucune | 0 / aucune |
| Canvas WebGL actif | non | non | non |
| Survol : cibles avec réaction | oui (couleur de fond) | oui (couleur de fond) | aucune réaction |

Axe, pages 1 et 2 : 0 violation, 0 à vérifier. Page 3 : voir ci-dessus.

Notes du rapport : FPS desktop mesuré sur rendu logiciel headless (plancher, pas une mesure matérielle) ; mobile à ralentissement CPU x4 et 4G lente.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 58 (total annoncé par la ligne de synthèse de l'audit ; `grep -c WARN` sur le journal renvoie 59, écart non vérifié)
- Exemples de WARN (accueil) : « no canonical link », « missing og:title », « missing og:description ».

Journaux : `.logs/avocat-boudry-legacy-revue1-shoot.log`, `.logs/avocat-boudry-legacy-revue1-audit.log`.

## Piège relevé

`scripts/planche.py` traite `--colonnes` et `--largeur` par un parsing de `argv` par paires qui n'est pas fiable : les planches sortent bien en 1920 px de large, mais les messages « ignoré 4 » et « ignoré 480 » apparaissent dans le journal.
