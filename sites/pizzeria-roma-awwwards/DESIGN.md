# DESIGN.md : Pizzeria Roma, variante awwwards « La tournée »

## Brief
- Sujet : Pizzeria Roma, Rue Général Michel 23, 5000 Namur, pizzeria familiale depuis début 2003. Livraison et à emporter d'abord, salle ensuite. 45 pizzas (33 cm et maxi 50 cm), pâtes fraîches, salades, ossobuco, desserts.
- Publics : midi (lundi à vendredi, 11 h 30 à 14 h), soir (18 h à 22 h, samedi soir compris), foyers livrés dans 16 quartiers, passants du centre.
- Métier du site : commander (appel au 081 73 49 38), réserver (téléphone ou formulaire de contact du client), consulter la carte et les prix.
- Ressources : 11 photos du client (3 pizzas, 3 plats, planche, 2 salles, camionnettes, logo), aucune équipe, aucun e-mail, aucun avis affiché. Site statique sous `base` /pizzeria-roma/awwwards/.
- Hypothèses : aucun contenu fictif. Rien d'inventé (pas d'avis, d'équipe, d'e-mail, de presse). Parking non affirmé (non confirmé).

## Trois concepts (territoires différents)
| | A. Via XXIII | B. La tournée (retenu) | C. Deux diamètres |
|---|---|---|---|
| Territoire | Lieu et nom : Rome, Colisée, chiffres romains | Métier : la livraison, point de départ et rayon | Matière : la pâte, 33 cm et 50 cm |
| Phrase | Tout est numéroté comme une voie romaine, du 23 | Tout part du 23, Rue Général Michel, et rayonne sur seize quartiers | La carte se lit en deux cercles, le petit et le grand |
| Règle de mise en page | arcades, colonnes numérotées | anneaux concentriques, listes de quartiers, un point de départ | deux colonnes de prix partout |
| Verbe | Bâtir | Rayonner | Partager |
| Voix typo | serif romain | condensée d'enseigne de véhicule | grotesque neutre |
| Palette | travertin, pourpre | blanc carrosserie, bitume, orange de signalisation | pâte, tomate |
| Signature | arc qui se dessine | cadran de tournée, camionnette en orbite | cercle qui grandit de 33 à 50 |
| Ancre | nom Roma, logo Colisée | 16 quartiers (12 dès 2 plats, 4 dès 3 plats), 23 | Margherita 10,00 € / 22,50 € |
| Notes (originalité, adéquation, faisabilité, portabilité) | 2, 3, 4, 4 | 4, 5, 4, 1 | 3, 4, 5, 3 |

