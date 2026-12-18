# QA build : eau-vive-profondeville / portfolio

Passe : build · Phase : test · Serveur : dist/ sur 127.0.0.1:4501 (arrêté après les captures).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/eau-vive-profondeville/portfolio/`) | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-build/home/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-build/home/planche.png |
| Menu (`/eau-vive-profondeville/portfolio/menu/`, dossier `eau-vive-profondeville-item`) | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-build/eau-vive-profondeville-item/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-build/eau-vive-profondeville-item/planche.png |
| 404 (`/__shoot-missing-page-…`) | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-build/404/ | /home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-build/404/planche.png |

Le crawl a relevé 6 pages ; la capture en a écrit 3 dossiers (accueil, menu, 404).

## Chiffres (report.json)

| Indicateur | Accueil | Menu | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrôles axe « à revoir » (contraste) | 20 | 5 | 0 |
| LCP desktop (ms) | 112 | 44 | 28 |
| LCP mobile (ms) | 1288 | 1124 | 216 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop (pire image ms) | 60 (17) | 60 (17) | 60 (17) |
| FPS scroll mobile (pire image ms) | 60 (17) | 60 (17) | 61 (17) |
| Éléments de focus clavier (arrêts) | 12 | 12 | 3 |
| Mouvement en réduit (reduced.moving) | non | non | non |
| Mouvement au repos | non | non | non |

Notes de l'outil présentes sur chaque page : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure réelle) ; le mobile tourne à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 9 WARN**.
- WARN :
  - Accueil : meta description de 197 caractères (cible 50-160) ; phrase répétée 2x « du jeudi au lundi, 19:00 à 21:00 » ; phrase répétée 2x « jeudi, vendredi, dimanche et lundi, 12:00 à 14:00 » ; phrase répétée 2x « Fermeture annuelle de fin août à début septembre. »
  - Privatisation : meta description de 191 caractères.
  - Réservation : phrase répétée 4x « 12:00 à 14:00, 19:00 à 21:00 » ; phrase répétée 2x « Fermeture annuelle de fin août à début septembre. »
  - Site : pas de robots.txt ; pas de sitemap (le build a pourtant écrit `sitemap-index.xml` dans `sites/eau-vive-profondeville-portfolio/dist`, à vérifier côté serveur).
- Poids de la page la plus lourde : ~1348 Ko (images 1221 Ko, polices 109 Ko).

## Journaux et anomalies d'outil

- Build : exit 0, 7 pages construites (journal `.logs/eau-vive-profondeville-portfolio-build-build.log`).
- La première capture a échoué (ERR_CONNECTION_REFUSED) : le serveur lancé en arrière-plan dans le sous-shell s'était arrêté. Relancé avec `nohup setsid`, il répond 200, et la capture a réussi.
- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers : il imprime « ignoré 4 » et « ignoré 480 » sur stderr. Les planches sont quand même correctes (1920 px = 4 colonnes × 480 px). Bug d'outil à consigner.
- Le hook de sobriété refuse `curl -s -o` hors q.sh ; passer par `scripts/q.sh`.
