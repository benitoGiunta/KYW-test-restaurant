# QA revue 1 — arcis-avocats / legacy (avocat-v2)

Build : `scripts/q.sh arcis-avocats-legacy-revue1-build` exit 0 (6 pages, `dist/arcis-avocats/legacy/`).
Serveur : port 4937, arrêté après les captures. Audit et captures faits sur `http://127.0.0.1:4937/arcis-avocats/legacy/`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/arcis-avocats/legacy/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue1/home/planche.png` |
| `/avocats/helene-preumont/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue1/arcis-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue1/arcis-avocats-item/planche.png` |
| 404 du site `/arcis-avocats/legacy/404.html` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue1/404-site/planche.png` |
| 404 racine de dist (restaurants, hors site) | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-legacy-revue1/404/planche.png` |

Note : la planche a été produite sans erreur, mais `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (avertissement « ignoré ») ; les options ne sont donc pas prises en compte (largeur 1920 px par défaut).

Pages non capturées par le crawl (à capturer par l'agent suivant) : `/avocats/coralie-devies/`, `/mentions-legales/`, `/politique-de-confidentialite/`.

## Chiffres (report.json)

| Mesure | Accueil | Helene Preumont | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 17 contrast needs review) | 0 (0 needs review) | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 60 / 896 | 64 / 1052 | 40 / 760 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites (desktop) | 0 | 0 | 0 |
| Focus clavier sans style visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | oui (« Aller au contenu ») | oui | non (« la page d'accueil » en premier, et `skipLinkFirst` = false) |
| Survol sans réaction | 2 cibles sur 7 (« Toutes les matières » primaire) | 1 cible sur 7 | 0 cible sur 1 |
| Mouvement en réduit | aucun texte caché, pas de mouvement | idem | idem |

Le 404 racine (restaurants) porte une violation axe `color-contrast` (sérieuse, `.kyw-footer__note` et un `span` à #6b787d sur #fbfaf8, 4,36:1 contre 4,5:1) ; elle concerne la racine de dist, pas ce site. Le focus sur ce 404 racine sort de la page après « Réalisé par ».

FPS desktop : rendu logiciel headless (plancher, pas une mesure matérielle) ; les chiffres mobiles (4x CPU, 4G lente) sont ceux qui comptent.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 3 WARN**. Crawl : 5 pages. Poids de la page la plus lourde : ~326 KB ; HTML 5, JS 1 (gz), CSS 4 (gz), polices 87, images 229.

- WARN `/arcis-avocats/legacy/` : phrase répétée 2 fois : « Avocate au barreau de Namur, associée fondatrice ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (`sitemap-index.xml` et `sitemap-0.xml` sont pourtant présents dans `dist/arcis-avocats/legacy/`, à vérifier.)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh arcis-avocats legacy`)

Aucune ligne ALERTE, « à juger » ni « montant sur » dans la sortie. Lignes reçues, recopiées telles quelles :

- `== arcis-avocats/legacy : 5 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `lien 200 https://avocats.be/trouver-une-avocate`
- `code de déontologie lié sur 6 page(s)`
- `polices tierces : 0`
- `404 du site : dist/arcis-avocats/legacy/404.html`
- `§9 : e fondatrice d’ARCIS. Titre de spécialiste en droit du travail et en droit de la`
- `§9 : li>H. Preumont &amp; C. Nassaut (dir.), Expertise. Vision transversale et pratique en `
- `§9 : urMaster en droit à finalité spécialisée « justice civile et pénale », Uni`

Les trois lignes `§9` sont des extraits tronqués (le contrôle ne donne pas le motif) ; à lire dans le journal `.logs/arcis-avocats-legacy-revue1-metier.log`.
