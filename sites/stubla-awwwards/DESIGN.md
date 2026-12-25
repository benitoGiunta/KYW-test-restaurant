# STUBLA : lumière rasante

## Brief
Sujet : Cabinet d'avocats STUBLA (Namur), deux avocats fiscalistes. Publics : entreprises, actionnaires, dirigeants, investisseurs, héritiers et légataires ; personne sous contrôle fiscal ; comptable ou notaire qui oriente. Métier : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet. Ressources : textes du site, conditions générales, deux portraits, photos du bureau, moulures. Contraintes : statique, base /stubla/awwwards/, déontologie avocats v3 ; horaires, montants horaires et premier rendez-vous non publiés (sections absentes).

## Concepts (originalité, adéquation, faisabilité, portabilité : bas = mieux)
| Territoire | Phrase | Règle, verbe, signature | Ancre | Notes | Échange |
|---|---|---|---|---|---|
| Lieu : les moulures du bureau | Chaque matière est un panneau de boiserie qu'une lumière rasante fait ressortir | panneaux à trois filets ; éclairer ; direction de lumière liée au pointeur et au défilement | moulures de la photo 09, fond du site du cabinet | 4, 4, 5, 2 | un autre cabinet n'a pas ces moulures |
| Métier : les deux temps du litige | Administration puis juge | page en deux colonnes ; passer ; bascule | « procédure administrative et, à défaut d'accord, judiciaire » | 3, 3, 4, 4 | tient pour tout fiscaliste |
| Système : la double imposition | Chaque sujet lu deux fois puis réuni | superposition ; accorder ; calage de deux calques | page Fiscalité internationale | 4, 2, 3, 3 | ne tient pas hors d'une matière |

Choix : lumière rasante, seul concept qui tient de l'accueil à la 404 sans rien inventer et sans gêner l'appel.

## Concept Card
Idée : un cabinet fiscal présenté comme un mur de boiseries dont une seule lumière révèle le relief.
Métaphore : les moulures blanches du bureau.
Signature (et recette) : lumière rasante ; variables --lx/--ly qui pilotent les ombres des panneaux (.moulure), tweenées par GSAP au pointeur et au défilement (phase 2).
Émotion (3 premières secondes) : calme, précision.
Verbe : éclairer.
Capture : le titre dans son grand cadre au-dessus de la frise de plâtre.
Ancre : photo 09-moulures du cabinet.
Théâtre : loader non (la personne vient appeler) ; GL non (les ombres CSS suffisent).