Test de l'échange : A tient avec n'importe quelle pizzeria romaine (écarté) ; C avec n'importe quelle pizzeria à deux tailles ; B ne tient qu'avec Roma, ses 16 quartiers et son 23. Choix : B (la livraison est l'histoire réelle de la maison). A fournit un détail (le nom dans la 404 reste Roma 23), C fournit le patron de la carte (deux colonnes de prix, deux ronds 33 et 50).

## Concept Card
- **Idée** : Roma est une adresse qui rayonne. Tout se mesure depuis le n° 23, Rue Général Michel : seize quartiers livrés gratuitement, deux seuils (dès 2 plats, dès 3 plats).
- **Métaphore** : le cadran de tournée, une pizza vue comme un plan : le cercle de la pizza est le rayon de livraison.
- **Signature (et recette)** : le cadran SVG (3 anneaux, 12 + 4 points, graduations) avec la photo de pizza au centre et le badge 23 ; en phase 2 la camionnette (point orange) orbite lentement (rotation GSAP sur l'horloge unique, `motion.md` idle), anneaux et points se tracent au scroll (stroke draw), compteurs 12 et 4.
- **Émotion (3 premières secondes)** : « ça arrive chez moi ». Nom, cuisine, bouton d'appel et cadran dans le premier écran.
- **Verbe** : rayonner (depuis le 23 vers l'extérieur : les éléments partent du centre, vitesse sortante ease.out).
- **Capture** : le hero, ROMA en 22 rem à gauche, le cadran à droite, la camionnette sur l'anneau.
- **Ancre** : seize quartiers et deux seuils (site actuel, page Livraison) ; 23 Rue Général Michel ; début 2003.
- **Théâtre** : loader non (une livraison ne se fait pas attendre, le LCP est du texte) ; GL non (SVG et DOM suffisent, le cadran est vectoriel).

## Système
- **Palette** (références : camionnettes blanches photo 03, logo noir du Colisée photo 01, orange des boutons de l'ancien site) :
  `ground` #ECEBE6 (blanc de carrosserie), `ink` #17181B (bitume), `muted` #55585A, `line` ink à 22 %, `accent` #E5441A (aplats, graphiques) et `accent-text` #B3300F (texte, AA sur le jour), `curtain` #17181B. Ton bitume (sections sombres) : #17181B / #ECEBE6 / #A7AAA7 / accent #FF6A3D.
- **Typo** : Big Shoulders 800, capitales, display (enseigne de véhicule, condensée) ; Host Grotesk 400 et 600, corps et UI. Échelle fluide `--t-mega` (6,5 à 22 rem) `--t-xl` `--t-l` `--t-m` `--t-body` `--t-s` `--t-xs`. Interlettrage : mega -0,012 em, xl -0,008 em, l 0 ; interligne 0,82 à 0,92 ; `text-wrap: balance`. Corps 16 à 18 px, interligne 1,5. Prix `tabular-nums`, espaces insécables « 10,00 € », « 11 h 30 ».
- **Grille** : 12 colonnes (une colonne sur mobile, cadran en 10 colonnes centrées), lignes fortes : le filet de 1,5 px en tête de chaque liste et le centre du cadran. Rayon : 0 partout, sauf le cercle (cadran, ronds 33/50).
- **Espacements** : serré (index, listes), normal (blocs), large (statement, chiffres, pied).
- **Mouvement (à réaliser en phase 2)** : ease.out sortant (verbe rayonner), ease.inOut pour le rideau ; durées du tableau Timing. Rôles de hover : CTA = aplat qui s'inverse (couleur de fond), nav = soulignement qui se trace, lignes de carte = décalage de l'aperçu (curseur, phase 2), liens texte = soulignement permanent + couleur. Repos : la camionnette orbite (20 s par tour), immobile sous reduced motion.
- **Plan de composition** : accueil = poster (hero, texte + cadran), statement, média plein cadre (camionnettes), paire asymétrique (tournée : texte + cadran, ton bitume), index (aperçu de carte, deux colonnes de prix) avec paire de photos décalées, données (4 chiffres), pied final. Carte = index par rubrique (liste), photos décalées, chips d'ancrage. Histoire = texte + chronologie, paire de photos, valeurs. Réservation = trois blocs, média plein cadre. 404 = « Hors tournée », cadran sans photo.
- **Mobile 390** : titre 6,5 rem, boutons pleins en 100 % de largeur, cadran en 10 colonnes sous le texte, listes de quartiers en 2 colonnes, prix en colonnes de 4,6 rem, photos qui se chevauchent.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Hero générique (photo plein écran + titre centré) : non, remplacé par le cadran. Grille de plats en cartes : non, index à deux colonnes de prix. Témoignages : aucun (aucun avis disponible). Page livraison générique : remplacée par la tournée du cadran. Pied : refait autour du « 23 ».

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts (ci-dessus).
2. Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni gril, ni cadre, ni solde courant, ni phrase unique) : le concept est un cadran de livraison, voir Concept Card.
3. Concept Card au format exact, verbe « rayonner » compris : ci-dessus.
4. Concept présent au pied (`Footer.astro` : « 23 » géant, `.pied__geant`), à la carte (`.index-tete` ronds 33/50, `carte.astro`), à la réservation (bloc Livraison, quartiers), à la 404 (`404.astro` « Hors tournée », cadran).
5. Moment signature et recette : le cadran (`Cadran.astro`), recette idle + stroke draw (`motion.md`), prévu phase 2.
6. Palette de 6 rôles : `tokens.css:8-15`, références nommées au-dessus.
7. Aucun des 8 « defaults to avoid » : pas de crème/serif/terracotta (blanc froid + condensée + orange signalisation, voir tokens.css:1-3), pas d'acide sur noir (le ton bitume porte un orange chaud, justifié par l'ancien site du client), ni dégradé violet, ni verre dépoli, pas d'eyebrow sur chaque titre (un seul, « Pizzeria », qui fait partie du nom), pas de 01/02/03, ni Inter/Fraunces/Instrument Serif/Playfair.
8. Test de généricité : § Système.
9. Détails 7 à 8 : sélection `::selection` (engine.css), focus dans l'accent (`:focus-visible` engine.css), favicon de l'identité (`public/favicon.svg` : le cadran), OG composée (`public/og.png` : capture du hero 1200x630), pied en composition finale (Footer.astro), 404 dans le concept (404.astro).
10. Polices : Big Shoulders 800 + Host Grotesk 400 et 600, 3 fichiers (`public/fonts/`), 2 préchargées (`Base.astro`).
11. Échelle fluide unique : `tokens.css` `--t-*`, plus grand saut mega 22 rem / corps 1 rem.
12. Display réglé : `site.css` `.display--mega|xl|l` (interlettrage, interligne, balance).
13. Corps 16 à 18 px, interligne 1,5 ; UI 12 à 14 px (`--t-xs`, `--t-s`) ; contraste du texte accent via `--c-accent-text`.
14. Typographie française : apostrophes ’, insécables `eur()` dans site.ts, « Commander au&nbsp; », guillemets absents, aucun tiret long (grep sur `src/` : 0).
15. Grille 12 colonnes, filets forts à 1,5 px, rayon 0 sauf cercle (justifié) : `site.css` `.grid`, `.index`, `.chrono`.
16. Famille de section au plus une fois par page : accueil = poster, statement, média plein cadre, paire (tournée), index (aperçu), données, pied ; carte = index par rubrique (une famille répétée par nature de contenu, justifié), histoire et réservation distinctes.
17. Hero en 3 s : capture 1200x630 (`public/og.png`) montre nom, cuisine, bouton d'appel, cadran ; mesures h1, CTA, cadran à 4 largeurs sans chevauchement (journal `.logs/roma-mesure2.log`).
18. Mobile 390 recomposé : planche `roma-home-390` lue (type, boutons, cadran, listes en 2 colonnes) ; `ovx` = 0 aux 4 largeurs sur les 4 pages ; `site.css` bloc `@media (max-width: 640px)`.

### Phase 2 (mouvement, interactions), preuves
Décisions : pas de loader ni de GL (inchangé, Concept Card). Repos : la camionnette orbite (18 degrés par seconde, un tour en 20 s) et allume au passage les quartiers qu'elle dessert. Mouvement réduit : cadran immobile, tout visible.
19. [x] Menu mobile (moins de 641 px) : `Header.astro` bouton « Menu » `aria-expanded` + `<dialog id="menu-plein">` plein écran (largeur 390 mesurée), Tab bouclé (`setup.ts` `touche`, 9 sur 9 dans le dialog), Échap ferme, focus rendu au bouton, `aria-expanded` revenu à false ; fermé au clic sur un lien avant la navigation (journal `.logs/roma-aw2-check.log`, ligne « menu »).
20. [x] Engine inchangé (copie phase 1), `engine/astro.ts`, `transition:persist="curtain"` (`Base.astro`), `transition:animate="none"` sur `<html>` ; pas de `#gl` ni `#cursor` (aucun GL, pas de suiveur).
21. [x] Une horloge : `gsap.ticker` (`idle.ts`, `tournee.ts`), aucun `addEventListener('scroll')` ni `requestAnimationFrame` dans `src/motion/` (grep : 0).
22. [x] Code de page dans `onPage()` avec nettoyage (`tournee.ts`, `setup.ts` menu et compteurs).
23. [x] Aucune CSS `transform` sur élément GSAP : rideau et menu animés en `clip-path`, points et camion en `scale` GSAP, orbite en propriété `rotate` écrite par le ticker (pas de GSAP dessus), `.cadran__centre`/`.cadran__numero` en `translate` individuel.
24. [x] Module pilote `src/motion/tournee.ts` (angle de la camionnette : horloge + vitesse de défilement + pointeur ±12 degrés) avec `startIdle()` (`idle.ts`), appelé une fois depuis `setup.ts`.
25. [x] Loader décidé : aucun (Concept Card, LCP texte).
26. [x] Transition du concept : disque bitume qui rayonne depuis le point de clic (0,8 s) puis se resserre sur le « 23 » de l'en-tête (0,8 s) ; au clavier, depuis le centre (`setup.ts` `transition`). Navigation mesurée 1,7 s aller-retour compris.
27. [x] Intro `data-intro` : « Pizzeria » fondu, ROMA en `chars`, accroche en lignes, actions et horaires, puis dessin du cadran du centre vers l'extérieur (anneaux, graduations en balayage, 12 puis 4 points, camion) ; capture `roma-aw2-hero.png` (scratchpad) : premier frame stabilisé complet.
28. [x] Aucun épinglage (décision : le cadran se dessine à l'entrée, sans scrub).
29. [x] Repli statique : sans `.motion`, le cadran est dessiné, camion à 255 degrés, textes visibles (`reduced` : 0 élément texte caché sur 5 pages).
30. [x] Copies décoratives : `23` géant du pied et du cadran `aria-hidden` ; aucun titre dupliqué.
31. [x] Easing de l'engine (`ease.out` sortant, `ease.inOut` rideau et menu), staggers 60 à 120 ms (cadran), 6 ms graduations (balayage d'aiguille, 96 traits), durées du tableau Timing.
32. [x] Trois traitements dans le verbe « rayonner » : aplat qui rayonne en disque depuis le pointeur (CTA, puces : `site.css` `@property --r`), soulignement qui se trace (nav), trait qui s'épaissit (liens texte) ; lignes de carte : point de camionnette + décalage du nom.
33. [x] Survols sous `@media (hover: hover)`, mêmes états sur `:focus-visible` (bloc Phase 2 de `site.css`), états de couleur gardés en mouvement réduit.
34. [x] Liens texte `.lien` soulignés au repos.
35. [ ] Phase 3 (`report.json`).
36. [ ] Phase 3 : `idleMotion` attendu true (orbite mesurée 50,9 puis 77,9 degrés en 1,5 s).
37. [x] Curseur natif, aucun suiveur ; rien ne dépend du survol au toucher (les quartiers restent lisibles sans l'allumage).
38. [x] Ni blur animé, ni `box-shadow`, ni `will-change`.
39. [x] Réduit : Lenis coupé par l'engine, pas de GL, pas de scrub, pas de loader ; `idle` à zéro, aucune rotation (`rot=-` sur 5 pages).
40. [x] GL sans objet, décision écrite (Concept Card).
41. Sans objet.
44. [x] Lien d'évitement en premier (`Base.astro`), focus `:focus-visible` dans l'accent (engine.css) et aplat plein sur boutons au focus.
45. [ ] Phase 3 (contraste mesuré).
46. [x] Texte réel partout, cadran décoratif `aria-hidden`.
47. [x] En-tête mobile : appel et « Menu » à 44 px de haut (mesure « hdr » du journal) ; CTA `btn--grand` 52 px.
