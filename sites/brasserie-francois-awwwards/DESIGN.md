# DESIGN, Brasserie François (variante awwwards, « La coupe »)

## Brief
- **Sujet** : Brasserie François, Place Saint-Aubain 3, 5000 Namur. Brasserie de tradition, décor « brasserie parisienne », ouverte 7 jours sur 7 (10 h à 23 h, 23 h 30 les vendredis et samedis), salle de réceptions classée à l'étage, terrasse avec trois cabanons chauffés, brunch du dimanche.
- **Publics** : midi (repas 12 h à 15 h), soir (18 h à 23 h), touristes de la place, habitués, groupes (brunch, réceptions).
- **Métier du site** : réserver (en ligne jusqu'à 15 personnes, téléphone au-delà), lire la carte, venir.
- **Ressources** : 10 photos du client (1024 × 680, et deux panoramiques 900 × 360 : l'étage et la terrasse), logo BF doré (basse définition, non repris : monogramme redessiné en SVG), carte transcrite (56 lignes). Aucune équipe, aucun fondateur, aucune année, aucun avis vérifié.
- **Contraintes** : statique Astro, `base` /brasserie-francois/awwwards/, pas de backend (liens `tel:`, `mailto:`, réservation externe), noindex.
- **Hypothèses** : ordre vertical étage / salle / terrasse = convention de composition ; gibiers = sept. à nov. dans le calendrier (« saison automnale ») ; e-mail à confirmer.

## Trois concepts
| | A. La coupe (lieu) | B. L'almanach (process/formal) | C. L'enseigne (nom) |
|---|---|---|---|
| Phrase | Le site est une coupe de la maison Place Saint-Aubain : étage, salle, terrasse, chaque niveau a sa couleur et sa page | Toute la carte se lit comme un calendrier : la carte change tous les six mois, les suggestions toutes les trois semaines | Tout est lettrage doré sur vitre, le monogramme BF comme structure |
| Règle de mise en page | trois niveaux empilés, cote en tête de niveau, un niveau = un ton | colonnes de mois, barres de saison | titres cadrés par filets dorés, ombre portée |
| Verbe | monter, descendre | tourner | dorer, luire |
| Ancre réelle | salle classée 9 m × 20 m, plafond 7 m, terrasse à cabanons | carte semestrielle, choucroutes déc.-janv., brunch sept.-juin | logo BF doré, décor parisien |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 4 / 2 | 3 / 4 / 4 / 3 | 3 / 3 / 4 / 4 |
- **Test de l'échange** : A, « la coupe de la maison » avec une salle classée de 9 m sur 20 m sous 7 m de plafond, ne tient pas avec un autre restaurant. B tient avec tout restaurant saisonnier, C avec toute brasserie parisienne.
- **Choix : A**, car seul concept dérivé d'un fait propre au lieu. De B : le calendrier de la page d'accueil (donnée). De C : le pied, l'adresse en grand lettrage doré.

## Concept Card
- **Idée** : le site est la coupe de la maison Place Saint-Aubain 3 : trois niveaux (l'étage, la salle, la terrasse), chacun est une section, un ton, une page.
- **Métaphore** : le plan de coupe d'un architecte : cotes, niveaux, escalier. Les cotes affichées sont réelles (9 m × 20 m, plafond de 7 m).
- **Signature (et recette)** : la montée d'un niveau à l'autre, un repère de niveau qui suit le défilement et repeint le fond (motion.md « Scroll-scrubbed color » ; phase 2). En statique : trois bandes de ton distinct.
- **Émotion (3 premières secondes)** : entrer dans une salle dorée et sombre, noir charbon, ivoire, or ; une adresse, une table, deux actions.
- **Verbe** : hisser (les niveaux montent et descendent comme un monte-plats : translation verticale, ease.inOut).
- **Capture** : le hero noir « Brasserie François » en Bodoni ivoire, la table dressée dans un cadre doré.
- **Ancre** : la salle classée de l'étage, 9 m × 20 m sous 7 m de plafond, peintures allégoriques du 19e siècle ; trois cabanons chauffés en terrasse.
- **Théâtre** : loader non (restaurant de midi, l'accès à la carte et au téléphone prime) ; GL non (les photos du client portent la lumière, le concept est typographique et chromatique).

## Système
- **Palette** (références : enseigne dorée sur noir de la façade du client, bordeaux du widget Zenchef, blanc des assiettes) :
  `ground` #120f0d (salle) ; `ink` #ece3d0 ; `muted` #a99f8d ; `line` #3a322b ; `accent` #d4ab52 (or) ; `curtain` #5a1621 (bordeaux, niveau étage et rideau de transition). Niveau « air » (terrasse, carte) : ground #f1f0ec, ink #17120f, muted #5b534a, accent #7a1d2b. Les niveaux repeignent les rôles par `[data-niveau]`, tout le texte suit.
- **Typo** : Bodoni Moda (Google, 400 à 700, une seule police variable) pour l'affichage : lettrage d'enseigne parisienne ; General Sans (Fontshare, 400 et 600) pour le texte et l'interface. Échelle fluide `--t-mega` 3,4 à 11 rem ; `--t-xl` ; `--t-l` ; `--t-m` ; `--t-body` 16 à 17 px ; `--t-s` 14 px ; `--t-xs` 13 px. Display : interlettrage -0,04em (mega), -0,032em (xl), -0,022em (l), interligne 0,88 à 1 ; `text-wrap: balance`.
- **Grille** : 12 colonnes, gouttière fluide 16 à 40 px ; lignes fortes : bord gauche (gouttière), colonne 8 (corps des niveaux), colonne 6 (listes de la carte) ; humeurs d'espacement : serré, normal, aéré, entracte. Rayon : 0 (angles droits, cadre doré à 1 px).
- **Mouvement (phase 2, livré)** : une famille d'easing (`ease.inOut` pour ce qui se hisse : rideau, chariot, menu ; `ease.out` pour les entrées ; survols en `cubic-bezier(0.16, 1, 0.3, 1)` 0,3 à 0,6 s). Pilote unique `src/motion/coupe.ts` : le niveau sous la ligne de lecture (38 % de la hauteur) est distribué au repère fixe (chariot hissé d'un palier à l'autre, 0,9 s, nom du niveau, couleurs du niveau) et à l'en-tête (repeint par `data-niveau`, transition 0,6 s ; au téléphone il nomme le niveau). Transition : rideau bordeaux hissé depuis le bas (0,8 s) puis qui poursuit vers le haut (0,9 s). Intro : h1 `data-split="lines" data-intro`, cadre du hero `data-reveal="clip"` ; titres de section en `data-split="lines"`, textes de niveau en `data-reveal="up"`. Calendrier : les mois de saison se remplissent ligne après ligne (`motion/pages.ts`, stagger 50 ms). Survols : trois traitements (dorure qui monte, filet doré qui s'étend, ligne hissée). Repos : le câble du monte-plats ne défile qu’avec la page (repasse anti-slop) et le symbole de niveau suit la hauteur du pointeur (± 5 px) ; immobile en mouvement réduit. Loader : aucun (décision phase 1). GL : aucun.
- **Plan de composition** :
  - Accueil : poster (titre + table en cadre doré + index des trois niveaux) / coupe : étage (photo large + texte, bordeaux) / salle (texte + photo, noir) / terrasse (titre, texte, panoramique, clair) / index de la carte avec photos décalées / calendrier (données) / bandeau téléphone (bordeaux) / pied-enseigne.
  - Carte : titre + rubriques / listes à titre collant et photo (clair).
  - La maison : paire asymétrique / étage + plan 9 × 20 + brunch / mur de trois photos.
  - Réservation : actions à gauche, horaires et accès à droite.
- **Mobile 390** : titre mega à 56 px sur deux lignes, CTA empilés, média en 4/5, index des niveaux en lignes, calendrier en bande défilante (`overflow-x`, snap), photos de l'index côte à côte, listes de la carte pleine largeur.
- **Test de généricité** : un modèle générique donnerait « crème, serif, terracotta, hero centré » : changé en noir/or/bordeaux, hero asymétrique avec cadre, structure par niveaux de la maison. Un second oui : « galerie de plats en cartes égales » : remplacé par un index de rubriques en lignes et un calendrier.

## Sur-utilisation de la skill
1. Trois concepts, territoires lieu / process / nom, notés, ancre, test de l'échange : § Trois concepts.
2. Aucun exemple travaillé (pas de braise, pavage, mise en place, cadre de viewport, solde, phrase unique) : vérifié par relecture de concepts.md.
3. Concept Card au format exact, verbe « hisser » : § Concept Card.
4. Concept au pied (adresse en enseigne, `Footer.astro`), à la carte (rubriques = niveau « air »), à la réservation, à la 404 (« Un palier sans porte », `404.astro`).
5. Moment signature : repère de niveau fixe (symbole de niveau d'architecte sur un rail à trois paliers) hissé au défilement, en-tête repeint par le niveau traversé : `src/motion/coupe.ts`, `Base.astro:80`, `site.css` § Repère. Mesuré (1440×900) : haut `salle` y 88, `#etage` y 0, `#salle` y 88, `#terrasse` `air` y 176, en-tête `data-niveau` identique.
6. Palette 6 rôles : `src/styles/tokens.css:31-40` ; références nommées ci-dessus.
7. Défauts évités : pas de crème + terracotta (noir/or/bordeaux), pas d'acide sur noir, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow sur chaque titre (étiquettes seulement sur les cotes, en casse de phrase), pas de 01/02/03 ; Bodoni Moda justifié par le lettrage d'enseigne parisienne (pas de Playfair, Fraunces, Inter).
8. Test de généricité : § Système.
9. Détails 7 à 8 : sélection (`::selection` engine), focus dans l'accent (`engine.css:33`), favicon BF (`public/favicon.svg`), OG composée (`public/og.png`), pied en composition finale, 404 dans le concept ; à vérifier en phase 3.
10. Polices : `public/fonts/` 3 fichiers (Bodoni variable, General Sans 400 et 600), 2 préchargés (`Base.astro`).
11. Échelle fluide unique : `tokens.css:44-50`, sauts ×1,7 à ×2.
12. Display réglé : `site.css` `.display--mega` etc.
13. Corps 16 à 17 px, interligne 1,5, mesure 62ch ; UI 13 à 14 px ; contrastes calculés dans `tokens.css`.
14. Typo française : insécables (« 9 m », « 23 h 30 », « 30 € ») dans `site.ts` et `carte.json`, apostrophes ’, « » avec insécables.
15. Grille 12 colonnes, lignes fortes colonnes 1/6/8 ; pas de cadre quatre coins (cadre doré autour du seul média du hero, justifié : cadre de tableau d'une brasserie).
16. Famille de section : poster, paire asymétrique, index, données, média plein cadre, pied, au plus une fois par page.
17. Hero en 3 s : mesures 1440×900 : h1 [33,122,938,422], CTA [33,580,244,637], média [971,122,1407,637] ; 1280×720 CTA bas = 596 ; 1024×768 = 547 ; 390×844 CTA bas = 341.
18. Mobile 390 recomposé : `site.css` bloc `max-width: 56rem`, aucun débordement (scrollWidth = 390 sur les 4 pages).
19. [x] Menu mobile accessible : `src/motion/menu.ts` (bouton « Menu » `aria-expanded`, panneau fixe plein écran 390×844 hissé par `clip-path`, Tab bouclé sur bouton + 3 liens, Échap ferme et rend le focus au bouton, fermeture au clic avant le rideau) ; test Playwright 390 : ouvert `[0,0,390,844]`, focus « La carte », après 4 Tab retour à « La carte », Échap : `aria-expanded=false`, focus `top__menu`.
20. [x] Engine verbatim (copié de chez-guillaume), `src/engine/astro.ts` ; `transition:persist` sur `#curtain` et `#repere` (`Base.astro:79-80`), pas de `#gl` ni de `#cursor` (aucun suiveur, décision) ; `transition:animate="none"` sur `<html>` (`Base.astro:42`).
21. [x] Une horloge : `grep addEventListener('scroll')|requestAnimationFrame` dans `src/motion`, `src/components`, `src/pages` : aucun résultat ; repos et câble sur `gsap.ticker` (`coupe.ts:66`, `idle.ts:15`).
22. [x] Code de page dans `onPage()` avec nettoyage : `coupe.ts` (liste des sections), `menu.ts` (écouteurs retirés), `pages.ts` (IntersectionObserver déconnecté, tweens dans le gsap.context).
23. [x] Aucune CSS `transform` sur élément GSAP : `.btn::before` et `.lien-nav--cta::before` passés en `translate` (non GSAP), chariot et symbole sans transform CSS, cases du calendrier sans transform CSS ; seul `transform` restant : `.plan::before/::after` (pseudo-éléments statiques).
24. [x] Module pilote `src/motion/coupe.ts` avec entrée de repos `startIdle()` (`idle.ts`) et influence du pointeur (`idle.y * 10` px sur le symbole).
25. [x] Loader décidé : aucun (Concept Card, Théâtre) ; pas de `role="status"`.
26. [x] Transition du concept : rideau bordeaux hissé, 0,8 s + 0,9 s (`setup.ts`) ; clic « La carte » mesuré à environ 0,9 s avant la page lisible.
27. [x] Intro `data-intro` : h1 en lignes + cadre du hero en clip ; titre et photo du hero peints sous le rideau (pas de loader).
28. [x] Épinglages : aucun pin ni scrub (le repère suit un état discret, animé par quickTo) ; `.cat__tete` en `position: sticky` CSS seulement.
29. [x] Repli statique dessiné : sans JS, nav en ligne et repère masqué ; en réduit, trois bandes de ton, repère posé sans animation (`gsap.set`), câble fixe, cases du calendrier pleines ; test réduit : `motion=false`, 0 texte caché, capture identique à 1,5 s d'écart.
30. [x] Copies décoratives `aria-hidden` : `#repere`, `.top__niveau` (doublent un état), `.pied__enseigne` ; aucun titre dupliqué.
31. [x] Une famille d'easing (expo de l'engine + une courbe de survol), durées du tableau Timing, stagger 50 à 60 ms (calendrier, menu).
32. [x] Trois traitements dans le verbe « hisser » (`site.css` § Micro-interactions) : dorure qui monte (`.btn`, `.lien-nav--cta`), filet doré (nav, pied, liens texte, téléphone), ligne hissée `.hisse` (index des niveaux, index de la carte, rubriques de la carte, portes de la 404).
33. [x] Survols sous `@media (hover: hover)` (`site.css` bloc dédié), mêmes états sur `:focus-visible`, `:active` présent ; en réduit, couleur et filet gardés, sans déplacement.
34. [x] Liens texte soulignés au repos (`.lien-texte`).
35. [ ] À prouver par `report.json` en phase 3 (`hover.noHoverChange`).
36. [ ] Repos : câble à vitesse constante + symbole ; captures bureau à 1,5 s d'écart différentes (test maison) ; `idleMotion` à lire en phase 3.
37. [x] Curseur natif jamais masqué, aucun suiveur ; rien ne dépend du survol au toucher (le repère est masqué sous 56 rem, l'en-tête nomme le niveau).
38. [x] Pas de blur animé ni de `box-shadow` ; `will-change` absent.
39. [x] Réduit : ni Lenis (pas de classe `lenis`), ni GL, ni scrub, ni loader ; 0 texte caché (test maison) ; `reduced.*` à confirmer en phase 3.
40. [x] GL sans objet, décision écrite (Concept Card) ; lignes `// GL` retirées de l'engine.
41. Sans objet (pas de GL).
44. [x] Skip link en premier (`Base.astro`, avant le rideau) ; anneau de focus dans l'accent (`engine.css:33`) ; à confirmer par le clavier en phase 3.
45. [ ] Contraste AA : en-tête et repère prennent les rôles du niveau traversé (paires calculées dans `tokens.css`) ; à mesurer en phase 3.
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : « Menu » 72×44, liens de nav 44 px de haut, CTA 52 px ; `smallTargets` à lire en phase 3.
