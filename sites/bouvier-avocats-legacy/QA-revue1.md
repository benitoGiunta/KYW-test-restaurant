# QA revue 1 : bouvier-avocats / legacy (avocat-v3)

Build : `dist/bouvier-avocats/legacy/` (15 pages construites, 14 pages HTML hors sitemap). Serveur local port 4657, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/bouvier-avocats/legacy/`) | `.shots-bouvier-avocats-legacy-revue1/home/` | `.shots-bouvier-avocats-legacy-revue1/home/planche.png` |
| Le cabinet (`/le-cabinet/`) | `.shots-bouvier-avocats-legacy-revue1/bouvier-avocats-item/` | `.shots-bouvier-avocats-legacy-revue1/bouvier-avocats-item/planche.png` |
| 404 du site (`/404.html`) | `.shots-bouvier-avocats-legacy-revue1/404-site/` | `.shots-bouvier-avocats-legacy-revue1/404-site/planche.png` |

La 404 racine `.shots-bouvier-avocats-legacy-revue1/404/` (restaurants) est ignorée. Les planches ont été générées sans erreur, mais `planche.py` a affiché trois avertissements « ignoré » pour les valeurs `--colonnes 4 --largeur 480` (les options n'ont pas été reconnues, les planches restent produites à 1920 px de large).

## Chiffres des report.json

| Mesure | Accueil | Le cabinet | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| Axe « serious » | 0 | 0 | 0 |
| Axe « contrastNeedsReview » | 0 | 0 | 0 |
| LCP desktop (ms) | 160 | 88 | 32 |
| LCP mobile (ms) | 1560 | 824 | 860 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments GL cachés | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage du focus | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 12 |
| Mouvement en réduit (`moving`) | false | false | false |
| Texte caché en réduit | 0 | 0 | 0 |

Le champ `skipLinkFirst` vaut `false` sur les trois pages alors que le premier arrêt est « Aller au contenu » : à vérifier par la revue suivante (le champ n'est peut-être pas l'indicateur attendu).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 37 WARN**.
- Poids de la page la plus lourde : `/bouvier-avocats/legacy/le-cabinet/`, environ 907 Ko (HTML 3, JS 1 gz, CSS 4 gz, polices 75, images 822).
- Répartition des WARN par page : accueil 3, contact 4, domaines-expertise 6, faq 2, frais-et-honoraires 2, claire-guillaume 2, geoffroy-bouvier 2, henri-lesne 2, justine-bouvier 2, le-cabinet 2, lise-roiseux 2, mentions-legales 2, privacy 2, thibault-bouvier 2, site 2.
- Types de WARN relevés : `no canonical link` (sur plusieurs pages), `missing twitter:card` (sur plusieurs pages), phrases répétées 2 fois (accueil : « Appeler le 081 25 01 00 Écrire au cabinet » ; domaines-expertise : plusieurs intitulés de domaines et listes d'avocats), `no robots.txt` et `no sitemap` (site).

## Contrôle métier (controle-metier.sh bouvier-avocats legacy)

Le journal complet fait 12 lignes. Aucune ligne ne porte les marqueurs ALERTE, « à juger » ou « montant sur ». Lignes relevées :

- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `lien 200 https://avocats.be/trouver-une-avocate`
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/bouvier-avocats/legacy/404.html`
- §9 : `Louvain1991-1992 : licence de spécialisation en droit économique, UCLouvain`
- §9 : `Louvain1992-1993 : licence de spécialisation en droit économique et des assurances`
- §9 : `i>1992-1993 : licence de spécialisation en droit fiscal, ULB </d` (balise HTML brute dans le texte extrait : à vérifier)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)

## Pages non capturées par le crawl

Le crawl a capturé l'accueil, `/le-cabinet/` et la 404 du site. Restent à capturer (à faire par l'agent suivant) : `/claire-guillaume/`, `/frais-et-honoraires/`, `/thibault-bouvier/`, `/geoffroy-bouvier/`, `/lise-roiseux/`, `/mentions-legales/`, `/contact/`, `/henri-lesne/`, `/domaines-expertise/`, `/privacy/`, `/justine-bouvier/`, `/faq/`.

## Journaux

Dans `.logs/` : `bouvier-avocats-legacy-revue1-build.log`, `-shoot.log`, `-audit.log`, `-404.log`, `-planche.log`, `-metier.log`, `bouvier-avocats-legacy-serve.log`.
