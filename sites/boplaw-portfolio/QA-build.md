# QA build — boplaw / portfolio (version avocat-v2, passe build)

Faits seulement. Captures et rapports : `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/`.

## Build

- `scripts/build-site.mjs sites/boplaw-portfolio` : exit 0, 18 pages construites, sortie `dist/boplaw/portfolio/`.
- Journal : `.logs/boplaw-portfolio-build-build.log`.

## Pages capturées (crawl + nav)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/boplaw/portfolio/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/home/planche.png` |
| Matières `/boplaw/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/boplaw-item/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/boplaw-item/planche.png` |
| 404 du site `/boplaw/portfolio/404.html` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/404-site/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/404-site/planche.png` |
| 404 racine (restaurants, non concernée) | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-build/404/planche.png` |

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (serious / violations) | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Clavier : focus invisible / sans focus visible / bloqué |
|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 / 0 | 0 / 0 | 68 / 924 | non / non | 0 / 0 / non |
| Matières | 0 | 0 | 0 / 0 | 0 / 0 | 52 / 936 | non / non | 0 / 0 / non |
| 404 du site | 0 | 0 | 0 / 0 | 0 / 0 | 80 / 896 | — | 0 / 0 / — |
| 404 racine (hors site) | 0 | 0 | 1 serious (color-contrast) / 1 | 0 / 0 | 28 / 212 | — | 0 / 0 / non |

- Éléments cachés : le champ `hidden` n'est pas renseigné dans les rapports (non mesuré).
- Notes du rapport : FPS desktop mesuré sur GPU logiciel (plancher, non significatif) ; LCP mobile mesuré en 4x CPU slowdown, slow 4G.

## Audit (`audit.mjs`)

- Journal : `.logs/boplaw-portfolio-build-audit.log`.
- Résultat : **0 FAIL, 5 WARN**.
- WARN :
  - `/boplaw/portfolio/avocats/` : phrase répétée 4x « Avocat associé au barreau de Namur-Dinant. »
  - `/boplaw/portfolio/avocats/` : phrase répétée 2x « Avocat depuis le 16 septembre 1997. »
  - `/boplaw/portfolio/matieres/droit-commercial/` : phrase répétée 2x « Contrats, distribution, droit bancaire et récupération de créances. »
  - site : « no robots.txt »
  - site : « no sitemap » (le build écrit pourtant `sitemap-index.xml` dans `dist/boplaw/portfolio/` ; à vérifier si l'audit cherche `sitemap.xml`)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh boplaw portfolio`)

- Journal : `.logs/boplaw-portfolio-build-metier.log` (exit 0, 17 pages analysées).
- Aucune ligne ALERTE.
- Lignes « à juger » : aucune.
- Lignes « montant sur » (contenu à vérifier) :
  - « Pour une première consultation au cabinet, sans ouverture de dossier, une facture de 50 euros vous est adressée. »
  - « Tarif de l’heure : Stagiaire 65 euros ; Collaborateur 90 euros ; Avocat associé entre 110 et 150 euros. »
- Liens externes vérifiés : `https://avocats.be/aide-juridique` (200), `https://avocats.be/deontologie` (200). Code de déontologie lié sur 1 page. Polices tierces : 0.
- 404 du site : `dist/boplaw/portfolio/404.html`.

## Pages du site non capturées par le crawl

Le crawl n'a capturé que l'accueil et la page Matières. Restent à capturer :

- `/boplaw/portfolio/avocats/`
- `/boplaw/portfolio/contact/`
- `/boplaw/portfolio/honoraires/`
- `/boplaw/portfolio/mentions/`
- `/boplaw/portfolio/rendez-vous/`
- `/boplaw/portfolio/matieres/droit-commercial/`
- `/boplaw/portfolio/matieres/droit-de-bail/`
- `/boplaw/portfolio/matieres/droit-de-la-construction/`
- `/boplaw/portfolio/matieres/droit-de-la-famille/`
- `/boplaw/portfolio/matieres/droit-de-roulage/`
- `/boplaw/portfolio/matieres/droit-des-biens/`
- `/boplaw/portfolio/matieres/droit-des-societes/`
- `/boplaw/portfolio/matieres/droit-pénal/` (fichier `droit-penal/`)
- `/boplaw/portfolio/matieres/droit-social/`
- `/boplaw/portfolio/matieres/responsabilite-assurances/`

## Serveur

- Serveur statique (port 6050) arrêté ; PID 15891 terminé.
