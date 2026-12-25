# QA revue 1 : derenne-associes / awwwards (faits)

Build : `scripts/q.sh derenne-associes-awwwards-revue1-build` exit 0 (7 pages, `dist/derenne-associes/awwwards/`).
Serveur : port 5871, journal « serving », PID arrêté après captures.
Captures : `.shots-derenne-associes-awwwards-revue1/` (le dossier `404/` est la 404 racine de `dist/`, ignorée).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-derenne-associes-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-awwwards-revue1/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-derenne-associes-awwwards-revue1/derenne-associes-item/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-awwwards-revue1/derenne-associes-item/planche.png` |
| 404 du site (`/404.html`) | `/home/user/KYW-test-restaurant/.shots-derenne-associes-awwwards-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-awwwards-revue1/404-site/planche.png` |

Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») ; les planches sont sorties en 1920 px de large, 19 / 19 / 14 images.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (3 contraste à revoir) | 0 (19 contraste à revoir) | 0 (2 contraste à revoir) |
| LCP desktop | 104 ms (span.mot) | 136 ms (p.texte) | 112 ms (p.pied__nom) |
| LCP mobile (throttled) | 980 ms (img) | 896 ms (p) | 900 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non | non | non |
| Cibles tactiles < seuil | 0 | 0 | 0 |
| Texte caché / réduit | 0 | 0 | 0 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | non relevé |
| Hover sans changement | 2 | 3 | non relevé |
| Contraste seul porteur de sens | 0 | 1 | non relevé |

Le FPS desktop (60) est mesuré en headless sur GPU logiciel (plancher, non représentatif).

Root 404 (`dist/404.html` du dossier racine des restaurants, hors site) : 1 violation axe serious et 1 cible tactile sous le seuil. Non attribuée au site, ignorée comme demandé.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. Crawl : 6 pages.

WARN :
- `/matieres/` : phrase répétée 3 fois, « Me David Lefèvre Responsabilité, assurances, circulation routière » ;
- `/matieres/` : phrase répétée 3 fois, « Me Andrea Cataldo Responsabilité, assurances, circulation routière » ;
- `/cabinet/` : phrase répétée 2 fois, « Avocat associé · Barreau de Namur-Dinant » ;
- `/cabinet/` : phrase répétée 2 fois, « Spécialiste en droit de la responsabilité, assurances et circulation r… » ;
- `/cabinet/` : phrase répétée 4 fois, « Avocat collaborateur · Barreau de Namur-Dinant » ;
- site : pas de `robots.txt` ;
- site : pas de sitemap (le sitemap est pourtant généré par le build : `sitemap-index.xml`, à vérifier).

Poids : page la plus lourde `/cabinet/` ~429 Ko ; 61 JS, 6 CSS, 40 polices, 316 images (gz).

## Contrôle métier (`agents/avocat/v3/controle-metier.sh derenne-associes awwwards`)

Lignes reprises telles qu'imprimées (le script n'a pas imprimé de ligne préfixée « ALERTE » ni « à juger »). Les lignes de type « montant » et « §9 » sont à juger par le relecteur.

- == derenne-associes/awwwards : 6 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- montant : selon leur durée60 € HTVA par heure Dactylographie (à juger)
- montant : , forfait (photocopies, téléphone et fax généralement inclus)10 € par page Autres frais : recom (à juger)
- montant : n> Honoraires, dossiers classiques : taux par défaut140 € HTVA par heure Honoraires, do (à juger)
- montant : ssiers classiques : fourchettede 120 € à 160 € HTVA par heure Honoraires, do (à juger)
- montant : ssiers demandant une expertise particulièrede 150 € à 250 € HTVA par heure Déplacements, (à juger)
- montant sur honoraires/index.html
- 404 du site : dist/derenne-associes/awwwards/404.html
- §9 : (2020)Master de spécialisation en notariat (UCL 2021)Cer (à juger)
- §9 : frais : recommandé, huissier, greffe, expert, etc. à prix coûtant (à juger)
- §9 : 21 Master en droit à finalité spécialisée Justice civile et pénale de l'UCL (à juger)
- §9 : 22 Master en droit à finalité spécialisée Justice civile et pénale de l'UCL (à juger)
- §9 : 23 Master en droit à finalité spécialisée Justice civile et pénale de l'UCL (à juger)
- §9 : Master en gestion à finalité spécialisée en droit de l'ULiège (2019) (à juger)
- §9 : cial Spécialiste en droit de la responsabilité, assur (à juger)
- §9 : ectuées, la difficulté du dossier, la spécialisation de l'avocat, l'éventuelle urg (à juger)
- §9 : li>Master en droit à finalité spécialisée en gestion (ULiège 2020)Ce (à juger)
- §9 : sponsabilités (2022)Master de spécialisation en droit social (ULB 2023) (à juger)
- §9 : ts.be) Avocat au Barreau de Huy à partir de 1998, avant de rejoindre le Barreau de (à juger)
- §9 : charge de la partie adverse en cas de succès (frais d'huissier, de greffe, d'exp (à juger)
- §9 : ère Spécialiste en droit de la responsabilité, assur (à juger)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (font-size:.75rem font-size:1.0625rem )

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/cabinet/`
- `/honoraires/`
- `/rendez-vous/`
- `/mentions/`

## Journaux

- `/home/user/KYW-test-restaurant/.logs/derenne-associes-awwwards-revue1-build.log`
- `/home/user/KYW-test-restaurant/.logs/derenne-associes-awwwards-revue1-audit.log`
- `/home/user/KYW-test-restaurant/.logs/derenne-associes-awwwards-revue1-metier.log`
