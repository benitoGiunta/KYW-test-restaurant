# DESIGN : Laurent Strepenne, variante awwwards

## Brief
- Sujet : Me Laurent Strepenne, avocat fiscaliste (LAURENT STREPENNE SRL), Rue Léanne 96, Namur ; Barreau de Bruxelles (Francophone).
- Publics : indépendants, dirigeants, associations et acteurs publics (secteurs publiés), particuliers ; confrère, comptable ou notaire qui oriente.
- Métier du site : appeler ou écrire, prendre rendez-vous, trouver la matière, venir au cabinet.
- Ressources réelles : un slogan, une présentation, 4 secteurs (site) ; 5 matières préférentielles, langue, barreau (annuaire) ; le logo LS. Ni portrait ni photo de lieu : composition typographique.
- Contraintes : statique, base /strepenne-avocat/awwwards/, déontologie v3. Pas de page Honoraires (rien de publié), pas d'aide juridique (non mentionnée).

## Trois concepts
Notes sur 5 : originalité / adéquation / faisabilité / portabilité (bas = mieux).

| Concept | Territoire | Phrase, mise en page, verbe | Ancre | Notes | Échange |
|---|---|---|---|---|---|
| A. À l'équerre | système formel tiré de la marque | Chaque chose est posée d'aplomb contre une équerre ; filets gauche et bas ; se mettre d'aplomb | le L orange du monogramme est un angle droit ; « sereinement » | 4 / 5 / 5 / 2 | lié au monogramme LS : retenu |
| B. Direct, indirect | matière du métier | Deux trajets, l'un droit, l'autre par un détour ; page en deux voies ; acheminer | impôts directs et indirects à l'annuaire | 4 / 4 / 4 / 4 | tient pour tout fiscaliste : écarté (fournit la paire de l'accueil) |
| C. La Meuse étale | lieu | Une ligne d'eau qui s'apaise ; bandes horizontales ; décanter | adresse à Namur | 2 / 3 / 4 / 5 | tient pour tout cabinet namurois : écarté |

Recettes de A : typo grotesque élargie (écho du nom dans le logo), palette du logo, signature en CSS et GSAP (filets qui se tracent puis se redressent), sans GL.

