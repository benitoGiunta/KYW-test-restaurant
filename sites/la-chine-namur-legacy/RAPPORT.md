# La Chine (Namur) · variante legacy · 2026-12-01 (QA, phase 3)

## QA
- Source : QA-build.md (captures de l'agent captures, planches accueil et 404 lues ; accueil 0 erreur console, 0 requête en échec, 0 axe, pas de débordement).
- Corrigé : (1) cibles de survol de 20 à 22 px (liens `.link` et pied de page) portées à 24 px minimum au pointeur fin ; (2) police Noto Serif SC (14 Mo de TTF, utilisée seulement pour « 中國飯店 ») limitée à ces 4 caractères par `&text=`.
- Faux positifs non corrigés : la « 404 » capturée est la réponse brute de serve.mjs ; la vraie `404.html` est à 0 violation axe (recapturée). WARN robots/sitemap sous `base`. 7 contrastes « à vérifier » axe sur l'accueil : liens en accent sur fond sombre, 0 violation.
- Non refait (budget et mode test) : sloplint, finish review, jury ; la phase 2 avait 0 FAIL en `--stage hero`.
- Contrôles : `noindex` et `kyw-footer` présents sur 404, accueil, carte ; build passe, `pnpm index` fait.

## Placeholders et faits manquants
Aucun nouveau placeholder en phase 3. Les placeholders et slots `.fill` éventuels restent ceux de DESIGN.md et de la phase 1.

## Reste
Taille de page : Google Fonts (Bodoni Moda, Outfit) servies à distance, non mesurées en WOFF2 local ; envisager l'auto-hébergement.
