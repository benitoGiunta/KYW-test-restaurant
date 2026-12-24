# QA revue 1 : arcis-avocats, portfolio (avocat-v2)

Build : `pnpm build:site` OK (exit 0), 8 pages, sortie `dist/arcis-avocats/portfolio/`.
Serveur de test : port 4935, arrêté après les captures.

## Captures et planches

Pages capturées (crawl + navigation) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/arcis-avocats/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-portfolio-revue1/home/planche.png` |
| Matières (`/arcis-avocats/portfolio/matieres/`) | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-portfolio-revue1/arcis-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-portfolio-revue1/arcis-avocats-item/planche.png` |
| 404 du site (`/arcis-avocats/portfolio/404.html`) | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-portfolio-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-arcis-avocats-portfolio-revue1/404-site/planche.png` |

Le dossier `.shots-arcis-avocats-portfolio-revue1/404/` correspond à la 404 de la racine de `dist/` (restaurants) : ignoré.

Pages du site non capturées par le crawl (à capturer par l'agent suivant) :
- `/arcis-avocats/portfolio/avocates/`
- `/arcis-avocats/portfolio/contact/`
- `/arcis-avocats/portfolio/mentions/`
- `/arcis-avocats/portfolio/publications/`
- `/arcis-avocats/portfolio/rendez-vous/`

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Petites cibles tactiles | 0 | 0 | 0 |
| Texte caché (réduit) | 0 | 0 | 0 |
| Mouvement (réduit) | non | non | non |
| Violations axe (sérieuses) | 0 | 0 | 0 |
| Violations axe | aucune | aucune | aucune |
| LCP desktop (ms) | 64 | 72 | 80 |
| LCP mobile (ms) | 2652 | 876 | 896 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0.001 |
| FPS desktop / mobile | 60 / 58 | 60 / 60 | 60 / 60 |
| Premier écran stable (ms) | 2319 | 2267 | 2123 (page 404 témoin) |
| Clavier : arrêts de tabulation | 12 | 12 | 12 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 3 | 0 |
| Survol changement de couleur seulement | 7 | 3 | 1 |
| Animation au repos | non | non | non |

Note : la 404 de test servie par le serveur (`__shoot-missing-page-*`, page témoin du crawl) affiche une violation axe `color-contrast` (impact sérieux, 2 nœuds), 1 petite cible tactile, LCP desktop 36 ms, LCP mobile 264 ms, 3 arrêts de tabulation, 2 survols sans changement. Elle ne fait pas partie du site.

Le rapport d'accueil signale `skipLinkFirst: false` (le premier arrêt clavier est « Aller au contenu », présent dans la liste des arrêts).

## Audit (audit.mjs)

Résultat : 0 FAIL, 5 WARN.

- WARN `/arcis-avocats/portfolio/avocates/` : phrase répétée 2 fois : « Elle accepte d’intervenir dans le cadre de l’aide juridique. »
- WARN `/arcis-avocats/portfolio/publications/` : 6 tirets em/en dans le texte visible.
- WARN `/arcis-avocats/portfolio/mentions/` : phrase répétée 3 fois : « Rue du Lombard 21, 5000 Namur ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Crawl : 7 pages. Page la plus lourde : `/arcis-avocats/portfolio/avocates/` (~374 Ko ; HTML 4, JS 5 gz, CSS 6 gz, polices 92, images 267).

## Contrôle métier

Sortie de `agents/avocat/v2/controle-metier.sh arcis-avocats portfolio` (journal `.logs/arcis-avocats-portfolio-revue1-metier.log`) :

- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 8 page(s)
- polices tierces : 0
- 404 du site : `dist/arcis-avocats/portfolio/404.html`
- §9 : 8 occurrences « H. Preumont & C. Nassaut (dir.), Expertise. Vision transversale et pratique en… » (publications)
- §9 : occurrence « …lications/#p-28"> Expertise. Vision transversale et pratique en… » (publications)
- §9 : « …s octobre 2014. Titre de spécialiste en droit du travail (nomenclature 10. » (avocates)
- §9 : « …urMaster en droit à finalité spécialisée « justice civile et pénale », Uni… » (avocates)

Aucune ligne ALERTE. Les quatre lignes « §9 » sont listées par le script ; leur jugement (« à juger » ou « montant sur ») n'est pas tranché ici.
