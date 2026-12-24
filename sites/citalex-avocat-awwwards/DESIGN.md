# CITALEX, variante awwwards : le fil de la Meuse

## Brief
- Sujet : CITALEX SRL, Maîtres Véronique Dancot et Géraldine Ledoux, avocates à Namur, deux collaboratrices administratives.
- Publics : particuliers (famille, bail, construction, pénal, dettes), indépendants et sociétés, personne pressée par une audience, confrère ou notaire qui oriente.
- Métier du site : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site actuel (superlatifs écartés), annuaire AVOCATS.BE, BCE, photos du cabinet (la Meuse vue d'en haut derrière presque chaque portrait).
- Contraintes : statique, `base`, déontologie avocat v1 (rien d'illustratif, aucun e-mail publié donc aucun formulaire maison).

## Trois concepts
Notes : originalité / adéquation / faisabilité / portabilité (bas = mieux).

| Concept | Territoire | Règle, verbe, typo, palette, signature, frame | Ancre | Notes |
|---|---|---|---|---|
| A. Le fil de la Meuse | lieu | une seule ligne d'eau sépare la vue du texte ; suivre ; grotesque à contraste optique et police de lisibilité ; eau, ardoise, brique ; tracé du fil au défilement (`motion.md`, dessin SVG) ; le duo au-dessus du fleuve | les portraits du cabinet pris au-dessus de la Meuse | 4/5/5/2 |
| B. La farde | métier | chaque matière est un intercalaire ; feuilleter ; kraft ; onglets qui se soulèvent ; la pile | les piles de fardes visibles sur les deux bureaux | 3/4/4/5 |
| C. Le décompte | système formel | tout tient en lignes de compte ; détailler ; tabulaire ; papier et encre ; total qui ne s'additionne jamais | le tarif publié jusqu'à la page de copie | 4/2/4/3 (risque de prix d'appel) |

Choix : A, seule ancre visuelle propre au cabinet et compatible avec la sobriété du métier. Test de l'échange : avec un autre cabinet, les photos au-dessus de la Meuse disparaissent et le fil n'a plus d'origine. Portabilité : un cabinet d'une autre ville fluviale pourrait le reprendre, ce qui justifie la note 2.

## Concept Card
- Idée : le cabinet se lit au fil de l'eau qu'on voit derrière ses avocates.
- Métaphore : le cours de la Meuse.
- Signature (et recette) : un fil unique, tracé entre les chapitres et jusqu'au pied (`motion.md`, dessin de tracé SVG lié au défilement, phase 2).
- Émotion (3 premières secondes) : de l'air, une vue, deux visages, un numéro.
- Verbe : suivre.
- Capture : les deux avocates sur le muret, le fil sous elles.
- Ancre : photos `11-avocates-muret`, `02`, `03`, `08`.
- Théâtre : loader non (personne pressée, texte en LCP) ; GL non (le fil est un trait SVG, les visages ne se déforment pas).

## Système
- Palette : `ground` #E9EEEC (brume sur la vallée), `ink` #14262A (ardoise mouillée), `muted` #47595C, `line` #BCCAC7 (pierre bleue claire), `accent` #8E3720 (toits de brique de Namur), `curtain` #1F4147 (eau profonde). Références : ciel couvert, fleuve et toitures des photos du cabinet.
- Typo : Bricolage Grotesque (display, 600 à 800) et Atkinson Hyperlegible Next (corps ; conçue pour la lisibilité, public âgé ou stressé). 2 fichiers, 2 préchargés.
- Grille : 4 colonnes au téléphone, 12 au-delà ; lignes fortes aux colonnes 1, 5 et 7. Rayon 2 px partout.
- Mouvement prévu (phase 2) : `ease.inOut` pour le fil, `ease.out` pour les entrées ; hover : boutons virent à la brique, nav et matières se soulignent d'un trait (le fil), liens texte épaississent. Repos (révisé en phase 2) : un courant lent (~17 px/s, tirets clairs) parcourt chaque fil une fois tracé ; rien d'autre ne bouge, aucun objet flottant (public sous stress).

## Plan de composition
```
Accueil    [h1 + matières + 2 CTA + adresse | photo muret]   hero asymétrique
           ~~~~~~~~~~~~~~~~~ fil ~~~~~~~~~~~~~~~~~
           index des matières (rangs en quinconce)            index
           [titre | Dancot | Ledoux décalée]                  paire décalée
           première consultation en grand                     statement
           ~~~ fil ~~~ eau : numéro, adresse, horaires, CITALEX   pied final
Matières   sommaire collant | registre par matière
Cabinet    h1 | toge ; fil ; bureaux alternés ; équipe
Rendez-vous numéro géant ; fil ; 4 blocs
404        "Cette page a dérivé." + fil
```
Mobile 390 : une colonne, h1 puis CTA puis photo, nav sur une seconde ligne, fil conservé.

Test de généricité : un hero centré avec grille de cartes à icônes serait le réflexe ; remplacé par le hero asymétrique et l'index en rangs.

## Sur-utilisation de la skill (phase 1)
- [x] 1. Trois concepts, trois territoires, notés, ancre, échange : § Trois concepts.
- [x] 2. Aucun exemple travaillé de concepts.md : § Trois concepts.
- [x] 3. Concept Card au format, verbe compris : § Concept Card.
- [x] 4. Concept au pied (`Base.astro`, `<Fil />` dans `.pied`), matières (liens du cours), rendez-vous (`rendez-vous.astro`, `<Fil />`), 404 (`404.astro`, titre et fil).
- [ ] 5. Signature animée : phase 2 (tracé statique dans `Fil.astro`, `data-fil`).
- [x] 6. Palette 6 rôles : `tokens.css`, § Système.
- [x] 7. Aucun défaut à éviter : ni crème et terracotta (fond gris d'eau, pas de serif), ni marine et or, pas d'eyebrow ni de 01/02/03, pas d'Inter.
- [x] 8. Test de généricité : ci-dessus.
- [ ] 9. Sélection, focus, favicon, og, pied, 404 en place (`site.css`, `public/`) ; à vérifier en capture.
- [x] 10. Polices : `public/fonts/`, `tokens.css`.
- [x] 11. Échelle fluide : `tokens.css` `--t-mega` à `--t-xs`.
- [x] 12. Display réglé : `site.css` `.display`, `.titre`.
- [x] 13. Corps 17 px minimum : `--t-body`.
- [x] 14. Typographie française : insécables et apostrophes dans `data/site.ts`.
- [ ] 15 à 18. Grille, familles, hero en 3 s, mobile 390 : écrits dans `site.css`, à prouver en capture (phase 3).

## Mouvement (phase 2)
- Pilote `src/motion/fil.ts` : une variable `p` par fil (0 à 1) pilote tracé (`stroke-dashoffset`, `pathLength="1"`, `1 1.1` / 1,05), point brique en tête du tracé, courant (seulement une fois tracé), dérive du grand « CITALEX » du pied (`xPercent` -5 à 3). Fil d'ouverture tracé avec l'intro (1,3 s, `ease.inOut`) s'il est dans le premier écran, sinon au défilement (scrub 0,6, `top 92%` à `bottom 62%`).
- Repos : `startIdle()` ajoute un seul `gsap.ticker` ; courant en pause hors écran (`IntersectionObserver`), accéléré par la vitesse horizontale du pointeur (lissée, plafond x4).
- Transition : le panneau « eau profonde » traverse l'écran de gauche à droite (sens du courant), 0,7 s puis 0,8 s, `ease.inOut` (`setup.ts`). Pas de loader.
- Entrées : h1 `data-split="lines" data-intro`, h2 de section `data-split="lines"`, portraits et photos de bureau `data-reveal="clip"` ; photos de hero, chapô, CTA et adresse peints au premier rendu (LCP).
- Hovers : 3 traitements (bouton : brique qui coule de gauche à droite ; nav, index, sommaire, pied, téléphone : trait tiré de gauche à droite, l'index glisse de 8 px ; liens texte : soulignés au repos, trait épaissi et brique).
- Menu mobile `src/motion/menu.ts` (sous 60rem) ; sans JS la nav reste en seconde ligne.

## Sur-utilisation de la skill (phase 2)
- [x] 5. Signature animée : `src/motion/fil.ts` (tracé, point, courant) ; vérifié : fil d'accueil `is-trace`, offset 0 à 2,6 s ; fil du pied tracé en bas de page.
- [x] 19. Menu mobile : `Base.astro` `.menu-bouton` `aria-expanded`, `menu.ts` ; vérifié à 390 : `aria-expanded=true`, nav `fixed`, focus sur « Matières », 5 Tab restent dans `.tete`, Échap ferme et rend le focus au bouton.
- [x] 20. Engine verbatim, `astro.ts`, `transition:persist="curtain"` sur `#curtain` (pas de `#gl` ni `#cursor` : sans GL ni follower), `transition:animate="none"` sur `<html>` (`Base.astro`).
- [x] 21. Une horloge : grep `addEventListener('scroll'` et `requestAnimationFrame` dans `src/motion`, `src/pages` : aucun.
- [x] 22. Code de page dans `onPage()` avec nettoyage (`fil.ts`, `menu.ts`).
- [x] 23. Aucune CSS `transform` dans `site.css` (grep vide) ; `.pied__nom`, `.curtain__panel` animés par GSAP seulement.
- [x] 24. Pilote avec `startIdle` et pointeur (`fil.ts`).
- [x] 25. Loader : non (Concept Card, personne pressée) ; aucun `#loader` dans le HTML.
- [x] 26. Transition du concept ≤ 1 s par sens (0,7 / 0,8 s, `setup.ts`).
- [x] 27. Intro `data-intro` sur chaque h1 et fil d'ouverture ; photo du hero peinte.
- [x] 28. Aucun épinglage (sommaire des matières en `sticky` CSS).
- [x] 29. Repli statique dessiné : `html:not(.motion)` fil entier, sans courant ni point ; vérifié en réduit : 0 élément caché.
- [x] 30. Copies décoratives : seul `.pied__nom` (`aria-hidden`, hors titre).
- [x] 31. Une famille d'easing (`ease.inOut`, `expo.out` équivalent en CSS `cubic-bezier(.16, 1, .3, 1)`), staggers de l'engine (80 ms lignes).
- [x] 32. Un traitement par rôle, 3 au total (`site.css` § Phase 2).
- [x] 33. Hover sous `(hover: hover)`, mêmes états sur `:focus-visible`, `:active` présent ; vérifié : bouton `background-size` 100 %, nav et téléphone trait 100 %, index `translate` 8 px.
- [x] 34. Liens texte soulignés au repos (`main p a`, `li a`, `h3 a`, adresse et téléphone du pied).
- [ ] 35, 36, 39, 44, 45, 47 : à prouver par `report.json` (phase 3). Courant mesuré : offset -0,0218 à -0,0400 en 1,5 s (~26 px par tiret à 1440).
- [x] 37. Curseur natif, aucun follower ; rien ne dépend du survol (menu au clic).
- [x] 38. Ni blur, ni `box-shadow` au scroll, ni `will-change`.
- [x] 39 (code). Réduit : `motion` absent, `lenis` absent, `[data-split]` visibles, `stroke-dasharray: none`, courant `display: none`.
- [x] 40. GL sans objet, décision écrite (Concept Card).
- [ ] 41. Sans objet (pas de GL).
- [x] 46. Texte réel, aucun canvas.
- [x] Débordement : `scrollWidth` 390 sur les 7 pages à 390 px, 1440 à 1440 (le point du fil dépassait de 6 px : `.fil { overflow-x: clip }`).
- [x] Pied du site en `<section aria-label="Coordonnées du cabinet">` (un seul contentinfo, celui de KywFooter) ; favicon PNG 32 px et `apple-touch-icon` 180 px tirés de `favicon.svg`.

## QA (phase 3)
- [x] 35, 36, 39, 44, 45, 47, 49 à 52 : `.shots/home/report.json` (LCP 1324 ms, CLS 0, 60 FPS, idleMotion vrai, réduit sans texte caché).
- [x] 53 à 60 : `.shots/audit.txt` 0 FAIL ; grep déontologie et robots relus (RAPPORT.md).
- [ ] 61, 62 : pas de critique neuf (auto-notation, non indépendante).
- [x] 63 : écarts justifiés et accessoire retiré (fil de la 404).

## Révision 1
- Signature : en plus des fils horizontaux (désormais aussi de part et d'autre de la section des avocates), un fil vertical descend le long de la liste des matières, avec un repère par matière. Raison : la signature était imperceptible sur l'accueil.
- Liste des matières alignée sur toute la largeur (retrait alterné retiré).
- Aucun formulaire ni renvoi vers l'ancien site : contact par téléphone.
