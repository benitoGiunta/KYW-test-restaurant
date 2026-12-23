# DESIGN.md : La Cittadella Pizzeria, variante awwwards « Les anneaux »

## Brief
- **Sujet** : pizzeria de quartier à Namur (avenue des Combattants 2), pizzas, pâtes, lasagne maison, salades, à emporter et en livraison ; site actuel = gabarit de plateforme de commande (GloriaFood), aucune vraie photo de plat hormis une pizza.
- **Publics** : midi (10 h 30 à 14 h 15), soir (17 h à 22 h 45), habitués qui commandent par téléphone, voisins de Jambes, Saint-Marc, Bouge... qui veulent savoir « est-ce qu'on me livre ? ». Touristes : peu.
- **Métier** : appeler, commander, savoir si la livraison arrive jusqu'à soi, lire la carte (51 pizzas).
- **Ressources** : `donnees.json` (carte de 87 lignes, 3 zones de livraison, horaires), 2 photos exploitables (pizza hero, boîte recadrée). Pas d'e-mail, pas d'avis, pas de nom de pizzaïolo.
- **Contraintes** : statique, `base` /la-cittadella/awwwards/, noindex, pied KYW, pas de backend (tel: et liens externes).
- **Hypothèses** : téléphone du site client en principal (mobile de restaurants.json en second) ; horaires du site client (3 sources divergentes) ; « dès » des prix = prix de départ (libellé « à partir de » des données).

## Trois concepts (test de l'échange : chacun tient-il avec un autre restaurant ?)
| | Idée | Territoire | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|
| A. **Les anneaux** | La pizza est le plan d'une citadelle ; la livraison se lit en trois anneaux autour du four (zones 1, 2, 3). | Lieu (la Citadelle de Namur) + métier (rond, four, livraison) | 4 | 5 | 5 | 1 |
| B. **La boîte** | Tout se passe dans le carton : on ouvre, on lit, on referme (kraft, tampons, rabats). | Matière du métier (emport) | 3 | 4 | 4 | 3 (n'importe quelle pizzeria à emporter) |
| C. **Les deux services** | Deux horloges, midi et soir, mercredi barré : le site change de peau selon l'heure. | Rythme horaire | 3 | 3 | 3 | 3 |

**Choix : A.** Ancre réelle : les trois zones de livraison (minimum 14 €, 22 €, 40 € ; frais 0, 3, 5 €) et le nom « Cittadella » (la petite citadelle) pour une maison de Namur, ville de la Citadelle. Un autre restaurant n'a ni ces zones ni ce nom : le test passe. B donne la 404 possible (non retenu), C est écarté (la donnée horaire est trop incertaine pour porter un concept).

## Concept Card
- **Idée** : tout est un disque centré sur le four ; trois anneaux de remparts disent jusqu'où la maison livre.
- **Métaphore** : la pizza est le plan d'une citadelle, la croûte son rempart, les zones de livraison ses glacis.
- **Signature (et recette)** : le disque aux trois anneaux se trace au scroll, anneau 1 puis 2 puis 3 (stroke-dashoffset scrubbé, `motion.md` « draw SVG »), les pastilles 1, 2, 3 s'allument au passage (phase 2).
- **Émotion (3 premières secondes)** : appétit, puis « ça arrive chez moi » : le nom, la pizza au centre, le numéro à appeler.
- **Verbe** : rayonner (du four vers le quartier).
- **Capture** : le disque plein cadre, pizza au centre, trois anneaux numérotés, « 1 · gratuite dès 14 € ».
- **Ancre** : zones de livraison réelles, avenue des Combattants 2, « Cittadella » = petite citadelle.
- **Théâtre** : loader non (une pizzeria de quartier se consulte en 3 s pour appeler ; le rideau de transition suffit). GL non (SVG et CSS portent des anneaux nets ; aucune matière à shader).

## Le concept tient jusqu'au bout
- Hero : disque, pizza au centre. Zones : anneaux nus, « Le four » au centre. Carte : les catégories sont des « secteurs » (index). Réservation : « La livraison, zone par zone ». Pied : les anneaux coupés en bas à droite. 404 : « Hors zone » (au-delà du troisième anneau).

## Système
- **Palette** (tricolore du logo rond du client : drapeau italien) : `ground #0c2217` vert basilic noir ; `ink #f3efe3` mozzarella ; `muted #a9b8ad` ; `line #2d4b3b` joint de brique de four ; `accent #ef5b3f` tomate (texte sur sombre `#ff7457`, sur clair `#b53119`) ; `curtain #ef5b3f`. Sections claires (`.salle`) en mozzarella pour la carte. Références : drapeau tricolore du logo, pizza Margherita, brique réfractaire.
- **Défaut n° 1 écarté** : fond principal vert noir, pas crème ; la mozzarella ne sert qu'aux sections de lecture longue (carte, réservation). Serif contrasté (Rozha One, Didone épaisse d'affiche, utilisée par choix : lettre de menu italien) assumé et justifié par le nom et le logo à empattements du client.
- **Typo** : Rozha One 400 (display, noms de plats) + Schibsted Grotesk 400 à 700 (corps, UI), 2 fichiers, 2 préchargés. Échelle fluide `--t-mega` (3,1 à 10,25 rem) … `--t-xs`. Display : interlettrage -0,015 à -0,025 em, interligne 0,9 à 1,0, `text-wrap: balance`. Corps 16 à 17 px, UI 13 à 14 px. Prix `tabular-nums`, insécables « 12 € », « 10 h 30 ».
- **Grille** : 12 colonnes (une seule sur téléphone), lignes fortes à gauche (col. 1) et à la col. 7 ; 4 humeurs d'espace `--serre`, `--normal`, `--aere`. Une règle de rayon : tout ce qui se touche est rond (boutons, pastilles, disques) ; cartes et lignes sont droites.
- **Mouvement (planifié, phase 2)** : easing `ease.out|inOut` de l'engine ; verbe rayonner = tracé des anneaux du centre vers l'extérieur, 0,9 s par anneau, décalage 120 ms. Hovers : CTA = remplissage qui s'inverse (fond mozzarella), nav = soulignement tomate, lignes de carte = nom qui passe en tomate et prix qui glisse de 6 px, liens texte = soulignement. Repos : dérive lente des pointillés de l’anneau 3, qui s’arrête après 4,5 s (le pointeur la relance), absente en reduced motion.
- **Composition** (familles, une fois par page) : accueil = poster (nom + disque), statement, données (zones), index (carte), paire asymétrique (compose), pied final. Carte = en-tête + index latéral collant + liste. Mobile 390 : nom sur deux lignes, disque 9 colonnes centré, index de carte en bande à défilement avec `scroll-snap`.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Hero « titre + photo + bouton » : oui à l'origine, changé en nom géant + disque photo cerné d'anneaux. Liste de plats en cartes : changée en index à lignes. Zones de livraison en tableau : changées en anneaux numérotés. Footer en colonnes : changé en arcs coupés.

