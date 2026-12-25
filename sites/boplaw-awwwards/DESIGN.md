# Boplaw Avocats, variante awwwards : DESIGN

## Brief
- Sujet : Boplaw Avocats, cabinet pluridisciplinaire, rue Rogier 28 à Namur, quatre associés.
- Publics : particuliers (famille, roulage, bail), entreprises (sociétés, commercial), personne pressée par une audience, confrère qui oriente.
- Métier du site : appeler, prendre rendez-vous, trouver la matière et l'avocat, venir au cabinet.
- Ressources : textes du site, fiches datées, barème publié, portraits réels, photo de groupe, bureaux.
- Contraintes : statique, base `/boplaw/awwwards/`, déontologie avocats.

## Concepts
| Concept | Territoire | Règle, verbe, signature | Ancre | Orig. / adéq. / faisab. / portab. |
|---|---|---|---|---|
| A. Le trait du B | système formel de l'identité | un trait coupe la page, ce qui le traverse change de couleur ; verbe : passer le trait ; le nom à cheval (clip de texte en dégradé) | le logo du cabinet est un B coupé en deux moitiés inversées | 4 / 5 / 5 / 1 |
| B. Les deux échéanciers | métaphore du travail | deux rails parallèles, les sections avancent sur l'un puis l'autre ; verbe : reporter | « échéancier administratif et échéancier judiciaire » (site) | 4 / 3 / 4 / 3 |
| C. Les départements | lieu, rue Rogier | la page en portes ouvertes une à une ; verbe : ouvrir | « cabinet réparti en plusieurs départements » | 2 / 3 / 4 / 4 |

Choix : A, parce que la phrase ne tient avec aucun autre cabinet (test de l'échange : elle exige ce logo). B fournit seulement la ligne d'engagement sur les délais. Aucun exemple travaillé de concepts.md n'est repris.

## Concept Card
```
Idée :      Le trait qui coupe le B du logo coupe tout le site : au-dessus blanc sur bleu, au-dessous bleu sur blanc.
Métaphore : la marque du cabinet comme système de mise en page.
Signature : le nom BOPLAW à cheval sur le trait, chaque lettre changeant de couleur au passage (dégradé coupé sur le texte ; en phase 2 la variable --trait descend au défilement, recette « scrub d'une variable » de motion.md).
Émotion :   netteté : on lit le nom, les matières et le bouton avant d'avoir bougé.
Verbe :     passer le trait.
Capture :   BOPLAW coupé net entre bleu et blanc.
Ancre :     logo Boplaw (deux demi-disques inversés de part et d'autre d'une ligne).
Théâtre :   loader non (une personne pressée ne doit pas attendre) ; GL non (le contraste net suffit).
```
Le concept tient jusqu'au bout : titres de toutes les pages à cheval, portraits en « panse » du B posés à cheval sur le trait, boutons en panse, pied avec le nom coupé, rendez-vous et 404 (« passée de l'autre côté du trait »).

## Système
- Palette : `ground` #FFFFFF et `accent/curtain` #00427A (les deux couleurs du logo), `ink` #0B1F36, `muted` #47596D, `line` #B9C8D8, `lampe` #FFBE6B (lumière des lampes de bureau des photos ; focus et page courante sur bleu, sélection).
- Défauts évités : pas de crème ni terracotta, pas d'or ni de serif en capitales espacées, pas de dégradé violet, verre, eyebrow ou 01/02/03. Le bleu est justifié par le logo ; il est seul avec le blanc.
- Typo : Sofia Sans Condensed (titres, proche de la chasse étroite du logo, 800/900, capitales) et Source Sans 3 (corps). Deux woff2 variables auto-hébergés, préchargés.
- Échelle : `--t-mega` à `--t-s` ; aucun texte sous 17 px. Titres à interligne 0,9 à 0,95, `text-wrap: balance`.
- Grille : 12 colonnes logiques en 7/5, 5/7 et 4/8 ; lignes fortes : le trait horizontal, la gouttière gauche. Espacements `--silence`, `--souffle`, `--serre`.
- Forme : un seul arrondi, la panse droite (`--panse`) ; tout le reste est à angle droit.

