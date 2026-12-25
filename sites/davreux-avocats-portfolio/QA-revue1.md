# QA revue 1 : davreux-avocats / portfolio

Faits seulement (captures, audit, contrôle métier). Build : `dist/davreux-avocats/portfolio/` (32 fichiers HTML, build OK, exit 0). Serveur local 127.0.0.1:4520, arrêté après les captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/davreux-avocats/portfolio/` | `.shots-davreux-avocats-portfolio-revue1/home/` | `.shots-davreux-avocats-portfolio-revue1/home/planche.png` |
| Matières `/matieres/` (dossier « davreux-avocats-item ») | `.shots-davreux-avocats-portfolio-revue1/davreux-avocats-item/` | `.shots-davreux-avocats-portfolio-revue1/davreux-avocats-item/planche.png` |
| 404 du site `404.html` (capture ciblée, hovers 0) | `.shots-davreux-avocats-portfolio-revue1/404-site/` (8 images, pas de report.json) | `.shots-davreux-avocats-portfolio-revue1/404-site/planche.png` |

Le dossier `.shots-davreux-avocats-portfolio-revue1/404/` est la 404 de la racine de `dist/` (restaurants) : ignorée, comme demandé.

## Chiffres des report.json

Accueil (home) :
- Erreurs console / page : 0 ; requêtes en échec : 0
- Bureau : LCP 76 ms (`a#cran-dommage-corporel`), CLS 0,001 ; débordement horizontal : non ; éléments hors cadre : 0 ; petites cibles : 0 ; FPS défilement 60
- Mobile (throttlé) : LCP 992 ms (`h1.scene__titre`), CLS 0 ; débordement : non ; petites cibles : 0 ; FPS 61
- Axe : 0 violation ; 11 à revoir (contraste, non tranché par l'outil)
- Clavier : 12 arrêts ; lien d'évitement en premier : non ; focus invisible : 0 ; piège : non
- Survol : 7 cibles ; 1 sans changement au survol (« Réparation du dommage corporel » h-02) ; 3 avec changement de couleur seul (« Précédente », « Prendre rendez-vous », « Namur »)
- Mouvement réduit : texte caché 0 ; animation active : non

Matières (`/matieres/`) :
- Erreurs console / page : 0 ; requêtes en échec : 0
- Bureau : LCP 60 ms (h1), CLS 0,001 ; débordement : non ; petites cibles : 0 ; FPS 60
- Mobile : LCP 968 ms (h1), CLS 0 ; débordement : non ; petites cibles : 0 ; FPS 60
- Axe : 0 violation ; 0 à revoir
- Clavier : 12 arrêts ; focus invisible : 0 ; piège : non
- Survol : 7 cibles ; 1 sans changement ; 3 couleur seule ; 0 recouverte
- Mouvement réduit : texte caché 0 ; animation active : non

404 du site (capture ciblée) :
- Pas de report.json produit : seules les captures sont disponibles.

## Audit (`audit.mjs`, racine du site)

- 31 pages explorées ; page la plus lourde : `/davreux-avocats/portfolio/`, environ 339 Ko
- Résultat : **0 FAIL, 11 WARN**
- WARN répétitions de phrases :
  - « Gestion des sols et des déchets » (4x) sur l'accueil
  - « Droit des médias et de la presse » (3x) sur l'accueil
  - « L’avocat du bureau de Namur qui la pratique » (18x) sur l'accueil
  - « Jean-François Davreux Partner, barreau de Namur » (7x) sur l'accueil
  - « Les avocats du bureau de Namur qui la pratiquent » (7x) sur l'accueil
  - « Frédéric Loute Partner, barreau de Namur » (9x) sur l'accueil
  - « Sylvianne Leprince Partner, barreau de Namur » (6x) sur l'accueil
  - « Lionel-Albert Baum Partner, barreau de Namur » (5x) sur l'accueil
  - « Licencié en droit de l’Université Catholique de Louvain. » (2x) sur `/avocats/`
  - site : pas de robots.txt
  - site : pas de sitemap (le build écrit pourtant `sitemap-index.xml` dans `dist/`)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh davreux-avocats portfolio`)

Sortie complète (journal `.logs/davreux-avocats-portfolio-revue1-metier.log`) :
- 31 pages
- lien 200 : https://avocats.be/deontologie
- lien 200 : https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 32 page(s)
- polices tierces : 0
- 404 du site : `dist/davreux-avocats/portfolio/404.html`
- Une ligne tronquée par le script : « §9 : Droit du bail de tous types… Présentat » (texte brut, à lire dans le journal)
- Aucune ligne ALERTE, « à juger » ni « montant sur ».

## Pages du site non capturées par le crawl

Le crawl n'a capturé que l'accueil et `/matieres/`. Restent à capturer (29 pages) :
- `/avocats/`, `/contact/`, `/mentions/`, `/rendez-vous/`
- `/matieres/` sous-pages : amenagement-territoire, assurances, baux-copropriete, carrieres, circulation-routiere, construction, contrats, dommage-corporel, droit-administratif, droit-civil, droit-commercial, droit-eau, droits-reels, expropriation, famille, immobilier, implantations-commerciales, marches-publics, medias-presse, procedures-collectives, recouvrement, restructurations, societes, sols-dechets, urbanisme-environnement
