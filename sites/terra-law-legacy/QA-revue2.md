# QA revue2 : terra-law / legacy (avocat-v2)

Faits uniquement, produits par l'agent « captures » (Haiku) à partir du build `dist/terra-law/legacy/` servi en local (port 5822, arrêté après capture). Aucune analyse de design.

## Build

- `scripts/build-site.mjs sites/terra-law-legacy` : exit 0, 15 pages construites, sitemap créé.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| `/terra-law/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-revue2/home/planche.png` |
| `/terra-law/legacy/avocats/` (liste avocats, crawl) | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-revue2/terra-law-item/` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-revue2/terra-law-item/planche.png` |
| `/terra-law/legacy/404.html` (404 du site) | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-terra-law-legacy-revue2/404-site/planche.png` |

Le dossier `.shots-terra-law-legacy-revue2/404/` correspond à la 404 racine de `dist/` (restaurants) et est ignoré.

Note outil : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec les valeurs par défaut (1920 px de large, 19 images pour home et terra-law-item, 14 pour 404-site).

## Chiffres par page (report.json)

Mesures headless : FPS bureau tournant sur GPU logiciel (plancher, non représentatif). Les valeurs mobiles (4x CPU, 4G lente) sont les chiffres retenus.

| Indicateur | Accueil | /avocats/ | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (sérieuses : 0, contraste à revoir : 0) | 0 (0, 0) | 0 (0, 0) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / non relevé dans le résumé |
| LCP bureau (ms) | 72 (img) | 48 (img) | 40 (h1) |
| LCP mobile (ms) | 908 (img) | 912 (img) | 820 (p.pied__ordre) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| FPS défilement bureau / mobile | 61 / 61 | 60 / 60 | 60 / 61 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Canvas WebGL cachés (mobile, champ `glHidden`) | aucun | aucun | aucun |
| Focus clavier sans indicateur visible | aucun | aucun | aucun |
| Focus invisible / piège clavier | aucun / non | aucun / non | aucun / non |
| Lien d'évitement en premier | oui (« Aller au contenu ») | oui | oui |

Ordre de tabulation (accueil) : Aller au contenu, accueil, Avocats, Matières, Actualités, NL, Contact, Joindre un avocat, Voir les matières, adresse, nom de l'avocat associé, téléphone.

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 4 WARN.
- WARN `/terra-law/legacy/matieres/` : phrase répétée 2 fois, « Recours contre le permis d’un tiers devant le Conseil d’État ».
- WARN `/terra-law/legacy/matieres/` : phrase répétée 2 fois, « Recours contre un refus de permis devant le Conseil d’État ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Poids de la page la plus lourde (`/avocats/`) : ~443 Ko ; HTML 3, JS 1 (gz), CSS 4 (gz), polices 68, images 367.

Note : l'audit signale l'absence de `robots.txt` et de `sitemap`, alors que le build a créé `sitemap-index.xml` dans `dist/` ; le contrôle de l'audit n'a pas été analysé plus loin.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law legacy`)

Sortie complète (exit 0), copiée telle quelle :

- `== terra-law/legacy : 14 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/terra-law/legacy/404.html`
- `§9 :  litiges lors de l’exécutionExpertise` (ligne telle que produite par le contrôle, sans étiquette ALERTE, « à juger » ni « montant sur »)

Aucune ligne ALERTE, « à juger » ou « montant sur » n'est signalée par le contrôle. Le nombre de pages du contrôle (14) diffère du build (15) : la 404 n'est pas comptée.

## Pages du site non capturées par le crawl

À capturer par l'agent suivant :

- `/terra-law/legacy/actualites/`
- `/terra-law/legacy/avocats/chloe-playoust/`
- `/terra-law/legacy/avocats/gautier-beaujean/`
- `/terra-law/legacy/avocats/julien-bouillard/`
- `/terra-law/legacy/avocats/loic-anciaux-de-faveaux/`
- `/terra-law/legacy/avocats/louise-kramski/`
- `/terra-law/legacy/avocats/lucas-conroux/`
- `/terra-law/legacy/avocats/nelson-gattucci/`
- `/terra-law/legacy/avocats/sophie-baudoin/`
- `/terra-law/legacy/contact/`
- `/terra-law/legacy/matieres/`
- `/terra-law/legacy/mentions-legales/`

## Publication et commits

Aucun commit, aucune publication (`scripts/publier.sh` non lancé), aucun fichier source modifié. Seuls `QA-revue2.md` (ce fichier), les captures `.shots-terra-law-legacy-revue2/` et les journaux `.logs/terra-law-legacy-*` ont été créés.