## Mouvement (phase 2)
- Une famille d'easing : `ease.out` (expo.out) pour les entrées, `ease.inOut` pour le rideau, `cubic-bezier(.2,.7,.1,1)` pour les survols CSS (0,35 s) ; titres 0,9 s, rideau 0,6 s puis 0,7 s, stagger des mots 35 ms et des portraits 60 ms.
- Pilote `src/motion/trait.ts` : une variable `--trait` posée sur chaque `.coupe`, somme de quatre apports écrite par `gsap.ticker` pour les seules coupes visibles (IntersectionObserver) : entrée (le trait tombe de 100 % à 50 % sur le titre, 0,9 s, avec l'intro), défilement (le bleu avale le nom de tête quand on le quitte ; au pied, le trait descend jusqu'au milieu quand on arrive), pointeur (le trait se penche vers la souris de plus ou moins 14 points, pointeur fin seulement), repos.
- Repos : `startIdle()` ; après 2,4 s sans interaction, le titre de tête respire une fois (le trait monte de 6 points puis revient, 2,5 s ; immobile avant 5 s), puis s'arrête jusqu'à l'interaction suivante. Jamais de boucle (WCAG 2.2.2, public en situation de stress).
- Reveals : `data-split="words"` sur les titres de section, de matière et de fiche ; `data-reveal="clip"` sur les portraits (décalés de 60 ms) et la photo du bureau ; `data-reveal="up"` sur la liste des engagements. Les titres `.coupe` ne sont jamais découpés (dégradé sur le texte) ; la photo du hero et la première photo de « Le cabinet » sont peintes au premier rendu.
- Intro : le trait qui tombe sur BOPLAW et « Avocats à Namur » mot à mot (`data-intro`) ; le texte n'est jamais caché, le premier frame montre déjà le nom en blanc sur bleu.
- Survols, trois traitements dans le verbe « passer le trait » : remplissage qui monte jusqu'au trait (boutons, bouton Menu, index des matières), trait de 3 px qui se tire sous le lien (nav ; liens de texte soulignés au repos, trait épaissi), portrait qui grossit dans la panse. Le B de la marque se retourne au survol (ses deux moitiés échangent leur place). Tous sous `@media (hover: hover)`, mêmes états sur `:focus-visible`, `:active` présent.
- Transition de page : le bleu descend du haut, le blanc monte du bas, ils se rejoignent sur le trait (0,6 s), puis se retirent chacun de son côté (0,7 s). Mesurée 1,33 s aller-retour, fetch compris.
- Menu mobile (sous 60 rem) : `<dialog>` plein écran, bleu en haut (liens en capitales), blanc en bas (téléphone, e-mail, adresse) ; les deux moitiés s'ouvrent depuis le trait.
- Ancres : Lenis sans `anchors` ; les liens `#…` de la page courante passent par `lenis.scrollTo` (capture), le focus suit la cible ; `enter()` va à l'ancre d'une autre page.
- Mouvement réduit : ni Lenis, ni scrub, ni pilote ; `--trait` reste à 50 %, rideau en fondu 0,2 s ; tout le texte visible.
- Ni loader ni GL (décision de la Concept Card ; lignes `// GL` sans objet).

## Composition
```
Accueil          [ bleu : matières en phrase | RDV, Appeler ]
                 [ B O P L A W   à cheval sur le trait      ]
                 [ blanc : adresse 4/12 | photo de groupe 8/12 ]
                 [ index des matières : lignes pleine largeur ]
                 [ mur : 4 panses à cheval bleu/blanc        ]
                 [ paire 5/7 : bureau | engagements          ]
                 [ bleu : venir au cabinet, numéro géant     ]
                 [ pied : BOPLAW coupé                       ]
Pages            [ bleu : chapô ] [ TITRE à cheval ] [ corps ]
Matières         sommaire, puis 10 sections 5/7 séparées par un trait épais
Cabinet          vitrage pleine largeur, 4 fiches en paires alternées
Honoraires       calcul (liste), tarifs (tableau), suivi (bleu)
Mobile 390       nav sur une 2e ligne, CTA empilés avant le nom, titre re-calé à la largeur, 4 panses en 2 x 2
```
Test de généricité : un modèle générique aurait mis un hero photo pleine largeur et une grille de cartes d'icônes ; remplacés par le nom coupé et l'index en lignes.

