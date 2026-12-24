# QA revue2 : arcis-avocats / awwwards (avocat-v2)

Build : `dist/arcis-avocats/awwwards/` (6 pages HTML, exit 0). Serveur local port 4936, arrêté après captures.
Dossiers de captures : `/home/user/KYW-test-restaurant/.shots-arcis-avocats-awwwards-revue2/`

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/arcis-avocats/awwwards/` | `.shots-arcis-avocats-awwwards-revue2/home/` | `.shots-arcis-avocats-awwwards-revue2/home/planche.png` |
| Matières `/arcis-avocats/awwwards/matieres/` | `.shots-arcis-avocats-awwwards-revue2/arcis-avocats-item/` | `.shots-arcis-avocats-awwwards-revue2/arcis-avocats-item/planche.png` |
| 404 du site `/arcis-avocats/awwwards/404.html` | `.shots-arcis-avocats-awwwards-revue2/404-site/` | `.shots-arcis-avocats-awwwards-revue2/404-site/planche.png` |

La 404 racine (`.shots-arcis-avocats-awwwards-revue2/404/`) appartient à `dist/` (liste des restaurants) et n'est pas comptée.

## Pages non capturées

Le crawl a trouvé 5 pages, il en a capturé 2. Pages à capturer par l'agent suivant :
- `/arcis-avocats/awwwards/cabinet/`
- `/arcis-avocats/awwwards/mentions/`
- `/arcis-avocats/awwwards/rendez-vous/`

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious) | 0 (0 serious) | 0 |
| LCP desktop (ms) | 72 | 52 | 44 |
| LCP mobile (ms) | 1004 | 984 | 972 |
| CLS desktop | 0.004 | 0 | 0 |
| CLS mobile | 0.005 | 0 | 0 |
| Débordement X desktop / mobile | non / non | non / non | non / non |
| Éléments débordant (desktop / mobile) | 0 / 0 | 0 / 0 | n.d. |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | n.d. |
| Clavier : arrêts de tabulation | 12 | 12 | n.d. |
| Clavier : focus invisible | 1 (`input`) | 0 | 0 |
| Clavier : focus absent | 0 | 0 | n.d. |
| Clavier : lien d'évitement en premier | non | non | n.d. |
| Clavier : focus bloqué | non | non | non |

Note : la 404 du site n'a pas de rapport clavier complet dans les mêmes champs ; les valeurs marquées n.d. ne sont pas présentes dans son report.json (capture `--hovers 0`).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 13
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`
  - Phrase répétée 2 fois ou plus (10 lignes) : « Me Preumont 0472 86 72 04 » (accueil, cabinet, mentions), « Me Devies 0494 90 99 25 » (accueil, matières 5 fois, cabinet, mentions), « Cabinet Rue du Lombard 21, 5000 Namur » (accueil, cabinet, mentions), « Avocate au barreau de Namur-Dinant, associée fondatrice. » (cabinet)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh arcis-avocats awwwards`)

- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`, `https://avocats.be/trouver-une-avocate`
- Code de déontologie lié sur 6 page(s).
- Polices tierces : 0.
- 404 du site : `dist/arcis-avocats/awwwards/404.html`.
- ALERTE / « à juger » / « montant sur » : aucune ligne de ce type. Lignes §9 (à lire, sans verdict) :
  - « fondatrice. Français. Titre de spécialiste en droit du travail et en droit de la »
  - « H. Preumont & C. Nassaut (dir.), Expertise. Vision transversale et pratique en »
  - « Master en droit à finalité spécialisée « justice civile et pénale », U »