## Sur-utilisation de la skill (phase 1 ; preuves)
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus. ✔
2. Aucun exemple travaillé de concepts.md (pas de braise qui refroidit, pas de carte en pavage, pas de solde courant). ✔
3. Concept Card au format exact, verbe « rayonner » compris. ✔
4. Concept au pied (`Pied.astro`, arcs), carte (secteurs, `carte.astro`), réservation (`reservation.astro` « zone par zone »), 404 (`404.astro` « Hors zone »). ✔
5. Moment signature : tracé des anneaux au scroll (recette « draw SVG », phase 2) ; markup prêt : `Anneaux.astro` (`pathLength="1"`, classes `anneau--1..3`). ✔ (statique)
6. Palette 6 rôles, références nommées (tokens.css:11 à 21). ✔
7. Défauts à éviter : pas de héros centré sur dégradé, pas de 3 cartes égales (index à lignes), pas de violet, pas de crème + terracotta (fond vert), pas d'acide sur noir (tomate sur vert, justifié par le logo), pas de verre dépoli, pas d'eyebrow sur chaque titre (0 eyebrow). ✔
8. Test de généricité : section ci-dessus. ✔
9. Détails 7 à 8 : sélection tomate (site.css:2), focus dans l'accent (site.css:3-4), favicon aux trois anneaux (`public/favicon.svg`), OG composée depuis le hero (`public/og.png`), pied comme composition finale (`Pied.astro`), 404 dans le concept. ✔
10. Polices : Rozha One + Schibsted Grotesk, 2 fichiers (`public/fonts/`). ✔
11. Échelle fluide unique, `--t-mega` à `--t-xs` (tokens.css:24-30). ✔
12. Display réglé : interlettrage négatif, interligne 0,9 à 1, balance (site.css `.display`, `.hero__titre`). ✔
13. Corps 16 à 17 px, interligne 1,5, UI 13 à 14 px. ✔
14. Typographie française : insécables dans prix et heures (`heure()`, `prix()` de site.ts), apostrophes courbes, « » dans le texte. ✔
15. Grille 12 colonnes, lignes fortes col. 1 et col. 7 ; cadre quatre coins non retenu (les anneaux jouent le rôle de cadre). ✔
16. Famille de section au plus une fois par page. ✔
17. Hero en 3 s : nom, accroche, numéro à appeler, disque (mesure 1440×900 : CTA à top 650 px, h1 à 105 px). ✔
18. Mobile 390 recomposé : nom sur deux lignes, disque 9 colonnes, index en bande `scroll-snap` ; `scrollWidth` = 390 sur les 5 pages. ✔

