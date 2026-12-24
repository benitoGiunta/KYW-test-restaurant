# QA build : arcis-avocats / legacy (avocat-v2, passe build)

Build : `dist/arcis-avocats/legacy/` (6 pages générées par Astro, sitemap-index créé).
Serveur de capture : `http://127.0.0.1:4937/arcis-avocats/legacy/` (arrêté après la capture).
Journaux : `.logs/arcis-avocats-legacy-build-*.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/arcis-avocats/legacy/` | `.shots-arcis-avocats-legacy-build/home/` | `.shots-arcis-avocats-legacy-build/home/planche.png` |
| Fiche avocate `/avocats/helene-preumont/` | `.shots-arcis-avocats-legacy-build/arcis-avocats-item/` | `.shots-arcis-avocats-legacy-build/arcis-avocats-item/planche.png` |
| 404 du site `404.html` | `.shots-arcis-avocats-legacy-build/404-site/` | `.shots-arcis-avocats-legacy-build/404-site/planche.png` |

La 404 du dossier `.shots-arcis-avocats-legacy-build/404/` (racine de `dist/`, page restaurants) est ignorée.

## Pages non capturées

Le crawl n'a pas atteint ces pages du site ; l'agent suivant doit les capturer :
- `/avocats/coralie-devies/`
- `/mentions-legales/`
- `/politique-de-confidentialite/`

## Chiffres (report.json)

| Mesure | Accueil | Fiche Hélène Preumont | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrastNeedsReview 17) | 0 (serious 0) | 0 (serious 0) |
| LCP desktop (ms) / élément | 184 / img.photo | 56 / img.photo | 56 / h1 |
| LCP mobile (ms) / élément | 892 / img.photo | 1088 / img.photo | 840 / h1 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte masqué en reduced motion) | 0 | 0 | 0 |
| Cibles tactiles petites (mobile) | 0 | 0 | 0 |
| FPS défilement desktop (pire trame) | 61 (17 ms) | 61 (17 ms) | 60 (17 ms) |
| Clavier : arrêts de tabulation | 12 | 12 | 12 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier arrêt | non | non | non |
| Mouvement en reduced motion | non | non | non |

Le premier arrêt clavier de l'accueil et des deux autres pages est « Aller au contenu » (lien d'évitement) ; le contrôle `skipLinkFirst` renvoie néanmoins `false`.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 4 WARN**. Cinq pages explorées par l'audit (accueil, fiche, 404 et deux pages du crawl).
- WARN 1 : `/arcis-avocats/legacy/` : phrase répétée 2 fois : « Avocate au barreau de Namur, associée fondatrice ».
- WARN 2 : `/arcis-avocats/legacy/avocats/helene-preumont/` : 6 tirets em/en dans le texte visible.
- WARN 3 : site : pas de `robots.txt`.
- WARN 4 : site : pas de `sitemap`. (Le build crée pourtant `sitemap-index.xml` ; le contrôle ne le reconnaît pas.)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh arcis-avocats legacy`)

Aucune ligne ALERTE, « à juger » ni « montant sur ».

Lignes relevées :
- lien 200 : https://avocats.be/aide-juridique
- lien 200 : https://avocats.be/deontologie
- lien 200 : https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 6 page(s)
- polices tierces : 0
- 404 du site : `dist/arcis-avocats/legacy/404.html`
- §9 (extraits) : « e fondatrice d'ARCIS. Titre de spécialiste en droit du travail et en droit de la » ; « H. Preumont & C. Nassaut (dir.), Expertise. Vision transversale et pratique en » ; « Master en droit à finalité spécialisée « justice civile et pénale », Uni »

## Outil : planche.py

`scripts/planche.py` ne lit pas les options `--colonnes` et `--largeur` : leurs valeurs (4 et 480) sont prises pour des fichiers (« ignoré 4 », « ignoré 480 ») et la planche est produite avec les valeurs par défaut (1920 px de large). Constat à traiter dans l'outillage, non corrigé ici.
