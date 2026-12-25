# QA revue 2 : davreux-avocats / awwwards (avocat-v2)

Build : `dist/davreux-avocats/awwwards/` (6 pages HTML). Serveur local 127.0.0.1:4521, arrêté après les captures.
Captures : `.shots-davreux-avocats-awwwards-revue2/`. La 404 racine du crawl (`.shots-davreux-avocats-awwwards-revue2/404/`) est celle de `dist/`, ignorée.

## Pages capturées

### Accueil `/davreux-avocats/awwwards/`
- Dossier : `.shots-davreux-avocats-awwwards-revue2/home/` (report.json)
- Planche : `.shots-davreux-avocats-awwwards-revue2/home/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation, 0 serious, 6 contrastNeedsReview
- Bureau : LCP 120 ms (`p.hero__phrase`), CLS 0, débordement horizontal non, éléments cachés 0, cibles petites 0, hover 5 états
- Mobile (throttled) : LCP 904 ms (`p.hero__phrase`), CLS 0, débordement non
- Clavier : pas de focus invisible, pas de piège ; skipLinkFirst = false (1er arrêt : « Aller au contenu »)
- Mouvement réduit : 0 élément en mouvement

### Matières `/davreux-avocats/awwwards/matieres/`
- Dossier : `.shots-davreux-avocats-awwwards-revue2/davreux-avocats-item/` (report.json)
- Planche : `.shots-davreux-avocats-awwwards-revue2/davreux-avocats-item/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation, 0 serious, 3 contrastNeedsReview
- Bureau : LCP 40 ms (`h2#personnes-t.titre`), CLS 0, débordement non, cibles petites 0, hover 5 états
- Mobile (throttled) : LCP 920 ms (`p.chapo`), CLS 0, débordement non
- Clavier : pas de focus invisible, pas de piège ; skipLinkFirst = false

### 404 du site `/davreux-avocats/awwwards/404.html`
- Dossier : `.shots-davreux-avocats-awwwards-revue2/404-site/` (report.json)
- Planche : `.shots-davreux-avocats-awwwards-revue2/404-site/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation, 0 serious, 4 contrastNeedsReview
- Bureau : LCP 44 ms (`h1.display`), CLS 0, débordement non
- Mobile (throttled) : LCP 928 ms (`p.chapo`), CLS 0, débordement non

## Pages non capturées (à capturer par l'agent suivant)
- `/davreux-avocats/awwwards/cabinet/`
- `/davreux-avocats/awwwards/mentions/`
- `/davreux-avocats/awwwards/rendez-vous/`

## Audit (`audit.mjs`, 5 pages crawlées)
- 0 FAIL, 4 WARN :
  - `/davreux-avocats/awwwards/cabinet/` : phrase répétée 3x « Avocat au barreau de Namur, Partner »
  - `/davreux-avocats/awwwards/cabinet/` : phrase répétée 2x « Licencié en droit de l’Université Catholique de Louvain »
  - site : pas de robots.txt
  - site : pas de sitemap
- Poids le plus lourd : `/davreux-avocats/awwwards/cabinet/`, ~427 KB (html 4, JS 61 gz, CSS 5 gz, polices 54, images 303)

## Contrôle métier (`agents/avocat/v2/controle-metier.sh`)
- Aucune ligne ALERTE, aucune ligne « à juger », aucune ligne « montant sur ».
- Sortie : 5 pages ; lien https://avocats.be/deontologie en 200, lié sur 1 page ; polices tierces : 0 ; 404 du site : `dist/davreux-avocats/awwwards/404.html`.
- Ligne de contrôle : « §9 : Droit du bail de tous types / Expertise immobilière » (extrait, à titre informatif).
