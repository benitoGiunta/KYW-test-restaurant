# QA revue 1 — la-toque-noire / raw-skills (captures)

Build : dist/la-toque-noire/raw-skills/ (scripts/build-site.mjs, exit 0). Serveur local : port 4504. Captures : .shots-la-toque-noire-raw-skills-revue1/<page>/ (report.json, d-*, m-*, h-*, k-*, r-*). Planches : .shots-la-toque-noire-raw-skills-revue1/<page>/planche.png.

Audit (audit.mjs) : 4 pages explorées ; 0 FAIL, 2 WARN (site : no robots.txt, no sitemap).

## Page : home

- URL : http://127.0.0.1:4504/la-toque-noire/raw-skills/
- Captures : .shots-la-toque-noire-raw-skills-revue1/home/ ; planche : .shots-la-toque-noire-raw-skills-revue1/home/planche.png
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : serious=0, violations=[], contrastNeedsReview=15
- CLS desktop 0 · LCP desktop 56 ms (span.lisere__mot) · CLS mobile 0 · LCP mobile 896 ms (span.lisere__mot) (mobile throttled : true)
- Débordement horizontal : desktop false, mobile false ; éléments débordants : desktop 0, mobile 0
- Cibles tactiles trop petites : desktop 0, mobile 0
- FPS défilement : desktop 60, mobile 60 ; WebGL : desktop on=false, mobile on=false
- Clavier : stops=[
  "a \"Aller au contenu\"",
  "a \"La Toque Noire Ristorante, accueil\"",
  "a \"La carte\"",
  "a \"La maison\"",
  "a \"Venir\"",
  "a \"Réserver par téléphone\"",
  "a \"Réserver par téléphone\"",
  "a \"Voir la carte\"",
  "a \"Les 66 lignes de la carte\"",
  "a \"Réserver une table\"",
  "a \"Commander à emporter ou en livraison (no\"",
  "a \"Horaires et accès\""
], skipLinkFirst=false, noVisibleFocus=[], invisibleFocus=[], stuck=false
- Survol : noHoverChange=[
  "h-01 a \"Réserver par téléphone\""
], colorOnly=[]
- Mouvement réduit : moving=false, hiddenText=0
- Mouvement au repos : idleMotion=false
- Notes du rapport : ["desktop FPS runs headless on a software GPU: treat it as a floor, not a measurement of real hardware","mobile runs at 4x CPU slowdown on slow 4G: mobile.vitals and mobile.scrollFps are the numbers that count","loadMs: ms from navigation to the load event, null if it had not fired after 30 s (desktop) or 60 s (phone); a heavy page takes long, while visitors see content at vitals.lcpMs. loaderMs: 

## Page : la-toque-noire-item

- URL : http://127.0.0.1:4504/la-toque-noire/raw-skills/carte/
- Captures : .shots-la-toque-noire-raw-skills-revue1/la-toque-noire-item/ ; planche : .shots-la-toque-noire-raw-skills-revue1/la-toque-noire-item/planche.png
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : serious=0, violations=[], contrastNeedsReview=16
- CLS desktop 0 · LCP desktop 60 ms (h1.h1-int) · CLS mobile 0 · LCP mobile 884 ms (h2#titre-vedette.vedette__nom) (mobile throttled : true)
- Débordement horizontal : desktop false, mobile false ; éléments débordants : desktop 0, mobile 0
- Cibles tactiles trop petites : desktop 0, mobile 0
- FPS défilement : desktop 61, mobile 60 ; WebGL : desktop on=false, mobile on=false
- Clavier : stops=[
  "a \"Aller au contenu\"",
  "a \"La Toque Noire Ristorante, accueil\"",
  "a \"La carte\"",
  "a \"La maison\"",
  "a \"Venir\"",
  "a \"Réserver par téléphone\"",
  "a \"Entrées 11\"",
  "a \"Pâtes 11\"",
  "a \"Viandes 5\"",
  "a \"Côté mer 3\"",
  "a \"Vins blancs italiens 2\"",
  "a \"Vins rouges italiens 7\""
], skipLinkFirst=false, noVisibleFocus=[], invisibleFocus=[], stuck=false
- Survol : noHoverChange=[
  "h-01 a \"Entrées 11\""
], colorOnly=[
  "h-05 a \"Réserver par téléphone\""
]
- Mouvement réduit : moving=false, hiddenText=0
- Mouvement au repos : idleMotion=false
- Notes du rapport : ["desktop FPS runs headless on a software GPU: treat it as a floor, not a measurement of real hardware","mobile runs at 4x CPU slowdown on slow 4G: mobile.vitals and mobile.scrollFps are the numbers that count","loadMs: ms from navigation to the load event, null if it had not fired after 30 s (desktop) or 60 s (phone); a heavy page takes long, while visitors see content at vitals.lcpMs. loaderMs: 

## Page : 404

- URL : http://127.0.0.1:4504/__shoot-missing-page-1798809573771
- Captures : .shots-la-toque-noire-raw-skills-revue1/404/ ; planche : .shots-la-toque-noire-raw-skills-revue1/404/planche.png
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : serious=1, violations=[{"id":"color-contrast","impact":"serious","help":"Elements must meet minimum color contrast ratio thresholds","count":2,"nodes":[".kyw-footer__note (#6b787d on #fbfaf8, 4.36:1, needs 4.5:1)","span (#6b787d on #fbfaf8, 4.36:1, needs 4.5:1)"]}], contrastNeedsReview=0
- CLS desktop 0 · LCP desktop 32 ms (p) · CLS mobile 0 · LCP mobile 252 ms (p) (mobile throttled : true)
- Débordement horizontal : desktop false, mobile false ; éléments débordants : desktop 0, mobile 0
- Cibles tactiles trop petites : desktop 1, mobile 1
- FPS défilement : desktop 61, mobile 60 ; WebGL : desktop on=false, mobile on=false
- Clavier : stops=[
  "a \"la page d'accueil\"",
  "a \"Réalisé par\"",
  "(body: focus left the page)"
], skipLinkFirst=false, noVisibleFocus=[], invisibleFocus=[], stuck=false
- Survol : noHoverChange=[
  "h-01 a \"la page d'accueil\"",
  "h-02 a \"Réalisé par\""
], colorOnly=[]
- Mouvement réduit : moving=false, hiddenText=0
- Mouvement au repos : idleMotion=false
- Notes du rapport : ["desktop FPS runs headless on a software GPU: treat it as a floor, not a measurement of real hardware","mobile runs at 4x CPU slowdown on slow 4G: mobile.vitals and mobile.scrollFps are the numbers that count","loadMs: ms from navigation to the load event, null if it had not fired after 30 s (desktop) or 60 s (phone); a heavy page takes long, while visitors see content at vitals.lcpMs. loaderMs: 

