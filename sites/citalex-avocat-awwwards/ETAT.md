# ETAT, phase 2 (construction-2)

## Fait (phase 1)
- Concept « le fil de la Meuse », DESIGN.md, engine (verbatim engine.md et astro.md), tokens, polices.
- Contenu `src/data/site.ts` ; pages `/`, `/matieres/`, `/cabinet/`, `/rendez-vous/`, `/honoraires/`, `/mentions/`, 404 ; favicon, og.png.

## Fait (phase 2)
- Pilote `src/motion/fil.ts` : tracé du fil (intro si dans le premier écran, sinon scrub), point en tête, courant de repos (`startIdle`, ticker unique, pause hors écran, pointeur), dérive du « CITALEX » du pied.
- `src/motion/setup.ts` : transition « eau » de gauche à droite (0,7 / 0,8 s) ; pas de loader.
- `src/motion/menu.ts` + bouton « Menu » dans `Base.astro` : plein écran sous 60rem, focus piégé, Échap, retour du focus.
- Reveals : h1 `data-split data-intro`, h2 de section `data-split`, photos hors hero `data-reveal="clip"`.
- Hovers (3 traitements, `site.css` § Phase 2), `:focus-visible` et `:active`, lien du pied KYW souligné au survol.
- `Fil.astro` réécrit (div + svg + point) ; pied du site passé de `<footer>` à `<section aria-label>` (contentinfo unique) ; `favicon-32.png`, `apple-touch-icon.png`.
- Build passe (`scripts/q.sh citalex-aw2-build pnpm build:site sites/citalex-avocat-awwwards`).
- Vérification ciblée (script Playwright, scratchpad) : 0 erreur console ; fil d'accueil tracé à 2,6 s, courant qui avance ; fil du pied tracé ; survols effectifs ; menu à 390 conforme ; `scrollWidth` = fenêtre sur les 7 pages à 390 et à 1440 ; mouvement réduit : 0 élément caché, ni Lenis, fil plein.

## Reste (phase 3)
- Shoot complet (agent captures) puis lecture de `report.json` : `idleMotion` (le courant suffit-il au seuil 0,05 % à 1440×900 ? fil d'accueil à y = 558), `hover.noHoverChange`, contraste, cibles, LCP (le h1 est en `data-intro` : vérifier que la photo reste l'élément LCP), loaderMs nul.
- Contraste du grand « CITALEX » décoratif du pied (#35606A sur #1F4147, aria-hidden) ; og.png à regarder ; mesures hero 1440, 1280, 1024, 390 ; `pnpm index`.
- RAPPORT.md, auto-notation jury (self).

## Décisions et hypothèses
- Repos : la phase 1 avait décidé l'immobilité ; la phase 2 retient un courant lent et discret sur le fil (seul objet qui bouge), conforme au concept et au public sous stress.
- Fil d'ouverture : sur téléphone il est sous la flottaison, il se trace donc au défilement et pas dans l'intro.
- Pas de follower de curseur ni d'effet magnétique (sobriété du métier).
- Pourcentage « fonction du résultat » non repris (art. 446ter) ; aucun e-mail publié (lien vers le formulaire du site actuel, précédé de la mise en garde) ; « 25 ans d'expérience » et « près du Parlement wallon » écartés ; aide juridique non mentionnée (le cabinet n'en parle pas).
- Grep déontologie : « Garanties », « Expertise » (listes du cabinet) et « sans pouvoir garantir le résultat » restent volontairement.

## Pièges
- Le port 4417 était déjà servi par un autre agent (mon serveur est sorti en EADDRINUSE) ; il servait le même `dist/`, mesures valables.
- Un `p.hover()` juste après un défilement à la molette (Lenis encore en mouvement) laisse `:hover` à faux : survoler sur une page au repos.
