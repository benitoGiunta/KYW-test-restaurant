# QA build : gabarits/avocats-d07

Build : `scripts/q.sh avocats-d07-build-build node scripts/build-site.mjs gabarits/avocats-d07` : exit 0, 40 pages, sortie `gabarits/avocats-d07/dist` puis `dist/gabarits/avocats-d07/`. Journal : `.logs/avocats-d07-build-build.log`.

Serveur local : `serve.mjs dist --port 4512` (PID 21621, arrêté après usage). Journal : `.logs/serve-avocats-d07.log`.

Captures : `.shots-avocats-d07-build/<page>/` (un `report.json` par dossier). Le crawl (`--crawl --nav`) a repéré 39 pages, mais `shoot.mjs` n'en a capturé que 3 (voir ci-dessous).

## Pages capturées

### Accueil `/gabarits/avocats-d07/`
- Captures : `.shots-avocats-d07-build/home/` (d-00 à d-07, d-90 à d-92, h-01 à h-07, k-01 à k-04, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d07-build/home/planche.png` (1920 x 5280, 19 images)
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation.
- LCP desktop 216 ms, mobile 2292 ms.
- CLS desktop 0, mobile 0,387.
- Débordement horizontal : non (desktop et mobile). Éléments en débordement : 0.
- Chargement (load) : desktop 326 ms, mobile 2245 ms. Premier écran stable : desktop 3090 ms, mobile 4325 ms.
- Texte caché : 0 (mouvement réduit : pas de mouvement).
- Clavier : arrêts « la page d'accueil », « Réalisé par », puis sortie du document. Lien d'évitement en premier : non. Focus non visible : 0. Focus invisible : 0. Blocage : non.
- Survol : 2 cibles testées (h-01, h-02), aucun changement au survol (noHoverChange 2).

### Gabarit d'article `/gabarits/avocats-d07/matieres/`
- Captures : `.shots-avocats-d07-build/gabarits-item/` (d-00 à d-07, d-90 à d-92, h-01 à h-06, k-01 à k-04, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d07-build/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation.
- LCP desktop 92 ms, mobile 988 ms.
- CLS desktop 0, mobile 0,016.
- Débordement horizontal : non. Éléments en débordement : 0.
- Chargement (load) : desktop 112 ms, mobile 1860 ms. Premier écran stable : desktop 2379 ms, mobile 4058 ms.
- Texte caché : 0 (mouvement réduit : pas de mouvement).
- Clavier : arrêts « la page d'accueil », « Réalisé par », puis sortie du document. Lien d'évitement en premier : non. Focus non visible : 0. Focus invisible : 0. Blocage : non.
- Survol : 2 cibles testées, aucun changement au survol (noHoverChange 2).

### Page 404 (sonde `__shoot-missing-page-*`)
- Captures : `.shots-avocats-d07-build/404/` (d-00 à d-07, d-90 à d-92, k-01, k-02, h-01, h-02, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d07-build/404/planche.png` (1920 x 5280, 19 images)
- Titre : « Page introuvable · KYW ». H1 : « Page introuvable ».
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- LCP desktop 64 ms, mobile 300 ms.
- CLS desktop 0, mobile 0.
- Débordement horizontal : non. Éléments en débordement : 0.
- Chargement (load) : desktop 44 ms, mobile 461 ms. Premier écran stable : desktop 2325 ms, mobile 2560 ms.
- Texte caché : 0.
- Clavier : aucun focus non visible ni invisible. Blocage : non.
- Survol : 2 cibles testées, aucun changement au survol.

## Audit (`audit.mjs`)
- Résultat : 0 FAIL, 78 WARN. Pages explorées : 39. Poids de la page la plus lourde (`/gabarits/avocats-d07/`) : ~168 Ko.
- WARN de contenu :
  - Titre de 148 caractères (`situations/contrats-et-conditions/`, limite 70) ; titre de 85 caractères (`matieres/entreprises/`).
  - Tirets cadratins ou demi-cadratins dans le texte visible : 11 pages (12 occurrences). Deux sur `situations/contrats-et-conditions/`, une sur chacune des 10 autres pages signalées.
  - Phrase répétée 2 fois : « Que vous soyez maître d’ouvrage, architecte, ingénieur ou entrepreneur » (`matieres/construction/`).
- WARN du site : pas de `robots.txt`, pas de `sitemap` (l'audit ne trouve pas de sitemap ; le build écrit `sitemap-index.xml` dans `gabarits/avocats-d07/dist`).

## Points constatés
- `shoot.mjs` a crawlé 39 pages mais n'en a capturé que 3 (accueil, un article, la sonde 404) : les autres pages n'ont pas de captures ni de rapport.
- Seule violation axe sérieuse : contraste du pied de page KYW (`.kyw-footer__note`, `span`), 4,36:1 sur fond #fbfaf8, sur la sonde 404.
- Mobile accueil : LCP 2292 ms et CLS 0,387, contre 988 ms et 0,016 sur l'article et 300 ms et 0 sur la 404.
- Survol : aucun changement visuel sur les cibles testées (dont le lien « la page d'accueil » et « Réalisé par »).

Aucune source modifiée.
