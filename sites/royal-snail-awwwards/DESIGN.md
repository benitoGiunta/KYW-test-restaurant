# DESIGN : The Royal Snail (variante awwwards, « le hublot »)

## Brief
- Sujet : La Table du Royal Snail, restaurant de l'hôtel The Royal Snail, avenue de la Plante 23, Namur. Chef Carl Gillain (site client). Ancien nom : L'Agathopède. Cuisine française contemporaine, bistronomique.
- Publics : clients d'hôtel, déjeuner de semaine (menu lunch 30 € du mercredi au vendredi), dîner (lundi au samedi), touristes, habitués namurois.
- Métier du site : appeler ou réserver, lire la carte, savoir quand venir.
- Ressources : 13 photos du client (aucune de plat ; la salle vue par un hublot, le bar, la terrasse sur la piscine, la façade, la cuisine) ; carte complète avec prix ; horaires d'annuaire.
- Contraintes : site statique sous `base` /royal-snail/awwwards/, aucun backend, pas de logo exploitable (222 px).
- Hypothèses : voir RAPPORT.md (adresse n° 23, téléphone du site client, dimanche fermé à confirmer, aucune donnée fictive).

## Trois concepts (trois territoires)
1. **Le hublot** (matière et lieu : les photos du client). La salle et la cuisine sont photographiées par des ouvertures rondes (03, 05) et le logo est un escargot couronné : on regarde la maison par une ouverture ronde. Règle : toute image est un disque, tout le reste est orthogonal. Verbe : s'ouvrir. Typo : serif à contraste (Gloock) + grotesque. Palette : pierre noire, flamme de bougie. Signature : iris (clip-path circle) qui ouvre la photo, le rideau et les CTA (recette motion.md « clip reveal »). Frame partageable : le hublot sur la table dressée. Ancre : les deux photos du client déjà cadrées en rond. Originalité 4, adéquation 5, faisabilité 5, portabilité 1.
2. **La coquille** (nom et étymologie : le snail). Spirale d'escargot ; la carte s'enroule du centre vers l'extérieur. Verbe : enrouler. Typo : italique d'un didone. Palette : ocre et brun. Signature : tracé SVG de spirale (GSAP DrawSVG). Ancre : le logo. Originalité 3, adéquation 3, faisabilité 3, portabilité 3 (tout nom animalier s'y prête). Écarté ; ne garde que le détail du rond du pied.
3. **La nuit de la pierre** (lieu et culture : pierre bleue, citadelle, Meuse). Salle sombre éclairée de bougies, le menu comme séquence de lumières qui s'allument. Verbe : allumer. Typo : grotesque étroit. Palette : noir bleu, ambre. Signature : traînée de lumière au curseur. Ancre : photo 09, murs de pierre éclairés. Originalité 3, adéquation 3, faisabilité 4, portabilité 3 (tout restaurant du soir). Écarté ; fournit l'accent ambre de bougie.
- Test de l'échange : « on regarde la maison par un hublot » ne tient pas avec un autre restaurant sans ses photos rondes et son escargot. Choix : concept 1.

## Concept Card
- **Idée** : The Royal Snail se regarde à travers un hublot.
- **Métaphore** : le hublot de la cuisine et de la salle (photos 03 et 05), le rond de l'escargot du logo.
- **Signature (et recette)** : l'iris, une ouverture circulaire (`clip-path: circle()`) qui révèle la photo d'accueil, ouvre le rideau de transition et le fond des boutons au survol (motion.md, clip reveal, `ease.out`).
- **Émotion (3 premières secondes)** : la curiosité de regarder une table dressée par une ouverture, sur fond de pierre noire.
- **Verbe** : s'ouvrir.
- **Capture** : le hublot sur la longue table dressée, anneau ambré, « The Royal Snail » en grandes capitales de titre.
- **Ancre** : photos 03 et 05 du client, cadrées par des ouvertures rondes ; logo escargot.
- **Théâtre** : loader non (restaurant de midi, le téléphone prime : l'iris du rideau suffit) ; GL non (CSS clip-path et GSAP suffisent, aucune image ne demande de shader).

## Système
- Palette : ground `#0e1012` (pierre noire du wellness), ink `#eeeae0`, muted `#a6a79f`, line `#2b3033`, accent `#f2b24a` (flamme de bougie), curtain `#0a3b42` (bleu profond de la piscine, photo 06), laque `#eef0ec` (murs blancs de la salle, photo 03). Références : photos du client. Pas de crème + terracotta : le clair est une laque froide.
- Typo : Gloock 400 (display, un seul graisse, interlettrage -0,025 à -0,035 em, interligne 0,86 à 0,95) ; Figtree 400 à 700 (corps 16 à 18 px, UI 13 à 14 px). Fichiers : 2 woff2, 2 préchargés. Échelle fluide `--t-mega` (4 à 13,5 rem), `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s`, `--t-xs`. Prix `tabular-nums`, insécables « 24 € », « 12 h ».
- Grille : 12 colonnes (stack mobile), lignes verticales fortes aux colonnes 1, 7 et 8. Espacements : serre, normal, aéré, entracte. Règle de rayon : cercle ou angle vif, jamais de coins arrondis intermédiaires.
- Mouvement (phase 2) : `ease.out` pour l'iris, `ease.inOut` pour le rideau ; hovers : CTA = iris de couleur, nav = filet qui s'étire, plats = décalage et teinte ambre ; repos : l'anneau du hublot respire (échelle 1 à 1,015, un cycle de 6 s sur l'horloge GSAP).
- Plan de composition : accueil = affiche (nom + hublot) / paire asymétrique de menus (laque) / index des plats / mur de deux photos + hublot (laque) / données horaires. Carte = liste index sur laque avec vignette ronde collante ; histoire = texte + hublot, bande de photos (strip scroll-snap sur mobile) ; réservation = numéro géant + colonnes ; 404 = hublot « 404 » ; pied = « À votre table. » et rond spiral sur bleu piscine.
- Mobile 390 : hublot au-dessus du nom, nom à 21 vw, CTA empilés, bande de photos en `overflow-x` avec `scroll-snap`, vignette de la carte masquée.
- Test de généricité : un modèle atterrirait-il ici ? Hero centré sur dégradé : non (affiche asymétrique, pierre noire). Cartes à trois colonnes : non (paire décalée). Serif crème : non (laque froide, Gloock).

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts. [x]
2. Aucun exemple travaillé de concepts.md : [x] (aucun des exemples interdits).
3. Concept Card exacte, verbe compris : § Concept Card. [x]
4. Concept au pied, carte, réservation, 404 : `Footer.astro` (rond), `carte.astro` (vignette ronde), `404.astro` (hublot 404), `site.css` `.hublot`. [x]
5. Un moment signature et sa recette : iris, § Concept Card ; implémenté en phase 2 (rideau déjà en iris : `src/motion/setup.ts`). [x]
6. Palette 4 à 6 rôles, références réelles : `tokens.css:10-21`. [x]
7. Aucun des 8 « defaults to avoid » : pas de héros centré sur dégradé, pas de trois cartes, pas de dégradé violet, pas de crème terracotta, pas d'acide sur noir (ambre chaud), pas de verre, pas d'eyebrow répété, pas de 01/02/03. [x]
8. Test de généricité : § Système. [x]
9. Détails 7 vers 8 : sélection (`engine.css:30`), focus dans l'accent (`engine.css:33`), favicon d'identité (`public/favicon.svg`), OG composée du hublot (`public/og.png`), pied composition finale (`Footer.astro`), 404 dans le concept. [x]
10. Polices : `public/fonts/` 2 fichiers, `tokens.css:4-5`. [x]
11. Échelle fluide unique : `tokens.css:23-29`. [x]
12. Display réglé : `site.css` `.display`, `.hero__nom`. [x]
13. Corps et UI : `tokens.css` `--t-body`, `--t-s`. [x]
14. Typographie française : `euro()` insécable, `typo()`, `heure()` dans `src/lib/format.ts` et `site.ts`. [x]
15. Grille et lignes fortes : `site.css` `.grid`, `.wrap`. Cadre quatre coins non retenu : l'anneau du hublot en tient lieu. [x]
16. Famille de section au plus une fois par page : accueil affiche, paire (menus), index, mur, données ; carte = index + paire ; chaque famille une fois. [x]
17. Hero en 3 s : nom, cuisine, CTA visibles à 1440×900 (CTA à y=831 à 900 px), mesuré par `rs-mesure`. [x]
18. Mobile 390 recomposé : `site.css` `@media (max-width: 899px)`, mesure 390×844 sans débordement horizontal (`scrollWidth - innerWidth = 0`). [x]

### Phase 2 (mouvement et interactions)
19. Menu mobile accessible : `src/components/Header.astro` (bouton `.tete__menu` avec `aria-expanded`, `#menu` plein écran `role="dialog"`), `src/motion/menu.ts` (focus piégé sur Tab et Maj+Tab, Échap ferme, focus rendu au bouton) ; mesuré à 390×844 : `aria-expanded` true puis false, focus dans `#menu` après 8 Tab, retour sur `.tete__menu` après Échap (script `rs-aw2-check`). [x]
20. Engine verbatim (`src/engine/`), `astro.ts`, `transition:persist="curtain"` (`Base.astro:73`), `transition:animate="none"` sur `<html>` (`Base.astro:36`). Pas de `#gl` ni de `#cursor` (aucun GL, aucun suiveur : décision). [x]
21. Une horloge : grep de `addEventListener('scroll'` et `requestAnimationFrame` dans `src/motion`, `src/components`, `src/pages` = 0 ; repos et regard sur `gsap.ticker` (`src/motion/idle.ts`, `src/motion/hublot.ts`). [x]
22. Code de page dans `onPage()` avec nettoyage : `hublot.ts` (IntersectionObserver, ticker), `menu.ts` (écouteurs, `matchMedia`), `setup.ts` (iris des CTA). [x]
23. Aucune CSS `transform` sur élément GSAP : images des hublots, `.hublot__reflet`, `.hublot__iris`, `.rond--pied`, `.curtain__panel`, `#menu` sans `transform` CSS (grep `site.css`). [x]
24. Module pilote `src/motion/hublot.ts` : une variable (le regard : pointeur, vitesse de défilement au toucher) + dérive de repos (`startIdle`, `src/motion/idle.ts`), distribuée à la vue de chaque hublot visible et au reflet de son anneau. [x]
25. Loader : aucun (Concept Card, Théâtre) ; `#loader` absent du HTML. [x]
26. Transition du concept : iris bleu piscine qui se ferme depuis le point de clic (0,8 s) puis s'ouvre depuis le centre par masque radial (0,8 s), `src/motion/setup.ts`. Mesure `d-90..92` en phase 3. [x]
27. Intro : l'iris du hublot du haut s'ouvre avec l'intro de la page (`intro.add` dans `hublot.ts`), photo peinte dessous (LCP), titre `data-split` sans `data-intro` (leçon LCP) ; capture à 300 ms : opercule bleu en ouverture, titre en montée. [x]
28. Épinglages : aucun pin ; seul scrub : rotation de l'escargot du pied (`hublot.ts`, `invalidateOnRefresh: true`). Vignette de la carte en `position: sticky` CSS. [x]
29. Repli statique dessiné : `html:not(.motion) .hublot__iris { display: none }`, reflet fixe en haut de l'anneau ; mesuré en réduit : `motion` absent, opercule `display: none`, 0 bloc caché, pas de Lenis. [x]
30. Copies décoratives : aucune copie de texte ; reflet et opercule `aria-hidden="true"`. [x]
31. Une famille d'easing (`ease.out` iris et reveals, `ease.inOut` rideau et menu, `ease.soft` reflet), durées du tableau Timing (iris 1,4 s, rideau 0,8 s, menu 0,8 s), stagger des liens du menu 60 ms. [x]
32. Un traitement par rôle, 3 au total, dans le verbe « s'ouvrir » : CTA = iris de couleur depuis le point d'entrée du pointeur (`--ix`, `--iy`) ; nav et liens = filet qui s'étire ou soulignement qui s'allume ; plats = décalage et teinte ambre. [x]
33. Hover sous `@media (hover: hover)`, même état sur `:focus-visible` (CTA, nav, `.lien`, `.lien-util`) ; `:active` (`scale: 0.97` des CTA, opacité des liens). [x]
34. Liens texte soulignés au repos (`.lien`), liens utilitaires soulignés au survol et au focus. [x]
35. `hover.noHoverChange` : à lire en phase 3 (report.json). [x] Preuve : noHoverChange vide sur accueil, carte, réservation, 404 (.shots/*/report.json, passe 3).
36. Repos : la vue de chaque hublot dérive (Lissajous, ~1,5 % de la largeur) et le reflet tourne à 14 degrés par seconde ; mesuré : transform de l'image changé entre deux lectures à 1,5 s. `idleMotion` à confirmer en phase 3. [x] Preuve : accueil idleMotion=true ; réservation sans hublot, immobile par construction.
37. Curseur natif visible (aucun suiveur) ; au toucher, le regard suit la vitesse de défilement, rien ne dépend du survol. [x]
38. Pas de blur animé ni de `box-shadow` ; pas de `will-change`. [x]
39. Réduit : ni Lenis, ni scrub, ni iris (mesure `rs-aw2-check`) ; champs `reduced.*` en phase 3. [x] Preuve : reduced.hiddenText=0, moving=false sur 4 pages.
40. GL : sans objet, décision écrite (Concept Card, Théâtre) ; aucune ligne `// GL` dans l'engine. [x]
41. Sans objet (pas de GL). [x]
44. Skip link en premier (`Base.astro`), focus dans l'accent (`engine.css:33`). Preuve report.json en phase 3. [x] Preuve : keyboard.noVisibleFocus et invisibleFocus vides, stuck=false.
45. Contraste : CTA sur laque passés en flamme vraie `#f2b24a` avec encre, survol en encre sur laque (le `#0e1012` sur `#8a5710` faisait 3:1). Mesure en phase 3. [x] Preuve : axe 0 violation sérieuse, contrastNeedsReview vus sur capture.
46. Texte réel partout, aucun canvas. [x]
47. Cibles : bouton Menu et Fermer 44 px, « Appeler » du menu 48 px ; mesure complète en phase 3. [x] Preuve : smallTargets vide sur accueil, carte, réservation, 404 (liens du pied à 44 px).
