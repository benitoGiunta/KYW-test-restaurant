# QA revue 2 — terra-law portfolio (captures, faits)

Build : `dist/terra-law/portfolio/` (31 pages, `scripts/build-site.mjs`, exit 0). Serveur statique local port 5820, arrêté après capture.
Captures : `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-revue2/`. Journaux : `.logs/terra-law-portfolio-revue2-*.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terra-law/portfolio/` | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-revue2/home/planche.png` |
| Matières `/terra-law/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-revue2/terra-law-item/` | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-revue2/terra-law-item/planche.png` |
| 404 du site `/terra-law/portfolio/404.html` | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-terra-law-portfolio-revue2/404-site/planche.png` |

Le dossier `.shots-terra-law-portfolio-revue2/404/` correspond à la 404 de la racine de `dist/` (restaurants) : ignoré.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| LCP desktop (ms) | 68 | 64 | 52 |
| LCP mobile (ms) | 1068 | 992 | 980 |
| CLS desktop | 0,001 | 0 | 0 |
| CLS mobile | 0,003 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (smallTargets / offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Hover sans changement (noHoverChange) | 2 | 0 | — |
| Couleur seule (colorOnly) | 1 | 1 | — |

Accueil : H1 « Terra Law, avocats à Namur ». Matières : H1 « Matières ». 404 site : H1 « Cette page n’existe pas ».
Clavier : `skipLinkFirst` vaut faux sur les trois pages (le rapport ne le vérifie pas plus loin ; la liste des arrêts commence par « Aller au contenu » sur chacune).

## Audit (`audit.mjs`)

- 30 pages crawlées ; `FAIL` : 0 ; `WARN` : 37.
- Page la plus lourde : `/terra-law/portfolio/avocats/` (~410 Ko ; HTML 3, JS 6 gz, CSS 6 gz, polices 90, images 304).
- Dans le rapport de la 404 racine (hors site) : 1 violation axe et 1 petite cible ; non compté dans le site.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law portfolio`)

Sortie complète (aucune ligne « ALERTE », « à juger » ni « montant sur ») :

- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- code de déontologie lié sur 31 page(s)
- polices tierces : 0
- 404 du site : `dist/terra-law/portfolio/404.html`
- §9 (7 extraits, Construction : expertise, carte `droit-de-la-construction-expertise` et panneau `hidden`) : contrôle §9 déclenché sans étiquette d'alerte ; à juger par le rédacteur.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Le crawl n'a capturé que l'accueil, `matieres/` et la 404 du site. Les 27 autres URL du sitemap :

- `/terra-law/portfolio/actualites/`
- `/terra-law/portfolio/avocats/`
- `/terra-law/portfolio/avocats/chloe-playoust/`
- `/terra-law/portfolio/avocats/gautier-beaujean/`
- `/terra-law/portfolio/avocats/julien-bouillard/`
- `/terra-law/portfolio/avocats/loic-anciaux-de-faveaux/`
- `/terra-law/portfolio/avocats/louise-kramski/`
- `/terra-law/portfolio/avocats/lucas-conroux/`
- `/terra-law/portfolio/avocats/nelson-gattucci/`
- `/terra-law/portfolio/avocats/sophie-baudoin/`
- `/terra-law/portfolio/contact/`
- `/terra-law/portfolio/honoraires/`
- `/terra-law/portfolio/mentions/`
- `/terra-law/portfolio/matieres/circulation-routiere/`
- `/terra-law/portfolio/matieres/droit-administratif-et-communal/`
- `/terra-law/portfolio/matieres/droit-de-la-construction/`
- `/terra-law/portfolio/matieres/droit-des-assurances/`
- `/terra-law/portfolio/matieres/droit-des-biens/`
- `/terra-law/portfolio/matieres/droit-des-etrangers/`
- `/terra-law/portfolio/matieres/droit-immobilier/`
- `/terra-law/portfolio/matieres/droit-locatif/`
- `/terra-law/portfolio/matieres/droit-social/`
- `/terra-law/portfolio/matieres/environnement/`
- `/terra-law/portfolio/matieres/fiscalite-communale/`
- `/terra-law/portfolio/matieres/marches-publics/`
- `/terra-law/portfolio/matieres/subsides/`
- `/terra-law/portfolio/matieres/urbanisme/`
- `/terra-law/portfolio/matieres/voiries/`

(`sitemap-0.xml` figure aussi dans le sitemap, sans page HTML.)