## Sur-utilisation de la skill
- [x] 1. Trois concepts, trois territoires, notés, ancre : § Concepts.
- [x] 2. Aucun exemple travaillé : § Concepts.
- [x] 3. Concept Card exacte, verbe compris : § Concept Card.
- [x] 4. Concept au pied, matières, rendez-vous, 404 : `components/Footer.astro:8`, `components/PageTete.astro`, `pages/404.astro`.
- [x] 5. Moment signature et recette : `styles/site.css` `.coupe` (statique ; scrub en phase 2).
- [x] 6. Palette par rôles, références réelles : `styles/tokens.css`.
- [x] 7. Aucun des défauts à éviter : § Système.
- [x] 8. Test de généricité : § Composition.
- [ ] 9. Détails : sélection, focus, favicon, OG, pied et 404 faits (`site.css`, `public/`) ; à prouver en navigateur (phase 3).
- [x] 10. Polices : `public/fonts/` (2 fichiers).
- [x] 11. Échelle fluide unique : `tokens.css`.
- [x] 12. Display réglé : `site.css` `h1, h2, h3` et `.coupe > span`.
- [x] 13. Corps 17 à 19 px, UI 17 px : `tokens.css`.
- [x] 14. Typographie française : apostrophes courbes et espaces insécables des montants (`pages/honoraires.astro`).
- [x] 15. Grille et lignes fortes : § Système.
- [x] 16. Familles de section non répétées sur l'accueil : § Composition.
- [x] 17. Hero en 3 s : CTA à y = 180 à 232 en 1440 x 900, 261 à 313 en 390 x 844 (mesure Playwright du 24/12).
- [x] 18. Mobile recomposé, sans débordement à 320, 360, 390 (même mesure, `scrollWidth` égal à la fenêtre).
- [x] 19. Menu mobile accessible : `components/Header.astro` (`aria-expanded`, `aria-controls`), `motion/menu.ts` (showModal, Tab bouclé, Échap natif, focus rendu au bouton) ; mesure 390 px : ouvert 844 px de haut, 10 Tab restent dans le menu, Échap ferme et rend le focus (journal `.logs/boplaw-awwwards-test.log`).
- [x] 20. Engine repris tel quel sauf `engine/scroll.ts` (ancres, v2) ; `engine/astro.ts` ; `transition:persist="curtain"` (`layouts/Base.astro:57`) ; pas de `#gl` ni `#cursor` (aucun GL ni suiveur) ; `transition:animate="none"` sur `<html>`.
- [x] 21. Une horloge : `grep -rn "requestAnimationFrame\|addEventListener('scroll'" src/motion` vide ; le pilote tourne sur `gsap.ticker` (`motion/trait.ts`).
- [x] 22. Code de page dans `onPage()` avec nettoyage : `motion/trait.ts`, `motion/menu.ts`.
- [x] 23. Aucune transform CSS sur un élément GSAP : rideau en `yPercent` GSAP, moitiés `.curtain__haut/.curtain__bas` sans transform CSS ; le pilote n'écrit qu'une variable.
- [x] 24. Module pilote avec `startIdle` et pointeur : `motion/trait.ts` (`startIdle`, `bouge`).
- [x] 25. Loader : aucun, décidé (Concept Card).
- [x] 26. Transition du concept : 0,6 s et 0,7 s (`motion/setup.ts`), 1 330 ms mesurées aller-retour.
- [x] 27. Intro : trait de 100 % à 50 % sur le titre (`trait.ts`), `data-intro` sur « Avocats à Namur » ; aucun texte caché au premier frame.
- [x] 28. Épinglages : aucun ; scrub par ScrollTrigger sans pin (`start: 0`, `invalidateOnRefresh`).
- [x] 29. Repli statique : sans `.motion`, `--trait` à 50 % (état dessiné de la phase 1) ; mesure réduite : 0 élément caché sur 7 pages, ni `.motion` ni `.lenis`.
- [x] 30. Copies décoratives : seul le nom du pied (`aria-hidden`), pas de titre dupliqué.
- [x] 31. Une famille d'easing, durées du tableau, stagger 35 et 60 ms : § Mouvement.
- [x] 32. Trois traitements de survol dans le verbe : § Mouvement, `styles/site.css` (« Phase 2 »).
- [x] 33. Survols sous `(hover: hover)`, aussi sur `:focus-visible`, visibles en réduit (transitions à 0,01 ms) : `styles/site.css`.
- [x] 34. Liens de texte soulignés au repos : `a { text-decoration: underline }`, nom des associés souligné.
- [ ] 35. `hover.noHoverChange` : à lire dans `report.json` (phase 3) ; nav mesurée 0 % → 100 % au survol.
- [x] 36. Repos borné décidé : une respiration de 2,5 s après 2,4 s d'inaction, immobile avant 5 s ; `idleMotion` à lire en phase 3.
- [x] 37. Curseur natif toujours visible, aucun suiveur ; rien ne dépend du survol au toucher (pointeur ignoré si `isTouch`).
- [x] 38. Pas de blur animé ni de `box-shadow` au scroll ; aucun `will-change`.
- [ ] 39. Réduit : code sans Lenis, scrub ni pilote ; `reduced.hiddenText` et `reduced.moving` à lire en phase 3.
- [x] 40. GL : sans objet, décision écrite (Concept Card).
- [x] 41. Sans objet (pas de GL).
- [x] 44. Lien d'évitement premier, masqué au-dessus de la fenêtre quelle que soit la gouttière (`a.skip-link`) ; focus 3 px bleu, lampe sur bleu, bleu dans la moitié blanche du menu.
- [ ] 45. Contraste AA : à mesurer en phase 3 (le trait animé ne change que la position de la coupe bleu/blanc, couples déjà AA).
- [x] 47. Cibles : liens et boutons d'en-tête 44 px, boutons 52 px, Menu 44 px.


## QA (phase 3)

42 à 63, preuves dans RAPPORT.md. Prouvés : sémantique, métadonnées et images (contrôle des balises sur dist, 7 pages), audit 0 FAIL, déontologie et meta robots. Non faits : critique jury indépendant et deux passes (61, 62), accessoire retiré (63).

- Révision 1 : au bas du hero, l’adresse précède la phrase de présentation ; sous 40 rem de large et 48 rem de haut, le haut du hero est resserré pour garder l’adresse au premier écran.
