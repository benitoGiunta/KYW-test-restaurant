# DESIGN : Les Coulisses (variante awwwards)

## Brief
- Sujet : Les Coulisses, restaurant de cuisine française de saison, ouvert depuis 2010, Rue Emile Lessire 1, 5150 Floreffe (le slug dit Namur : ancien lieu). Ouvert du mardi au samedi, 12 h à 13 h 30 et 18 h 30 à 21 h 30.
- Publics : midi (lunch, plat du jour), soir (carte, couples, groupes), habitués, touristes de passage ; métier : réserver (téléphone, Resto.be), venir (adresse, parking), lire la carte.
- Ressources : 11 photos de 226 à 760 px (salle, terrasse, ardoise), probablement de l'ancien local ; aucune photo de plat ; pas d'équipe ; pas d'avis cités.
- Contraintes : site statique Astro sous `base` /coulisses-de-namur/awwwards/, pas de backend, noindex.
- Hypothèses : voir en-tête de `src/data/site.ts`.

## Trois concepts
| | A. La conduite (nom + métier) | B. Le judas (lieu) | C. Le tarif horaire (formel) |
|---|---|---|---|
| Idée | Le site est la feuille de conduite d'un service : le régisseur donne les tops, la salle répond | Tout se voit par une fente entre deux pans de velours | Une seule colonne d'heures sur laquelle tout s'accroche |
| Territoires | nom (coulisses), métier (service), lieu (salle) | lieu, nom | formel |
| Règle de mise en page | lignes fines de ruban de régie, colonne de repères à gauche, rangées horaires | pages coupées en bandes verticales | tout en liste |
| Verbe | donner le top | épier | cadencer |
| Palette | envers du décor brun noir, velours bordeaux, voyant rouge | idem | papier |
| Signature | le voyant de régie passe de l'attente au « go » ; le rideau tombe au pied | fente de lumière | grille d'horaires |
| Ancre | « Les Coulisses » et le Menu des Artistes, deux services par jour | nom | horaires |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 4 / 2 | 3 / 3 / 3 / 3 | 2 / 3 / 5 / 4 |

Test de l'échange : avec un autre restaurant, « feuille de conduite » ne tient pas (il faut un nom qui dit le théâtre). Choix : A (total le plus haut, portabilité la plus basse). B ne fournit que le détail du judas (photo du hero en vignette) ; C fournit la rangée horaire de l'accueil.

## Concept Card
- Idée : la page est la feuille de conduite d'un service de restaurant.
- Métaphore : les coulisses d'un théâtre, où un régisseur donne les tops (veille, go) pendant que la salle se prépare.
- Signature (et recette) : le voyant de régie, un point rouge dans l'en-tête, la rangée « À l'appel » et le bouton Réserver ; phase 2 : il passe de veille à « go » à l'entrée de page (motion.md, tween d'échelle et de halo) ; le pied est « Rideau » en velours.
- Émotion (3 premières secondes) : l'attente juste avant le lever de rideau.
- Verbe : donner le top.
- Capture : le mot « Les Coulisses » en grand sur fond brun noir, le voyant rouge au-dessus.
- Ancre : le nom du restaurant, le Menu des Artistes, deux services quotidiens (midi, soir).
- Théâtre : loader non (la feuille est lisible tout de suite, le premier frame est le nom) ; GL non (photos de 226 à 760 px, un plan GL les montrerait floues ; la matière est typographique).

