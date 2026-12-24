# QA build — terra-law / legacy (avocat-v2, passe build)

Source : `dist/terra-law/legacy/` servi sur `http://127.0.0.1:5822/terra-law/legacy/` (serveur arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-build/`. Journal des commandes : `.logs/terra-law-legacy-build-*.log`.

## Build

- `scripts/build-site.mjs sites/terra-law-legacy` : exit 0, 15 pages construites, sitemap créé.

## Pages capturées

Le crawl de `shoot.mjs --crawl --nav` n'a trouvé que 2 pages du site (+ la 404 de test).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terra-law/legacy/` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-build/home/planche.png` |
| Avocats `/terra-law/legacy/avocats/` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-build/terra-law-item/` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-build/terra-law-item/planche.png` |
| 404 du site `/terra-law/legacy/404.html` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-build/404-site/` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-build/404-site/planche.png` |

Le dossier `.shots-terra-law-legacy-build/404/` (404 de la racine de `dist/`, hors site) est ignoré comme demandé.

Les planches ont été produites avec `planche.py` sans les options `--colonnes` et `--largeur` (le script les lit comme des fichiers, il ignore ces arguments ; les planches font 1920 px de large).

## Chiffres (report.json)

| Mesure | Accueil | Avocats | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (dont sérieuses) | 0 (0 sérieuse, 0 contraste à revoir) | 0 (0, 0) | 0 (0, 0) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | non relevé (0 / 0 non renseigné) |
| LCP bureau (ms) | 104 | 92 | 36 |
| LCP mobile (ms) | 908 | 952 | 808 |
| Élément LCP bureau / mobile | img / img | img / img | h1 / p.pied__ordre |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cibles trop petits bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments WebGL présents | non | non | non |
| Éléments cachés (hiddenText) | 0 | 0 | 0 |
| Animation en mouvement au repos (reduced) | non | non | non |
| FPS défilement bureau (headless, plancher) | 60 | 61 | 61 |
| FPS défilement mobile (4x CPU) / pire trame (ms) | 61 / 17 | 61 / 17 | 60 / 17 |
| Arrêts de navigation clavier | 12 | 12 | 12 |
| Cibles de survol testées | 6 | 5 | 1 |
| Hauteur page bureau / mobile (px) | 3939 / 4965 | 1781 / 2301 | 900 / 909 |
| Titre (bureau) | Terra Law, cabinet d’avocats à Namur | Les avocats de Terra Law, Namur | Page introuvable | Terra Law |

## Audit (`audit.mjs`)

- Crawl de l'audit : 14 pages. Poids le plus lourd : `/terra-law/legacy/avocats/` (~443 KB).
- Résultat : 0 FAIL, 18 WARN.
- WARN « missing twitter:card » sur 14 pages : accueil, avocats/, matieres/, actualites/, contact/, mentions-legales/, avocats/julien-bouillard/, gautier-beaujean/, sophie-baudoin/, loic-anciaux-de-faveaux/, lucas-conroux/, nelson-gattucci/, chloe-playoust/, louise-kramski/.
- WARN « sentence repeated 2x » sur matieres/ : « Recours contre le permis d’un tiers devant le Conseil d’État » et « Recours contre un refus de permis devant le Conseil d’État ».
- WARN site : « no robots.txt » (absent de `dist/terra-law/legacy/`) ; « no sitemap » (l'audit ne voit pas la carte ; `dist/terra-law/legacy/sitemap-index.xml` et `sitemap-0.xml` existent).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law legacy`)

Aucune ligne ALERTE, « à juger » ou « montant sur ». Sortie complète :

- `== terra-law/legacy : 14 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/terra-law/legacy/404.html`
- `§9 : litiges lors de l’exécutionExpertise`

## Pages du site non capturées

Pages construites dans `dist/terra-law/legacy/` et non capturées par le crawl (à capturer par l'agent suivant) :

- `/terra-law/legacy/index.html` : déjà couverte par l'accueil ; à vérifier (même URL que `/terra-law/legacy/`).
- `/terra-law/legacy/actualites/`
- `/terra-law/legacy/contact/`
- `/terra-law/legacy/matieres/`
- `/terra-law/legacy/mentions-legales/`
- `/terra-law/legacy/avocats/julien-bouillard/`
- `/terra-law/legacy/avocats/gautier-beaujean/`
- `/terra-law/legacy/avocats/sophie-baudoin/`
- `/terra-law/legacy/avocats/loic-anciaux-de-faveaux/`
- `/terra-law/legacy/avocats/lucas-conroux/`
- `/terra-law/legacy/avocats/nelson-gattucci/`
- `/terra-law/legacy/avocats/chloe-playoust/`
- `/terra-law/legacy/avocats/louise-kramski/`
