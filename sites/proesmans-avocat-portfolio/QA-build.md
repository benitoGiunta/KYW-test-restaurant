# QA build : proesmans-avocat / portfolio (version avocat-v2)

Build : `scripts/build-site.mjs sites/proesmans-avocat-portfolio` exit 0, 9 pages, sortie `dist/proesmans-avocat/portfolio/`.
Serveur de contrôle : `.claude/skills/awwwards/scripts/serve.mjs dist --port 5485`, arrêté après les captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/proesmans-avocat/portfolio/` | `.shots-proesmans-avocat-portfolio-build/home/` | `.shots-proesmans-avocat-portfolio-build/home/planche.png` |
| Particuliers `/particuliers/` | `.shots-proesmans-avocat-portfolio-build/proesmans-avocat-item/` | `.shots-proesmans-avocat-portfolio-build/proesmans-avocat-item/planche.png` |
| 404 du site `/404.html` | `.shots-proesmans-avocat-portfolio-build/404-site/` | `.shots-proesmans-avocat-portfolio-build/404-site/planche.png` |

La 404 racine (`.shots-proesmans-avocat-portfolio-build/404/`, page de `dist/` restaurants) n'est pas analysée, conformément à la consigne.

## Pages non capturées par le crawl

Le crawl n'a capturé que l'accueil et `particuliers`. Restent à capturer (l'agent suivant les capture) :
- `/proesmans-avocat/portfolio/entreprises/`
- `/proesmans-avocat/portfolio/avocats/`
- `/proesmans-avocat/portfolio/contact/`
- `/proesmans-avocat/portfolio/exposer-votre-situation/`
- `/proesmans-avocat/portfolio/honoraires/`
- `/proesmans-avocat/portfolio/mentions/`

## Chiffres (report.json)

Accueil (home) :
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious ; 6 contrastNeedsReview)
- CLS desktop 0 ; LCP desktop 116 ms (`h2.porte__titre`)
- CLS mobile 0 ; LCP mobile 1184 ms (`h2.porte__titre`)
- Débordement horizontal : non (desktop et mobile)
- Petites cibles : 0 (desktop et mobile)
- Éléments hors cadre (offenders) : 0 (desktop et mobile)
- FPS desktop 60 (pire trame 17 ms) ; FPS mobile 60 (pire trame 17 ms)
- Clavier : noVisibleFocus [] ; invisibleFocus [] ; stuck false ; skipLinkFirst false

Particuliers (proesmans-avocat-item) :
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious ; 0 contrastNeedsReview)
- CLS desktop 0 ; LCP desktop 64 ms (`h1.t-xl`)
- CLS mobile 0 ; LCP mobile 948 ms (`h1.t-xl`)
- Débordement horizontal : non (desktop et mobile)
- Petites cibles : 0 (desktop et mobile)
- Éléments hors cadre (offenders) : 0 (desktop et mobile)
- FPS desktop 60 (pire trame 17 ms) ; FPS mobile 60 (pire trame 17 ms)
- Clavier : noVisibleFocus [] ; invisibleFocus [] ; stuck false ; skipLinkFirst false

404 du site (404-site) :
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious ; 0 contrastNeedsReview)
- CLS desktop 0 ; LCP desktop 112 ms (`h1.t-l`)
- CLS mobile 0 ; LCP mobile 920 ms (`address`)
- Débordement horizontal desktop : non
- Petites cibles desktop : 0
- Clavier : noVisibleFocus [] ; invisibleFocus [] ; stuck false ; skipLinkFirst false

Notes du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; le mobile est mesuré avec ralentissement CPU x4 et 4G lente.

## Audit (`agents/` audit.mjs)

0 FAIL, 3 WARN :
- `/proesmans-avocat/portfolio/avocats/` : heading level skips h1 -> h3
- site : no robots.txt
- site : no sitemap

## Contrôle métier (`agents/avocat/v2/controle-metier.sh proesmans-avocat portfolio`)

Aucune ligne ALERTE, « à juger » ou « montant sur ».
Sortie complète du contrôle :
- 8 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/proesmans-avocat/portfolio/404.html

## Incident de séquence

La capture de la 404 du site a échoué une première fois (`ERR_CONNECTION_REFUSED`) : le serveur avait été arrêté avant la fin de la chaîne de captures. Elle a été refaite après redémarrage du serveur sur le port 5485 ; le résultat ci-dessus provient de cette seconde capture.