## Système
- Palette : ground `#150f0e` (envers du décor), ink `#efe6d8` (papier de feuille de conduite), muted `#aa9c8e`, line `rgb(239 230 216 / .2)` (ruban de régie), accent `#e8452e` (voyant de régie), curtain `#4a0f1b` (velours, repris du bordeaux du site actuel). Références : cue light de régie, velours de rideau de scène, gélatines rouge et ambre visibles sur les photos de la salle.
- Défauts évités : pas de crème avec terracotta (fond sombre, l'ink crème sert de papier), pas d'acide sur noir, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow sur chaque titre, pas de 01/02/03.
- Typo : Melodrama (display, serif contrasté de style affiche, 500 et 700) et Hanken Grotesk (corps et interface, 400 et 600), latin seul, 4 fichiers, 2 préchargés. Échelle fluide `--t-hero`, `--t-mega`, `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s`, `--t-xs` ; display interlettrage -0,035em, interligne 0,9 ; corps 16 à 18 px, interligne 1,6, mesure 62 car. ; prix `tabular-nums`, insécables.
- Grille : 12 colonnes (2 au téléphone pour les piles), deux lignes fortes (marge gauche, filets horizontaux), humeurs d'espacement `--serre`, `--normal`, `--aere`. Rayon 0. Cadre quatre coins : croix de repérage de scène rouges aux angles du hero.
- Mouvement (phase 2) : `ease.out` pour les entrées, `ease.inOut` pour la transition de rideau ; verbe : donner le top. Hover : CTA = inversion papier/accent ; nav = accent ; plats = décalage de 0,8 rem et accent ; liens texte = soulignement. Repos : le voyant respire (halo), seul objet mobile au repos.
- Plan de composition (accueil) : affiche (nom géant + photo en vignette), index horaire, index de plats, bande de photos (filmstrip, vraie séquence de salle), velours (statement), appel final (mot géant), pied « Rideau ». Carte : liste index par catégorie. Histoire : texte + paire asymétrique + grille pratique. Réservation : trois CTA + horaires + adresse. Mobile 390 : piles, bande défilante avec scroll-snap, mot du hero sur une ligne.
- Test de généricité : un hero centré avec photo plein cadre atterrirait ici : remplacé par un titre pleine largeur et une photo de 440 px (taille native). Un « à propos » en trois colonnes : remplacé par une paire décalée et une liste pratique.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts.
2. [x] Aucun exemple travaillé de concepts.md.
3. [x] Concept Card au format exact, verbe « donner le top ».
4. [x] Concept au pied (« Rideau », `Footer.astro`), à la carte (`carte.astro`), à la réservation (voyant « Appeler », `reservation.astro`) et à la 404 (« Hors scène », `404.astro`).
5. [x] Moment signature : `.voyant` dans `site.css` ; recette de mouvement en phase 2.
6. [x] Palette de 6 rôles, références réelles : § Système.
7. [x] Aucun des 8 défauts.
8. [x] Test de généricité : § Système.
9. [ ] Détails 7 vers 8 : sélection (`::selection` engine.css), focus accent, favicon `public/favicon.svg`, OG `public/og.png`, pied composé, 404 dans le concept : faits ; à vérifier en phase 3.
10. [x] Polices dans `public/fonts/`, `@font-face` dans `tokens.css`.
11. [x] Échelle fluide unique dans `tokens.css`.
12. [x] Display réglé : interlettrage -0,035em, interligne 0,9, `text-wrap: balance`.
13. [x] Corps et UI : 16 à 18 px, UI 13 à 14 px.
14. [x] Typographie française : insécables dans `prix()`, apostrophes courbes.
15. [x] Grille 12 colonnes, filets, repères en croix aux angles du hero.
16. [x] Une famille de section au plus une fois par page.
17. [x] Hero en 3 s : CTA bas à 681 px à 1280x720 (mesure Playwright).
18. [x] Mobile 390 : h1 sur une ligne (16 à 374 px), piles, bande en `overflow-x` + `scroll-snap`.

## Mouvement livré (phase 2)
- Module pilote `src/motion/conduite.ts` : une variable `go` (0 veille, 1 top) distribuée à tous les voyants (en-tête, hero, réservation, 404, rideau) par `--go`, `--halo`, `--lum`. Entrées : intro de page (veille puis top avec éclat), pied « Rideau » (retour en veille), main du visiteur sur un bouton de réservation (pointeur ou focus : le halo s'emballe), repos (`src/motion/idle.ts`, le halo respire, phase décalée par le pointeur ; au toucher, vitesse de défilement).
- Transition : le rideau de velours plissé tombe (0,8 s, `ease.inOut`), le voyant passe en veille, la destination du lien s'affiche (« Top · La carte »), le top est donné, le rideau se relève (0,9 s).
- Pied : le velours descend (clip-path, 1,1 s) quand le pied entre dans l'écran ; page courte : après l'intro.
- Hovers, trois traitements : (1) boutons et cartes de réservation, le papier monte depuis le bas (rampe qui s'allume) ; (2) nav, trait rouge qui se dessine (page courante marquée), liens texte soulignés au repos, le trait monte en bande rouge ; (3) lignes de plats et mot « Réserver » géant, la ligne appelée avance d'un pas et passe au rouge. Marque : utilitaire, couleur seule.
- Pas de loader (décision phase 1), pas de GL, pas de curseur suiveur (curseur natif, rien ne dépend du survol), pas de `data-magnetic` (le verbe n'est pas l'attraction).

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : `Header.astro` (bouton `aria-expanded`, `aria-controls`), `motion/menu.ts` (panneau plein écran, Tab piégé, Échap, focus rendu, `inert` sur le reste). Mesure Playwright 390 : nav 390x844, Tab « La carte > … > Fermer > La carte », Échap rend le focus à `.menu-btn`.
20. [x] Engine verbatim, `engine/astro.ts`, `transition:persist` sur `#curtain` (`Base.astro`) ; `#gl` et `#cursor` sans objet (ni GL ni suiveur) ; `transition:animate="none"` sur `<html>`.
21. [x] Une horloge : `grep requestAnimationFrame|addEventListener('scroll') src/motion` = 0 ; tout par `gsap.ticker`.
22. [x] Code de page dans `onPage()` avec nettoyage (`conduite.ts`, `menu.ts`).
23. [x] Aucune CSS `transform` sur élément GSAP : survols en `translate`/`scale`/`background-size` sur des éléments non animés par GSAP ; voyants pilotés par variables CSS.
24. [x] Module pilote avec `startIdle` (`idle.ts`) et pointeur (phase du halo, main sur les boutons de réservation). Mesure : `--halo` 1,118 puis 1,505 à 0,7 s d'écart sans interaction.
25. [x] Loader : aucun, décision écrite (Concept Card) ; pas de `#loader` ni de `role="status"`.
26. [x] Transition du concept : 0,8 s à l'aller, 0,25 + 0,9 s au retour (`conduite.ts`, `setTransition`).
27. [x] Intros `data-intro` toujours avec `data-split` ou `data-reveal` (grep `data-intro>` seul = 0) ; le top du voyant à 0,45 s.
28. [x] Épinglages : aucun ; scrub : aucun.
29. [x] Repli statique : sans JS ou en réduit, voyants en état « go » fixe (`site.css`, valeurs par défaut des variables), pied sans clip.
30. [x] Copies décoratives : « Rideau » (`aria-hidden`), rideau de transition `aria-hidden` ; aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.out`, `ease.inOut`, `ease.soft`), Timing respecté, stagger 60 à 80 ms.
32. [x] Trois traitements, dans le verbe (voir ci-dessus).
33. [x] Survols sous `@media (hover: hover)`, mêmes états sur `:focus-visible` et `:active` (`site.css`).
34. [x] Liens texte `.lien` soulignés au repos.
36. [x] Repos : le halo des voyants respire (mesure ci-dessus) ; `idleMotion` à confirmer en phase 3.
37. [x] Curseur natif, aucun suiveur ; rien ne dépend du survol au toucher.
38. [x] Pas de blur animé ni de `box-shadow` animée (l'ancien `box-shadow` du voyant est remplacé par un `::after` en `scale`/`opacity`).
39. [x] Réduit (Playwright `reducedMotion: reduce`) : `html` sans `.motion` ni `lenis`, 0 élément caché, voyants statiques, pied sans clip.
40. [x] GL : sans objet, décision écrite (Concept Card).
44. [x] Skip link en premier (`Base.astro`), anneau de focus accent (`engine.css`), même état que le survol sur les boutons et liens.
46. [x] Texte réel partout (SplitText sur du texte DOM).
47. [x] Cibles : bouton Menu, Réserver et liens de nav à 44 px (mesure 390 : `.menu-btn` 44, `.bouton` 44).
Points 35, 41, 45 : phase 3 (`report.json`).
