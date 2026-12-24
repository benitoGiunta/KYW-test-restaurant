# QA jury 1 : entreprise-generale-d02-questions-franches

Build : `scripts/q.sh entreprise-generale-d02-questions-franches-jury1-build` : exit 0, 6 pages construites (404, devis, index, questions, realisations, services). Journal : `.logs/entreprise-generale-d02-questions-franches-jury1-build.log`.

Serveur : `dist` sur http://127.0.0.1:4502, arrêté après la passe (PID 31254).

Captures : `.shots-entreprise-generale-d02-questions-franches-jury1/`. Audit : `.logs/entreprise-generale-d02-questions-franches-jury1-audit.log` (5 pages crawlées, 0 FAIL, 8 WARN).

Planches (19 images chacune, 1920 x 5280 px) : `.shots-entreprise-generale-d02-questions-franches-jury1/<page>/planche.png`. Remarque : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers et les a ignorés ; largeur par défaut utilisée.

## Page home (`/gabarits/entreprise-generale-d02-questions-franches/`)

- Planche : `.shots-entreprise-generale-d02-questions-franches-jury1/home/planche.png`
- Captures : `home/report.json`, `home/d-*.png` (desktop), `home/m-*.png` (mobile), `home/h-*`, `home/k-*`, `home/r-*`
- Erreurs console : 0. Requêtes en échec : 0.
- Desktop : LCP 132 ms (h1), CLS 0, débordement horizontal non, hauteur 10273 px, cibles trop petites 0, FPS scroll 47.
- Mobile (ralenti) : LCP 1060 ms (h1), CLS 0, débordement horizontal non, hauteur 9151 px, FPS scroll 60.
- Axe : 0 violation.
- Clavier : ordre de focus = lien d'évitement, logo, 5 liens de navigation, 5 liens d'ancre, résumé « Combien coûte le devis ? » ; focus visible sur toutes les étapes ; pas de focus bloqué ; lien d'évitement non premier (skipLinkFirst false).
- Éléments cachés : 0 (glHidden vide).

## Page questions (`/gabarits/entreprise-generale-d02-questions-franches/questions/`)

- Planche : `.shots-entreprise-generale-d02-questions-franches-jury1/gabarits-item/planche.png`
- Captures : `gabarits-item/report.json`, `gabarits-item/d-*.png`, `gabarits-item/m-*.png`, `gabarits-item/h-*`, `gabarits-item/k-*`
- Erreurs console : 0. Requêtes en échec : 0.
- Desktop : LCP 72 ms, CLS 0, débordement horizontal non.
- Mobile (ralenti) : LCP 1064 ms, CLS 0, débordement horizontal non.
- Axe : 0 violation, 0 sérieuse, 16 contrastes à vérifier manuellement.
- Clavier : pas de focus invisible, pas de focus bloqué.
- Survol : au moins une cible sans changement visuel au survol (détail dans `gabarits-item/report.json`, section hover). Curseur suiveur : oui.
- Éléments cachés : 0 (glHidden vide).

## Page 404 (dossier `404/`, titre « Page introuvable · KYW »)

- Planche : `.shots-entreprise-generale-d02-questions-franches-jury1/404/planche.png`
- Captures : `404/report.json`, `404/d-*.png`, `404/m-*.png`, `404/h-*`, `404/k-*`
- Erreurs console : 0. Requêtes en échec : 0.
- Desktop : LCP 52 ms, CLS 0, débordement horizontal non.
- Mobile (ralenti) : LCP 248 ms, CLS 0, débordement horizontal non.
- Cibles trop petites : « la page d'accueil » 128 x 20 px (desktop et mobile).
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span` en #6b787d sur #fbfaf8, 4,36:1 pour un minimum de 4,5:1.
- Clavier : 3 arrêts (« la page d'accueil », « Réalisé par », puis sortie du document) ; pas de focus invisible.
- Survol : aucun changement au survol sur h-01 et h-02 ; h-05 « Questions » sans changement.
- Éléments cachés : 0.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 8
  - Phrase répétée sur `/` : « Réponse d’exemple, à valider par l’entreprise » (3 fois).
  - Sur `/questions/` : « L’entreprise s’engage à la transparence, du devis à la fin du chantier » (2 fois) ; « Ce qui dépend de la visite » (7 fois) ; « Réponse d’exemple, à valider par l’entreprise » (3 fois) ; « Le patron est présent chaque jour sur le chantier. » (2 fois).
  - Sur `/realisations/` : « Un projet du même genre ? » (7 fois).
  - Site : pas de robots.txt ; pas de sitemap.
- Poids de la page la plus lourde : `/realisations/`, environ 2905 Ko (images 2771 Ko).

Aucune source modifiée.
