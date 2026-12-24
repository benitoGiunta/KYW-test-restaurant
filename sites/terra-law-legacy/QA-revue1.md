# QA revue 1 : terra-law legacy (avocat-v2)

Build : `scripts/q.sh terra-law-legacy-revue1-build` exit 0 (15 pages, sitemap créé). Serveur 127.0.0.1:5822 (arrêté après captures).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terra-law/legacy/` | `.shots-terra-law-legacy-revue1/home/` | `.shots-terra-law-legacy-revue1/home/planche.png` |
| Avocats `/terra-law/legacy/avocats/` | `.shots-terra-law-legacy-revue1/terra-law-item/` | `.shots-terra-law-legacy-revue1/terra-law-item/planche.png` |
| 404 du site `/terra-law/legacy/404.html` | `.shots-terra-law-legacy-revue1/404-site/` | `.shots-terra-law-legacy-revue1/404-site/planche.png` |

La 404 racine (`.shots-terra-law-legacy-revue1/404/`) est ignorée, conformément à la consigne.

## Chiffres (report.json)

| Mesure | Accueil | Avocats | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 0 (0) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 88 | 52 | 44 (élément h1) |
| LCP mobile (ms) | 916 | 960 | 764 (élément p.pied__ordre) |
| Débordement horizontal | non | non | non mesuré (clé absente du report) |
| Texte caché (reduced) | 0 | 0 | 0 |
| Focus visible absent / invisible | 0 / 0 | 0 / 0 | aucun (listes vides) |
| Piège clavier | non | non | non |
| Lien d'évitement en premier | false | false | false (premier arrêt : « Aller au contenu ») |
| Survol sans changement | 1 (h-04, « Terra Law, accueil ») | 1 (h-02, « Terra Law, accueil ») | 0 |
| Survol couleur seule | 3 (« Voir les matières », « Avocats », « Contact ») | 2 (« Julien Bouillard Avocat associé », « Contact ») | 1 (« Retour à l’accueil ») |
| FPS défilement desktop / mobile | 61 / 61 | 61 / 60 | 60 / 61 |

Notes de l'outil : FPS desktop mesuré sur GPU logiciel (plancher, non une mesure). Mobile : ralentissement CPU x4 et 4G lente.

## Audit (`audit.mjs`)

0 FAIL, 4 WARN :
- WARN matieres : phrase répétée 2 fois « Recours contre le permis d’un tiers devant le Conseil d’État »
- WARN matieres : phrase répétée 2 fois « Recours contre un refus de permis devant le Conseil d’État »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (à la racine servie ; le build annonce `sitemap-index.xml` dans `sites/terra-law-legacy/dist`)

Audit : 14 pages crawlées ; page la plus lourde `/terra-law/legacy/avocats/` (~443 Ko).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law legacy`)

Aucune ligne ALERTE, « à juger » ou « montant sur ». Sorties complètes :
- 14 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/terra-law/legacy/404.html
- §9 : litiges lors de l’exécutionExpertise

## Pages non capturées par le crawl (à capturer par l'agent suivant)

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

Le crawl a produit 14 pages, mais seules l'accueil, la liste des avocats et la 404 ont été photographiées.