## Système
Palette : plâtre ombre #e9eae6, plâtre éclairé #f6f6f2, pétrole #0f3440 (site du cabinet), muted #3f5861, ocre texte #84550a, ocre aplat #d29a3c. Pas de crème + serif contrasté + terracotta : blanc froid de la photo, pétrole et ocre du cabinet.
Typo : Marcellus (capitales d'inscription, titres) et Public Sans (texte, UI), woff2 locaux. Corps et UI au moins 17 px.
Grille : .wrap 90rem ; héros 8/4, fiches en paire 5/7, matière 7/5, lambris en flex (3 par rangée dès 70rem, aucune case vide quel que soit le nombre de panneaux). Rayon : 0, sauf médaillons ronds (les rosaces).
Mouvement (phase 2) : ease.out et ease.inOut de l'engine. Pilote src/motion/lumiere.ts : une variable, la direction de la lumière (--lx, --ly sur html), lue par les ombres de chaque .moulure, des médaillons et le reflet de la frise (.mur::after). Sources : pointeur au bureau (la lumière vient de la main), défilement au toucher (elle traverse le mur pendant la lecture), intro de chaque page (balayage de droite à gauche en 1,6 s : moment signature). Transition : le volet pétrole bordé d'un filet ocre (l'ombre) monte en 0,5 s et se retire en 0,55 s, puis la lumière rase la nouvelle page. Survol : panneau = la lumière passe à droite (--lh, propriété enregistrée, 0,6 s), bouton = aplat ocre, lien = soulignement épaissi (nav : filet ocre). Repos : la lumière dérive en cercle puis s'éteint en 4,5 s (WCAG 2.2.2), et repart après chaque interaction. Loader : aucun. Mouvement réduit : lumière fixe en haut à gauche.

## Plan de composition
```
Accueil   [cadre : H1 / texte | 2 boutons][frise de plâtre]
          [lambris 3 col, 10 panneaux, le dernier pleine largeur]
          [2 médaillons][pied : grand cadre centré][KYW]
Matières  [H1, index en colonnes][panneaux longs par groupe 7/5]
Cabinet   [H1][photo encadrée][2 fiches][registre des conférences][recrutement]
RDV       [H1, appel/e-mail][adresse | photo du bureau][formulaire]
404       [Page introuvable]
```
Mobile 390 : une colonne, boutons avant le texte du héros, téléphone et adresse dans l'en-tête non collant.
Généricité : grille d'icônes écartée (panneaux), héros photo de bureau écarté (cadre typographique et frise), bleu marine et or écarté (pétrole et ocre sourcés).

## Sur-utilisation de la skill
1. [x] Trois concepts, territoires, notes, ancre, échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md repris : tableau.
3. [x] Concept Card avec verbe : ci-dessus.
4. [x] Concept au pied (src/layouts/Base.astro .talon__cadre), matières (pages/matieres.astro), rendez-vous (pages/rendez-vous.astro), 404 (pages/404.astro).
5. [x] Signature : lumière rasante animée (src/motion/lumiere.ts, styles/site.css .moulure et .mur::after).
6. [x] Palette par rôle : styles/tokens.css.
7. [x] Aucun des défauts à éviter : voir Système.
8. [x] Test de généricité : voir Plan.
9. [x] Détails : focus ocre, ::selection ocre sur pétrole (site.css), favicon SVG + PNG 32 + apple-touch-icon 180 (public/, Base.astro), og.jpg, pied et 404.
10. [x] Polices : public/fonts, 2 fichiers, 2 préchargés (Base.astro).
11. [x] Échelle fluide : tokens.css --t-*.
12. [x] Display réglé : site.css h1, h2, h3.
13. [x] Corps et UI au moins 17 px : mesure Playwright 320, 390, 1024, 1440 (aucun écart).
14. [x] Typographie française : apostrophes courbes et insécables du téléphone (data/site.ts).
15. [x] Grille et lignes fortes : site.css ; cadre à filets comme équivalent des quatre coins.
16. [x] Familles de section non répétées dans une page : plan.
17. [x] Héros en 3 s : téléphone et H1 au premier écran (mesure).
18. [x] Mobile 390 recomposé : site.css (max-width 39.99rem) ; mesure 320 et 390 : boutons du héros au premier écran.
19. [x] Menu mobile accessible : src/motion/menu.ts (aria-expanded, panneau plein écran, Tab et Maj+Tab bouclent, Échap ferme et rend le focus) ; mesure Playwright 390 : ouvert 390x844, focus sur « Fermer », focus resté dans le menu après 6 Tab et 2 Maj+Tab, Échap rend le focus à .menu-bouton (.logs/stubla-awwwards-p2-mes.log).
20. [x] Engine copié, adaptateur src/engine/astro.ts ; transition:persist sur #curtain (seul élément persistant : ni #gl ni #cursor) ; transition:animate="none" sur html (Base.astro).
21. [x] Une horloge : gsap.ticker (lumiere.ts, Lenis). Seules exceptions, celles de l'engine : scroll natif en mouvement réduit (scroll.ts:19) et rAF de ScrollTrigger.refresh (index.ts:62, 111).
22. [x] Code de page dans onPage() avec nettoyage : lumiere.ts (intro), menu.ts, rendez-vous.astro (formulaire).
23. [x] Aucune CSS transform sur élément GSAP : volet (yPercent seul), lignes SplitText, panneau du menu (clipPath), li du menu (y, clearProps).
24. [x] Module pilote lumiere.ts : startIdle(), pointeur, défilement, intro ; appelé une fois par setup.ts.
25. [x] Loader : aucun (décision Concept Card : la personne vient appeler).
26. [x] Transition 0,5 s + 0,55 s (setup.ts), dérivée du concept (ombre qui passe, lumière qui revient).
27. [x] Intro : pas de data-intro sur le texte (h1 peint d'emblée, LCP) ; l'intro est le balayage de lumière (onPage, intro.add). Premier frame jugé : d-00-firstpaint complet (titre et boutons).
28. [x] Épinglages : aucun (sans objet).
29. [x] Repli statique : html sans .motion garde --lx -1 (lumière en haut à gauche), tout le texte visible ; minuterie de 3 s qui retire .motion si le module ne démarre pas (Base.astro).
30. [x] Copies décoratives : aucune ; le reflet est un pseudo-élément.
31. [x] Une famille d'easing (ease.out, ease.inOut ; CSS cubic-bezier(0.16, 1, 0.3, 1) = expo.out), stagger SplitText 80 ms, menu 50 ms.
32. [x] Trois traitements : lumière qui passe (panneaux), aplat ocre (boutons, appel, menu), soulignement épaissi (liens, nav, index).
33. [x] Survols sous @media (hover: hover), même état sur :focus-visible, :active présent (site.css).
34. [x] Liens de prose soulignés au repos (site.css ligne 9).
35. [x] hover.noHoverChange : logo corrigé (capture du survol, filet ocre) ; reste « Réalisé par » (pied KYW partagé).
36. [x] Repos : dérive mesurée (--lx -0,727 puis -1,007 entre 1,8 et 3 s), arrêtée après 8,5 s (-1,000 deux fois), à 390 et 1440 (.logs/stubla-awwwards-p2-mes.log) ; idleAt à lire en phase 3.
37. [x] Curseur natif, aucun follower ; rien ne dépend du survol au toucher (le défilement porte la lumière).
38. [x] Aucun blur ; box-shadow des moulures écrit seulement quand la direction change de plus de 0,002 (lumiere.ts), rien au repos ; pas de will-change.
39. [x] Réduit : ni Lenis (classe html « js is-booted »), ni ticker de lumière (--lx CSS), ni loader ; h2 data-split à opacité 1 (mesure 390 et 1440).
40. [x] GL : sans objet, décision écrite (Concept Card : les ombres CSS suffisent ; aucune ligne GL utilisée).
41. [x] Sans objet (pas de GL).
44. [x] Lien d'évitement en premier, focus rendu à #main (mesure 390 et 1440) ; anneau ocre partout.
45. [x] Contraste : axe 0 violation (accueil, matières) ; reflet de la frise sans texte dessus.
46. [x] Texte réel, aucun canvas.
47. [x] Cibles : boutons 3rem, appel, menu et fermer 44 px (site.css).
Ancres (v3) : Lenis anchors: false ; liens #… de la page interceptés en capture (scroll.ts initAncres), saut en nombre après initPage() (index.ts enter) et au rechargement (boot) ; retour arrière sans remise à 0 (astro.ts, navigationType traverse). Mesures : #tva depuis l'accueil défilé à la molette, haut de cible 16 px à 390 et 114 px à 1440 (en-tête collant 98 px) ; retour 1155 contre 1199 (390), 1199 contre 1199 (1440) ; ancre de page et rechargement identiques. Révélations en opacité seule, terminées au focusin (reveal.ts).

Phase 3 (preuves dans RAPPORT.md) :
42. [x] lang fr, landmarks, listes : audit 0 FAIL.
43. [x] Titre, description, canonical, OG, favicon, sitemap, JSON-LD : layouts/Base.astro.
48. [x] Images par astro:assets (avif, webp), alt : pages/*.astro.
49. [x] LCP mobile 860 et 836 ms (QA-build.md).
50. [x] CLS 0 (QA-build.md).
51. [x] Page la plus lourde environ 291 Ko (audit).
52. [x] settledMs non null, 60 images/s (report.json).
53. [x] 0 tiret long ou moyen dans dist (comptage Python).
54. [x] Répétitions restantes justifiées (RAPPORT.md).
55. [x] Appeler et rendez-vous sur chaque page (talon).
56. [x] 0 placeholder.
57. [ ] Crédit photo : sans objet, la source ne nomme aucun auteur (déontologie § 1).
58. [x] Contrôle métier et mise en garde du formulaire ; page Mentions.
59. [x] noindex et pied KYW : build:site les exige.
60. [x] 0 requête échouée (script de captures, 390, 900, 1440).
61. [ ] Deux passes de critique neuf : non fait.
62. [ ] Lecture de l'idée par un critique : non fait.
63. [ ] Scores >= 8 : auto-notation inférieure sur Design, Creativity, Content (RAPPORT.md).
