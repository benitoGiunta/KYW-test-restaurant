# DESIGN, Côté Meuse (variante awwwards)

## Brief
- Sujet : restaurant sur le bateau BelRive (Namur, Quai des Chasseurs Ardennais 3, au pied de l'Enjambée), depuis 2023. Chef Alexandre Reyns. Menu 3 services 48 €, terrasse, salles privatisables, traiteur (Sclayn).
- Publics : couples et groupes du soir (jeudi au samedi), déjeuner dominical, touristes sur le quai, entreprises (privatisation 24 à 150 personnes). Métier : réserver, venir (parking), voir la carte.
- Ressources : 14 photos du client (logo ou URL parfois incrustés, ses propres), logo, carte transcrite, réveillon 68 €. Contraintes : statique, `base`, aucun prix à l'unité, heures d'ouverture inconnues (placeholder).
- Hypothèses : voir en-tête de `src/data/site.ts`.

## Trois concepts
| # | Territoire | Idée | Règle de mise en page | Verbe | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|---|---|
| A | Lieu et métier d'hôte : le bateau | **Trois ponts** : la page est une coupe du BelRive, du pont supérieur (jour, terrasse) au pont intermédiaire (teck, restaurant) à la cale (acajou, salle privée et pied) | une section = un pont = une humeur de couleur ; on descend | embarquer | trois ponts réels : terrasse, restaurant 44+ couverts, salle de 24 | 4 | 5 | 5 | 1 |
| B | Culture : la Meuse | **Le fil de l'eau** : bandes horizontales qui dérivent comme le courant, horaires en marées | défilement horizontal | dériver | Meuse, Enjambée | 3 | 4 | 3 | 3 |
| C | Matière : la carte | **Le billet** : le menu 3 services comme titre de transport à trois coupons | tickets perforés | composter | menu 3 services 48 € | 3 | 3 | 4 | 3 |

Test de l'échange : la phrase de A (« la page est la coupe de trois ponts de bateau ») ne tient avec aucun autre restaurant de la base. B et C tiendraient avec n'importe quel restaurant au bord de l'eau ou à menu fixe. Choix : **A**. Détails repris : C fournit le « ticket » du menu (cartouche à bordure fine) et du réveillon ; B reste écarté (aucun détail retenu).

## Concept Card
- **Idée** : le site est la coupe du bateau, on descend de pont en pont.
- **Métaphore** : monter à bord, descendre dans la cale ; chaque pont change la lumière.
- **Signature (et recette)** : la jauge des ponts, trait vertical fixe au bord gauche qui se remplit et nomme le pont courant (motion.md : scroll-linked progress, phase 2). Transition de page : le rideau monte du bas comme la coque.
- **Émotion (3 premières secondes)** : grand jour sur l'eau, une adresse précise, un menu à 48 €.
- **Verbe** : embarquer.
- **Capture** : la page du pont inférieur (fond acajou) sous « Une salle pour vos tablées » avec les chiffres 24, 44+, 670.
- **Ancre** : bateau BelRive à trois ponts (salle de réunion 24 pers., restaurant 44+ couverts, terrasse).
- **Théâtre** : loader non (le site est court, le rideau de transition suffit) ; GL non (aucune matière à déformer, les photos sont déjà le décor).

## Système
- **Palette** (rôles ground, ink, muted, line, accent, curtain) : jour `#e6edef / #0d2230 / #455d6b / accent #b0361f / curtain #0d2230` (eau grise de la photo 05, brique du quai de la photo 18) ; teck `#3a2718 / #f3e9da / #cdb8a0 / #f08a62` (plancher de la photo 11) ; cale `#120a0a / #f1e6e0 / #b3a099 / #f08a62` (acajou de la photo 01). Défaut n° 1 (crème + serif + terracotta) évité : fond froid, sans serif contrasté.
- **Typo** : Cabinet Grotesk 800 (display, interlettrage -0,045 à -0,06 em, interligne 0,82 à 1) et 500 (citations) ; Switzer 400/600 (corps 16 à 18 px, UI 12 à 14 px). Échelle fluide `--t-mega` à `--t-xs` ; prix en chiffres tabulaires ; insécables « 48 € », « 18 h ».
- **Grille** : 12 colonnes (une colonne en mobile), lignes fortes à la colonne 4 et 7, humeurs d'espacement 3 (`--u` × 3, 5, 9). Rayon 0.
- **Mouvement (phase 2)** : easing du moteur seulement (`ease.out` entrées, `ease.inOut` rideau et tracé, `ease.soft` nom de pont). Deux traitements de survol dans le verbe « embarquer » : le plein monte du bas comme la coque (CTA), le trait de flottaison monte et s'épaissit (nav, logo, liens texte, soulignés au repos). Repos : le bateau est à quai mais l'eau passe ; la ligne de flottaison sous la photo du hero glisse à vitesse constante (le pointeur la presse vers la droite, la calme vers la gauche). Intro sans rien cacher (LCP) : le titre monte d'un cran, la photo se pose, la flottaison se trace, la jauge se déploie. Chiffres vrais (24, 44+, 670) comptés à l'arrivée.
- **Menu mobile** : pas d'overlay, décision maintenue en phase 2 : trois entrées (Carte, Histoire, Réserver) tiennent sur une ligne de 320 à 1920 px (mesuré : `scrollWidth` = largeur à 320 et 390 sur les 5 pages) ; un bouton « Menu » ajouterait un geste pour trois liens.
- **Plan de composition** : accueil = affiche (titre pleine largeur + photo) / paire asymétrique / ticket + paire (index) / données (3 chiffres) ; carte = liste index à catégories sticky ; histoire = narration en paires ; réservation = billet à deux colonnes. Mobile 390 : une colonne, titre 22vw sur deux lignes.
- **Test de généricité** : un modèle générique mettrait un hero photo plein cadre et un texte centré : remplacé par titre-affiche et photo décalée ; trois sections de couleurs liées au lieu d'une alternance clair/sombre arbitraire.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts. 2. Aucun exemple travaillé de concepts.md. 3. Concept Card exacte : § Concept Card (verbe « embarquer »). 4. Concept au pied (« À quai, au pied de l'Enjambée », cale), à la carte (pont intermédiaire, réveillon dans la cale), à la réservation (« Embarquement »), à la 404 (« Cette page n'est pas à bord », cale) : `Footer.astro`, `pages/*.astro`. 5. Moment signature : jauge des ponts (recette ci-dessus), à construire en phase 2. 6. Palette 4 à 6 rôles, références nommées : `tokens.css:1-3`. 7. Défauts évités : pas de crème/terracotta, pas d'acide sur noir, pas de violet, pas de verre, pas d'eyebrow sur chaque titre (étiquettes seulement en tête de pont), pas de 01/02/03, polices hors liste réflexe. 8. Test de généricité : § Système. 9. Détails 7 vers 8 : sélection aux couleurs du pont, focus dans l'accent (`engine.css:33`), favicon (C et vague, `public/favicon.svg`), OG composée (`public/og.png`, à affiner en phase 3), pied comme composition finale, 404 dans le concept.
10. Polices : Cabinet Grotesk et Switzer, 4 fichiers, 2 préchargés (`Base.astro`). 11. Échelle fluide unique : `tokens.css`. 12. Display réglé : `.display` dans `site.css`. 13. Corps et UI : `engine.css`/`site.css`. 14. Typographie française : « », apostrophes, insécables dans `site.ts`.
15. Grille 12 colonnes, lignes fortes : `site.css` (cadre quatre coins non retenu, les ponts sont séparés par des filets, justifié par la coupe). 16. Familles de section : affiche, paire, ticket+média, données, index, narration, pied : au plus une fois par page. 17. Hero en 3 s : nom, lieu, menu 48 €, deux CTA dans la flottaison aux 4 viewports (mesuré : CTA bas 857/697/677/676 px). 18. Mobile 390 recomposé : titre 22vw, une colonne ; strips horizontaux sans objet en phase 1.
19. Menu mobile : sans objet, décision écrite (§ Système, « Menu mobile ») ; 3 liens visibles, cibles 44 px (nav `padding-block: .7rem`, `.btn` `min-height: 44px`, contrôle Playwright `small` = [] à 320/390/1440).
20. Engine verbatim (`src/engine/*` non modifié), `astro.ts` ; `#curtain` en `transition:persist` (`Base.astro:67`), `transition:animate="none"` sur `<html>` (`Base.astro:36`) ; pas de `#gl` (pas de GL) ni de `#cursor` (follower non retenu, curseur natif seul).
21. Une horloge : `grep "addEventListener('scroll'|requestAnimationFrame"` hors `src/engine/` = 0 ; jauge sur `onScroll` (Lenis sur ticker), repos sur `gsap.ticker.add` (`ponts.ts:73`).
22. Code de page dans `onPage()` (`ponts.ts:108`) avec nettoyage (désabonnement `onScroll`, `ScrollTrigger` tué, ticker retiré, `IntersectionObserver` déconnecté, écouteur pointeur retiré).
23. Aucune CSS `transform` sur élément GSAP : titre du hero en `translate: calc(var(--monte) * 1em)` (GSAP tweene `--monte`), jauge `gsap.set(scaleY)` sans transform CSS, `grep 'transform:' site.css` = seulement `text-transform`.
24. Module pilote `src/motion/ponts.ts` (variable : profondeur de défilement ; jauge, couleur et nom du pont, flottaison), `startIdle()` (`ponts.ts:57`), influence du pointeur (`pointermove`, vitesse 0,6 à 2), appelé une fois depuis `setup.ts`.
25. Loader : non, décidé (Concept Card, « Théâtre ») ; aucun `#loader` ni `role="status"` dans les pages.
26. Transition « la coque monte » : rideau 0,6 s à l'aller, 0,7 s au retour (`setup.ts`), nom du bateau sur la coque (`.curtain__nom`) ; capture de contrôle à 380 ms : panneau plein, nom en bas à gauche.
27. Intro : `data-intro` sur l'étiquette du hero et sur les h1 de carte, histoire, réservation ; hero de l'accueil jamais caché (titre, photo et CTA peints au premier frame, puis montée d'un cran) : premier frame = composition complète.
28. Épinglages : aucun pin ni scrub (la jauge est un indicateur, pas une animation scrubbée) ; colonne de catégorie de la carte en `position: sticky`.
29. Repli statique : `html:not(.motion)` laisse tout visible (contrôle réduit : 0 élément caché sur 5 pages, `lenis` absent, `motion` absent) ; la flottaison reste tracée, immobile ; la jauge suit le défilement natif.
30. Pas de copie décorative de texte ; jauge et flottaison `aria-hidden="true"`.
31. Une famille d'easing (`ease.*`) ; durées 0,5 à 1,6 s (grands objets plus lents : photo 1,6 s, titre 1,2 s, nom de pont 0,5 s) ; stagger 80 ms (titre), 80 ms lignes (moteur).
32. Deux traitements dans le verbe (plein qui monte, trait qui monte) : `site.css:115`.
33. Survol sous `@media (hover: hover)` (`site.css:138`), mêmes états en `:focus-visible`, `:active` sur `.btn` (`site.css:127`) ; contrôle : `.hero .btn--plein` survolé = `background-size: 100% 100%`.
34. Liens texte soulignés au repos (`.lien`), pied KYW souligné au survol et au focus (`site.css:137`, `143`).
36. Repos : flottaison mesurée 3 296 pixels changés en 1,5 s à 1440×900 (0,25 %, au-dessus du seuil 0,05 % et sous le seuil `settled` de 1 %), boîte (619, 790, 1407, 800) dans la flottaison ; en pause hors écran (`IntersectionObserver`), nul en mouvement réduit.
37. Curseur natif toujours visible, aucune information au survol seulement ; pointeur ignoré au toucher (`isTouch`).
38. Aucun blur, aucun `box-shadow` animé, aucun `will-change`.
39. Réduit (code) : ni Lenis, ni loader, ni intro, ni compteur, ni repos ; transition réduite du moteur (fondu 0,2 s).
40. GL : sans objet, décision écrite (Concept Card) ; aucune ligne `// GL` active, pas de `#gl`.
41. Sans objet (pas de GL).
44. Lien d'évitement premier focalisable (`Base.astro:66`), anneau 2 px dans l'accent de chaque pont (`engine.css:33`, `site.css:113`).
46. Texte réel partout ; chiffres finaux dans le HTML, le compteur ne part de 0 qu'à l'arrivée à l'écran.
47. Cibles : `small` = [] à 320, 390 et 1440 sur les 5 pages ; « Réserver » et « Appeler » à 44 px.