## Mouvement livré (phase 2)
- Pilote `src/motion/anneaux.ts` : variable p (rayonnement 0 à 1) par disque `[data-rayonne]`. Tracé de chaque anneau par un masque SVG (`.anneau-trace`, `pathLength=1`, dashoffset), car `vector-effect: non-scaling-stroke` fausse un `stroke-dasharray` posé sur l'anneau lui-même (anneaux 1 et 2 hachés en phase 1 du test). Anneau i entre `i × s` et `i × s + d` (intro : 0,9 s par anneau, 120 ms ; scroll : s = 0,3, d = 0,4). Pastilles allumées en fin de tracé ; zones de l'accueil (`.zone.is-lit`) allumées au passage de leur anneau.
- Hero et 404 : tracé dans l'intro de page ; zones : scrubbé (`top 80%` à `center 62%`) ; pied : scrubbé jusqu'à `bottom bottom` (complet en fin de page, mesuré sur réservation et 404).
- Repos : anneau 3 (pointillés) 120 s par tour + pointeur ±9° ; pizza (`.disque__tour`, propriété `rotate`) ±3,5° au pointeur et 2,5° de dérive ; `gsap.ticker` unique, en pause hors écran (ScrollTrigger `onToggle`), rien en mouvement réduit.
- Transition : le disque tomate s'ouvre depuis le point de clic (0,8 s), puis se referme vers le centre (0,8 s). Pas de loader (Concept Card).
- Pastilles en escalier sur un rayon (−90°, −72°, −54°) : sans chevauchement à 390 px.

## Sur-utilisation de la skill (phase 2 ; preuves)
19. Menu mobile : `Header.astro` bouton `aria-expanded`/`aria-controls="menu"`, overlay fixe plein écran (site.css « Menu mobile »), `menu.ts` piège Tab, Échap ferme, focus rendu au bouton. Mesure Playwright 390 : ouvert `aria-expanded=true`, focus « La carte », Tab boucle La carte > Histoire > Réserver > Fermer > La carte, Échap : `false`, focus « Menu ». ✔
20. Engine verbatim (`src/engine/`), `astro.ts`, `transition:persist="curtain"` (Base.astro:72), `transition:animate="none"` sur `<html>` (Base.astro:35) ; pas de `#gl` ni `#cursor` (sans objet). ✔
21. Une horloge : `grep -rn "addEventListener('scroll'\|requestAnimationFrame" src/motion` vide ; repos par `gsap.ticker` (idle.ts, anneaux.ts). ✔
22. Code de page dans `onPage()` avec nettoyage (anneaux.ts, menu.ts : listeners retirés, `disques = []`). ✔
23. Aucune CSS `transform` dans site.css (`grep transform` hors `text-transform` vide) ; `.cta:active` en `scale`, pizza en `rotate`. ✔
24. Module pilote avec `startIdle` et pointeur (idle.ts, anneaux.ts `tick`). ✔
25. Loader : non (Concept Card), aucun composant ni `role="status"`. ✔
26. Transition du concept 0,8 s + 0,85 s (setup.ts). ✔
27. Intro : tracé du disque du hero dans `intro`, code promo `data-intro` ; h1, accroche et photo peints au premier rendu (LCP). Mesure : anneaux tracés et pastilles à 1 à t = 2,5 s. ✔
28. Épinglages : aucun (sans objet). ✔
29. Repli statique : sans `.motion`, anneaux dessinés, pastilles et zones allumées (mesure réduit : dashoffset 0, `zonesEteintes=0`, `cache=0`). ✔
30. Pas de copie décorative de texte. ✔
31. Easing `ease.out`/`ease.inOut` de l'engine et `power3.out` en CSS (cubic-bezier 0.165, 0.84, 0.44, 1) ; stagger menu 60 ms. ✔
32. Trois traitements : aplat qui rayonne du centre (CTA), trait tracé du centre (nav, index de carte), secteur qui s'allume (pastille, nom qui avance, prix qui vient). Liens de texte : trait qui s'épaissit. ✔
33. Tous les `:hover` sous `@media (hover: hover)` (`grep -c ":hover" ` hors media = 0), mêmes états sur `:focus-visible`, transitions coupées mais états gardés en réduit. ✔
34. `.lien` souligné au repos. ✔
36. Repos : anneau 3 tourne au chargement dans le hero (rotate −82,35 à −79,31 en 1 s). À confirmer par `idleMotion` en phase 3.
37. Curseur natif, pas de follower ; rien ne dépend du survol au toucher. ✔
38. Pas de blur, pas de box-shadow animée, pas de `will-change`. ✔
39. Réduit : Lenis coupé par l'engine, pilote non démarré, transition en fondu 0,2 s. À confirmer par `report.json` en phase 3.
40. GL : sans objet, décision écrite (Concept Card). ✔
47. Cibles : « Appeler » et « Menu » 44 px de haut à 390 et 360 (mesure), CTA 48 px. ✔
