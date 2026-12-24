# QA revue 3 — arcis-avocats / portfolio (version avocat-v2)

Build : `dist/arcis-avocats/portfolio/` (exit 0, 8 pages, sitemap créé).
Serveur de test : port 4935 (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/arcis-avocats/portfolio/` (accueil) | `.shots-arcis-avocats-portfolio-revue3/home/` | `.shots-arcis-avocats-portfolio-revue3/home/planche.png` |
| `/arcis-avocats/portfolio/matieres/` | `.shots-arcis-avocats-portfolio-revue3/arcis-avocats-item/` | `.shots-arcis-avocats-portfolio-revue3/arcis-avocats-item/planche.png` |
| `/arcis-avocats/portfolio/404.html` (404 du site) | `.shots-arcis-avocats-portfolio-revue3/404-site/` | `.shots-arcis-avocats-portfolio-revue3/404-site/planche.png` |
| `/__shoot-missing-page-…` (404 racine de dist/, hors site) | `.shots-arcis-avocats-portfolio-revue3/404/` | `.shots-arcis-avocats-portfolio-revue3/404/planche.png` |

La 404 racine (page « Page introuvable · KYW ») appartient à la racine de `dist/` (restaurants), elle n'est pas comptée dans les constats du site.

## Chiffres par page (report.json)

| Indicateur | Accueil | Matières | 404 du site | 404 racine (hors site) |
|---|---|---|---|---|
| Erreurs console | 0 | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 | 2 nœuds `color-contrast` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 72 / 1004 | 48 / 852 | 44 / 1020 | 28 / 220 |
| Débordement horizontal | non / non | non / non | non / non | non / non |
| Éléments cachés (hidden text) | 0 | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Focus clavier visible manquant / invisible | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Premier arrêt clavier = lien d'évitement | non (flag `skipLinkFirst: false`) | non (flag `false`) | non (flag `false`) | non |
| Survol sans changement visuel | 0 cible sur 7 | 4 cibles sur 7 | 0 cible sur 1 | 2 cibles sur 2 |
| Mouvement en préférence réduite | non | non | non | non |
| Fichiers de la page (rapport) | 39 | 39 | 22 | 27 |
| FPS défilement desktop | 60 | 60 | 60 | 61 |

Les cibles « sans changement de survol » de la page Matières sont : « Maître Hélène Preumont », « Arcis Avocats, accueil », « Matières », « Me Preumont 0472.86.72.04 ».

Le champ `skipLinkFirst` vaut `false` sur les trois pages du site alors que le premier arrêt clavier listé est « Aller au contenu » ; le rapport ne conclut pas, il est reporté tel quel.

## Audit (`audit.mjs`)

Crawl : 7 pages depuis `http://127.0.0.1:4935/arcis-avocats/portfolio/`. Page la plus lourde : `/avocates/`, ~374 Ko.
Résultat : **0 FAIL, 5 WARN**.

- WARN `/avocates/` : phrase répétée 2 fois « Elle accepte d’intervenir dans le cadre de l’aide juridique. »
- WARN `/publications/` : 6 tirets em/en dans le texte visible
- WARN `/mentions/` : phrase répétée 3 fois « Rue du Lombard 21, 5000 Namur »
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`

Note : le build a bien créé `sitemap-index.xml` (plugin sitemap), l'audit ne le détecte pas comme sitemap.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Captures faites : accueil (`/`) et `/matieres/`, plus le 404 du site.
Non capturées :
- `/avocates/`
- `/contact/`
- `/mentions/`
- `/publications/`
- `/rendez-vous/`

## Contrôle métier (`agents/avocat/v2/controle-metier.sh arcis-avocats portfolio`)

Sortie complète (9 lignes) :

- `== arcis-avocats/portfolio : 7 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 8 page(s)`
- `polices tierces : 0`
- `404 du site : dist/arcis-avocats/portfolio/404.html`
- `§9 : 8">H. Preumont &amp; C. Nassaut (dir.), Expertise. Vision transversale et pratique en …` (ligne tronquée par le script)
- `§9 : s octobre 2014. Titre de spécialiste en droit du travail (nomenclature 10.` (ligne tronquée par le script)
- `§9 : urMaster en droit à finalité spécialisée « justice civile et pénale », Uni` (ligne tronquée par le script)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Les trois lignes `§9` sont des extraits de texte, sans libellé de statut : à juger par le relecteur humain.