## Concept Card
```
Idée :      Une fiscalité posée d'aplomb : tout tient à l'équerre.
Métaphore : l'équerre, lue dans le L du monogramme LS.
Signature : la grande équerre orange porte le slogan ; en phase 2 elle se trace (scaleY puis scaleX) et le texte,
            incliné de 2 degrés, se redresse (motion.md, timeline d'entrée).
Émotion :   calme, net, quelqu'un tient le cadre.
Verbe :     se mettre d'aplomb.
Capture :   « Vivre votre fiscalité sereinement ! » dans l'angle orange.
Ancre :     le L orange du logo du cabinet et son slogan.
Théâtre :   loader non (quatre pages légères, l'appel prime) ; GL non (deux filets suffisent).
```
Tenue du concept : hero (grande équerre), impôts et secteurs (petites équerres), matières (titre posé sur son angle), rendez-vous (les trois contacts), pied (angle opposé, haut droit, qui referme le cadre), 404 (page hors d'équerre, inclinée).

## Système
- Palette (logo du cabinet) : ground #ededea (cartouche gris), panel #ffffff, ink #232325 (gris du nom), muted #4f4f53, line encre à 22 %, accent texte #a8330c (rouge orangé du S assombri), orange #f7901e (L, aplats et filets seulement), curtain #232325.
- Typo : Archivo variable (Google, 1 fichier, 90 Ko, préchargé). Display wdth 118, graisse 700, interligne 0,98 ; titres wdth 110 ; corps wdth 100, 17 à 19 px. Échelle --t-mega à --t-xs, rien sous 17 px.
- Grille : 12 colonnes, lignes fortes = le trait gauche des équerres et la colonne 9 du hero. Rayon 0. Espacements : hero, section, bande matière, pied.
- Mouvement (phase 2) : ease.out et ease.inOut de l'engine ; entrée 0,9 s (équerre), 0,6 s (texte). Survols : boutons (ombre en angle, l'équerre en réduction), index et nav (filet orange), liens texte (soulignement). Repos : immobile, décidé (ce qui est d'aplomb ne bouge plus).
- En-tête non fixe : aucun focus masqué, pas de scroll-padding nécessaire.

## Plan de composition
```
Accueil                         Intérieures
[marque    nav     tél+adresse] [marque    nav     tél+adresse]
|slogan  (8 col)  |fiche (4)|   |Titre en équerre   |
|______________            |    | sommaire
[ Impôts directs ] [indirects   |matière | repère   (registre)
 titre | index de 3 matières    contacts x3 / adresse / honoraires / formulaire
 4 secteurs en équerres
 présentation (statement)
[pied sombre, angle haut droit]
```
390 px : une colonne, contact sous la marque, slogan puis fiche, paire et secteurs empilés.

Test de généricité : un générateur mettrait bleu marine, serif et grille d'icônes ; ici gris et orange du logo, une seule grotesque, l'angle comme seule structure.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés : § Trois concepts.
2. [x] Aucun exemple travaillé de concepts.md : § Trois concepts.
3. [x] Concept Card avec verbe : § Concept Card.
4. [x] Concept au pied, matières, rendez-vous, 404 : src/styles/site.css (.talon__titre, .matiere h2, .contact, .perdu__equerre).
5. [x] Signature et recette : chaque équerre se trace depuis son coin (filet vertical, puis horizontal) et le texte incliné de 2 degrés se met d'aplomb (src/motion/aplomb.ts, tracer() ; site.css, bloc « Signature »). Recette motion.md « timeline d'entrée », portée par variables CSS.
6. [x] Palette par rôles, référence réelle (logo) : src/styles/tokens.css.
7. [x] Aucun des défauts à éviter : pas de crème, serif, marine, or, eyebrow répété ni numérotation.
8. [x] Test de généricité : ci-dessus.
9. [x] Détails : sélection, focus, favicon, OG (public/og.jpg vue à l’œil, accents corrects), pied, 404 (planche 404-site).
10. [x] Police : public/fonts/archivo-100_900-normal.woff2.
11. [x] Échelle fluide unique : tokens.css --t-*.
12. [x] Display réglé : site.css .display.
13. [x] Corps et UI ≥ 17 px : tokens.css, surcharge du pied KYW dans site.css.
14. [x] Typographie française : insécables et apostrophes dans src/data/site.ts.
15. [x] Grille et lignes fortes : site.css .hero__grille ; cadre fermé par l'équerre et l'angle du pied.
16. [x] Familles de section différentes dans la page : pages/index.astro.
17. [ ] Hero en 3 s : à mesurer en phase 2.
18. [ ] Mobile 390 recomposé : règles écrites (fin de site.css), à vérifier en navigateur.

## Phase 2 : mouvement et interactions

- Module pilote `src/motion/aplomb.ts` : une variable, l'aplomb (`--aplomb` 1 vers 0), plus `--v`/`--h` (tracé des filets) et `--penche` (pointeur) ; appelé une fois par `setup.ts` (`initAplomb`). Équerre du premier écran (hero, tête de page, 404) jouée avec l'intro ; les autres à l'entrée dans l'écran (`top 88%`, une fois, 60 ms entre frères), posées d'emblée au `focusin`.
- Pointeur fin : le texte de la première équerre penche au plus de 0,6 degré selon la position horizontale, puis revient d'aplomb 0,9 s après le dernier mouvement (retour 0,8 s). `startIdle()` ramène à l'aplomb. Repos : immobile, décidé (ce qui est d'aplomb ne bouge plus ; rien ne tourne en boucle, WCAG 2.2.2 sans objet). Mesuré : 0,42 degré pendant le mouvement, 0 après 3,5 s.
- Transition « à l'équerre » : le rideau entre par la gauche (bras horizontal, 0,5 s) puis se lève (bras vertical, 0,55 s) ; son coin bas gauche porte les filets orange (`.curtain__panel`, ombre intérieure statique). Navigation mesurée : 1,08 s de clic à rideau caché.
- Pas de loader (Théâtre : non) ; pas de GL.
- Révélations : `data-split="lines"` sur les titres de section et le titre du pied (scroll) ; `data-reveal="fade"` sur les repères des matières et le chapô de l'accueil (aucun lien dedans) ; h1 jamais masqués (LCP), seulement redressés.
- Survols : trois traitements (boutons : ombre en angle orange et `:active` resserré ; nav, index, contacts : le filet orange pousse ; liens de texte soulignés au repos, trait épaissi). Tous sous `@media (hover: hover)`, mêmes états en `:focus-visible`. Sur le pied sombre, survol en orange (contraste).
- Finitions : `::selection` orange sur encre ; focus `#a8330c` (orange sur le pied) ; lien du pied KYW souligné au survol et au focus. Mentions : paragraphe « Ordre de rattachement » corrompu en phase 1, réécrit.

Sur-utilisation, points de la phase 2 (preuves : code, et scripts `strepenne-avocat-awwwards-mesure.mjs` / `-inter.mjs`, journaux `.logs/strepenne-avocat-awwwards-{mesure,inter,reduit}.log`) :
19. [x] Menu mobile accessible : src/motion/menu.ts ; mesuré à 390 (aria-expanded true, plein écran, 6 Tab et 2 Maj+Tab restent dans le panneau, Échap ferme et rend le focus au bouton).
20. [x] Engine copié, `src/engine/astro.ts` ; `transition:persist` sur `#curtain` (pas de `#gl` ni de `#cursor` : sans objet) ; `transition:animate="none"` sur `<html>` (Base.astro).
21. [x] Une horloge : aucun `requestAnimationFrame` ni listener scroll maison dans src/motion ; Lenis sur `gsap.ticker` (le listener `scroll` natif de scroll.ts ne sert qu'en mouvement réduit, sans Lenis).
22. [x] Code de page dans `onPage()` avec nettoyage : aplomb.ts, menu.ts, rendez-vous.astro.
23. [x] Aucune CSS `transform` sur élément GSAP : GSAP ne tweene que des variables (`--v`, `--h`, `--aplomb`, `--penche`) lues par `scale`/`rotate` ; rideau sans transform CSS.
24. [x] Module pilote avec `startIdle` et pointeur : aplomb.ts.
25. [x] Loader décidé : aucun (Concept Card, Théâtre).
26. [x] Transition du concept ≤ 1 s par sens : setup.ts (0,5 s et 0,55 s).
27. [x] Intro : l'équerre du premier écran se trace et le slogan se redresse ; premier frame = slogan peint, déjà lisible.
28. [x] Épinglages : aucun (sans objet).
29. [x] Repli statique dessiné : `html:not(.motion)` garde les bordures CSS de l'équerre et `rotate: none` ; mesuré en mouvement réduit à 390 et 1440 : 0 texte caché, équerres posées.
30. [x] Copies décoratives : aucune.
31. [x] Une famille d'easing (`ease.out`, `ease.inOut`, `ease.soft` de l'engine, expo) ; 0,6 à 0,9 s ; stagger 60 ms.
32. [x] Trois traitements par rôle (site.css, bloc « Micro-interactions »).
33. [x] Hover sous `(hover: hover)`, mêmes états en `:focus-visible`, visibles en réduit (transitions réduites, états gardés).
34. [x] Liens de texte soulignés au repos (`.lien`, `.prose a`, `.fiche a`, `address a`, `.sommaire a`, `.impot h3 a`, `.talon__liens a`).
35. [x] `hover.noHoverChange` vide (report.json accueil, matières, 404) ; `colorOnly` : liens de texte, qui changent aussi le filet et le soulignement.
36. [x] Immobilité écrite (ci-dessus) ; `idleMotion` attendu false.
37. [x] Curseur natif visible (pas de follower) ; rien ne dépend du survol au toucher.
38. [x] Pas de blur, pas de box-shadow au scroll (ombre de bouton au survol seulement), pas de `will-change`.
39. [x] Réduit : ni Lenis (scroll.ts), ni scrub, ni loader, ni tracé ; 0 texte caché mesuré.
40. [x] GL : sans objet, décision écrite (Concept Card).
41. [x] Sans objet (pas de GL).
44. [x] Lien d'évitement en premier (Base.astro), focus visible dans l'accent.
45. [x] Contraste AA : axe 0 violation (report.json accueil, matières, 404 ; .logs/strepenne-avocat-awwwards-axe.log pour cabinet, mentions, rendez-vous).
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : liens de nav, téléphone, boutons ≥ 44 px (site.css `min-height`).
17. [x] Hero en 3 s : slogan peint d'emblée, tracé fini à 1,5 s ; nom, téléphone, adresse et h1 au premier écran à 320, 360, 390, 844x390, 1000, 1024, 1280 et 1440 (mesure, 0 écart). Le bouton du hero passe sous le pli à 320x568 et 844x390 (le téléphone de l'en-tête reste visible).
18. [x] Mobile 390 : `scrollWidth` = largeur à 320, 360 et 390 sur les 6 pages (mesure).

## Phase 3 : QA
42. [x] `lang="fr"`, un h1, landmarks : axe 0 violation sur les six pages.
43. [x] Titre, description, canonical, OG, favicon, sitemap-index.xml lié : audit.mjs 0 FAIL.
48. [x] Seule image : monogramme via `<Image>` (webp, dimensions) ; h1 texte comme élément principal.
49. [x] LCP mobile 776 ms (accueil), 1876 ms (matières), 804 ms (404) : report.json.
50. [x] CLS mobile 0,01 au plus : report.json.
51. [x] JS 64 Ko gzip, dist 516 Ko au total.
52. [x] `settledMs` 2227 à 2359, `scrollFps` 60 : report.json.
53 à 56. [x] Audit 0 FAIL ; WARN : deux noms de matières répétés (sommaire puis titre, voulu), robots.txt et sitemap non vus sous `base` (meta noindex présent, sitemap-index.xml présent). Aucun placeholder.
57. [x] Sans objet pour le crédit : aucune photo, seul le monogramme du cabinet.
58. [x] Grep déontologie : seul « préférentiel » (annuaire) ; formulaire avec mise en garde ; meta robots partout (grep -L vide).
59 et 60. [x] KywFooter partout (planches), 0 requête échouée.
61 et 62. [ ] Critique neuf : impossible (pas d'outil Agent), une seule passe en auto-notation.
63. [x] Écarts dits dans RAPPORT.md ; accessoire retiré : aucun (déjà sobre : ni loader, ni GL, ni curseur).

## Révision 1 (25/12/2026)
- Emblème retiré de la page Cabinet : la seule source du monogramme (105 x 88 px) devenait floue agrandie ; il reste dans l'en-tête à sa petite taille.
- Hero : plus d'énumération des 5 matières (répétées plus bas) ; « Impôts directs et indirects » et un lien vers la page Matières.
- Présentation : citation attribuée à Me Strepenne, à la troisième personne.
