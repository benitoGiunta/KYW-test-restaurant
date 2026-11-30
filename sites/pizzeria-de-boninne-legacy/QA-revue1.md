# QA revue 1 — pizzeria-de-boninne (variante legacy)

Build : `pnpm build:site sites/pizzeria-de-boninne-legacy` via `scripts/build-site.mjs`, exit 0, sortie `dist/pizzeria-de-boninne/legacy/`.
Serveur local : `dist` sur 127.0.0.1:4503, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` ; 2 pages visitées (accueil et page 404). Navigation : « --nav: no link to another page could be clicked (tried none found) ».

## Pages

### Accueil — `/pizzeria-de-boninne/legacy/`
- Dossier de captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue1/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue1/home/planche.png` (14 images)
- Rapport : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue1/home/report.json`
- Titre : « La Dolce Vita, pizzeria au feu de bois à Boninne » ; H1 : « DES PIZZAS CUITES AU FEU DE BOIS »
- Erreurs console : 3 (toutes des 404 de ressources, voir ci-dessous)
- Requêtes en échec : 3
  - `[mobile] 404 …/legacy/photos/histoire.webp`
  - `[mobile] 404 …/legacy/kyw/kyw-signature-720.webp`
  - `[reduced] 404 …/legacy/` (la page elle-même, sous le profil mouvement réduit)
- Axe : 1 violation, `color-contrast` (serious), 2 nœuds ; 0 à vérifier manuellement (contrastNeedsReview = 0)
- CLS : desktop 0, mobile 0
- LCP : desktop 512 ms (h1#titre), mobile 788 ms (h1#titre)
- Chargement (load) : desktop 985 ms, mobile 2486 ms
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés (offenders) : 0 desktop, 0 mobile
- Cibles tactiles trop petites : aucune en desktop et mobile
- FPS défilement desktop : 60 (pire trame 17 ms) ; WebGL : inactif
- Clavier : 12 arrêts de focus, 0 focus invisible, 0 focus absent, lien d'évitement pas en premier (`skipLinkFirst` = false), pas de blocage (`stuck` = false)

### Page 404 — `/__shoot-missing-page-…` (page « Page introuvable »)
- Dossier de captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue1/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue1/404/planche.png` (19 images)
- Rapport : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-revue1/404/report.json`
- Titre : « Page introuvable · KYW » ; H1 : « Page introuvable »
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation, `color-contrast` (serious), 2 nœuds
- CLS : desktop 0, mobile 0
- LCP : desktop 40 ms (p), mobile 212 ms (p)
- Chargement : desktop 24 ms, mobile 396 ms
- Débordement horizontal : non
- Éléments cachés : 0 / 0
- Cibles tactiles trop petites : « la page d'accueil 128x20 » en desktop et en mobile
- FPS défilement desktop : 60 (pire trame 17 ms) ; WebGL : inactif
- Clavier : 3 arrêts de focus, 0 focus invisible, 0 focus absent, `skipLinkFirst` = false, pas de blocage

## Audit (`audit.mjs`)
- Résultat : **0 FAIL, 11 WARN**
- WARN :
  1. accueil : pas de lien canonique
  2. accueil : pas d'og:image
  3. accueil : phrase répétée 5 fois : « 12 h 00 à 14 h 00 18 h 00 à 22 h 00 »
  4. site : pas de robots.txt
  5. site : pas de sitemap (le sitemap-index.xml est pourtant créé par le build dans `dist/`, voir journal)
  6-10. accueil : 5 polices TTF/OTF livrées (7cHqv4kjgoGqM7E3p-kc4A.ttf, 7cHpv4kjgoGqM7EPCw.ttf, 7cHqv4kjgoGqM7E30-8c4A.ttf, raxdHjafvdAIOju4GcIfJH0i7zi50X3zRtuLNiMS0d6iDr-MD5Si9NGLGmiEfw.ttf, raxdHjafvdAIOju4GcIfJH0i7zi50X3zRtuLNiMS0d6iDr-MD5Si9NGLmmiEfw.ttf) : utiliser woff2
  11. accueil : polices 459 KB (moins de graisses, police variable, sous-ensemble à vérifier)
- Page la plus lourde : accueil, ~832 KB (html 7, JS 1 gz, CSS 5 gz, polices 459 KB, images 361 KB)

## Notes
- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (avertissements « ignoré ») : les planches ont été produites avec la mise en page par défaut (1920 px de large, 4224 px et 5280 px de haut).
- L'audit a tourné sur l'accueil seulement (1 page crawlée) ; la 404 n'est pas auditée par `audit.mjs`.
- Le mobile tourne à 4x de ralentissement CPU, 4G lente : les chiffres mobile sont ceux qui comptent (selon les notes du rapport).
