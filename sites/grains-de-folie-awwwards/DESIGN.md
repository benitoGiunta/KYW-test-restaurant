# DESIGN.md : Grains de Folie, variante awwwards « Le minutage »

## Brief

- **Sujet** : Grains de Folie, traiteur événementiel (SRL « Grains de Folie Traiteur »), siège BCE Rue des Pieds d'Alouette 39, 5100 Namur. Baseline du client : « Créateur d'émotions culinaires ».
- **Alerte activité** : aucun restaurant ouvert au public, aucune carte à prix (dossier.md). Décision prise sans question : le site est celui du traiteur ; la « carte » devient la page des formules (`/carte/`), sans prix (« sur devis ») ; la « réservation » devient la demande de devis (`/reservation/`). À signaler à l'orchestrateur.
- **Publics** : responsables d'événements d'entreprise (B2B, la plus grande partie), particuliers qui organisent une réception, habitués des salles partenaires. Métier : obtenir un devis, comprendre les cinq formules, se rassurer sur le sérieux (équipe, lieux, références).
- **Ressources** : 33 photos du client (service, buffets, bar, food truck, tables ; 2 portraits d'identité à confirmer), logo, 11 salles partenaires, 10 références clients citées sur le site actuel, 2 contacts nommés.
- **Contraintes** : site statique Astro sous `base`, aucun backend, noindex, pied KYW.
- **Hypothèses** (toutes aussi dans RAPPORT.md en phase 3) : adresse Namur et téléphone +32 497 02 13 46 de la fiche (le site actuel affiche Ciney et +32 490 11 25 52, non corrigé) ; pas d'horaires d'ouverture ; moments de soirée illustratifs ; descriptions de la garden party et du food truck illustratives (`placeholder: true`).

## Trois concepts

| | A. Le minutage | B. La pincée | C. La serre |
|---|---|---|---|
| Territoire | Le métier : la feuille de route d'une soirée | La matière : le grain, le dosage, la recette | Le lieu : les restaurants éphémères d'hiver, le verre et la buée |
| Phrase | Le site est la feuille de route d'une soirée, de 16 h à minuit ; chaque section a son horaire. | Chaque page est dosée comme une recette dont la folie est un ingrédient mesuré. | On regarde les événements à travers une vitre embuée qui se dégage. |
| Règle de mise en page | Un rail horaire ouvre chaque section ; le fond passe du lin au noir au fil de la page. | Colonnes en « quantités » (g, cl) | Cadres vitrés, flou qui se lève |
| Verbe | Minuter | Doser | Dégager |
| Palette | Lin de nappe, noir de tablier, orange du logo | Sel, grain, orange | Vert de serre, verre, blanc |
| Ancre | Cinq formules, de la garden party au food truck (site) | « Grains » du nom | Les Serres d'Hiver (Domaine de Béronsart), Le Cocon d'Hiver |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 5 / 2 | 3 / 3 / 4 / 4 | 4 / 3 / 2 / 3 |

**Test de l'échange** : « chaque section a son horaire, le fond tombe de jour à nuit » ne tient qu'avec un traiteur d'événements, dont le produit est une soirée. Avec un restaurant de carte, la phrase est fausse : A passe. B tient avec n'importe quel restaurant (style). C dépend de photos que le client n'a pas.
**Choix : A**, parce que le produit d'un traiteur est le déroulé d'une soirée et que ses cinq formules se rangent naturellement sur une ligne de temps. B fournit un détail (le pied : « Parlons de votre prochaine soirée » en grande échelle). C fournit la 404 (« Hors minutage », écran noir), reprise dans le concept.

## Concept Card

- **Idée** : le site est la feuille de route d'une soirée Grains de Folie, de 16 h à minuit.
- **Métaphore** : le minutage (run of show) que tout organisateur d'événement tient en main : chaque moment a son heure et son responsable.
- **Signature (et recette)** : le rail horaire. Un horaire (« 18:30 ») en orange ouvre chaque section ; en phase 2, un compteur d'heure scrubbé au scroll (`motion.md`, nombre scrubbé par ScrollTrigger) avance de 16:00 à 00:00 pendant que le ton bascule de Nappe à Tablier.
- **Émotion (3 premières secondes)** : « ils ont tout prévu, à la minute ». Le grand nom en display, la serveuse au tablier, la feuille de route des cinq moments sous les yeux.
- **Verbe** : minuter (poser chaque chose à son heure). Traduction mouvement : les blocs arrivent à l'heure dite, jamais en désordre ; easing `ease.out`, pas de rebond.
- **Capture** : la page d'accueil à mi-scroll, rail « 20:00 À table » sur la photo plein cadre, chiffres 5 / 11 / 3 sous le titre.
- **Ancre** : les cinq formules réelles du client et ses onze salles partenaires ; l'ordre horaire (garden party, walking dinner, dîner assis, buffet, food truck) est illustratif.
- **Théâtre** : loader non (un visiteur B2B veut le devis en trois secondes, le rideau de transition suffit) ; GL non (les photos de service sont la matière, un shader ne les améliore pas).

## Système

- **Palette** (références réelles : le logo et les tabliers du client, nappes de lin) :
  - `ground` Nappe `#e8e6e0` ; `ink` Tablier `#111216` ; `muted` `#55534d` (jour) / `#a9a7a1` (nuit) ; `line` ink à 28 % ; `accent` orange du logo, `#b8400c` sur Nappe (contraste 5:1), `#ff6a2b` sur Tablier ; `curtain` Tablier.
  - Défaut n° 1 écarté : fond lin mais sans serif contrasté ni terracotta ; l'orange est celui du logo du client, et le noir est un tablier, pas un « acide sur noir ».
- **Typo** : Clash Display 500/600 (Fontshare, titres, horaires, chiffres) et General Sans 400/500 (texte, UI), 4 fichiers, 2 préchargés. Échelle fluide `--t-mega` (3,6 à 12,5 rem), `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s`, `--t-xs` ; interlettrage -0,05 em (mega), -0,04 (xl), -0,03 (l) ; interligne 0,84 à 0,98 ; `text-wrap: balance` ; corps 16 à 18 px, 1,55 ; mesure 58 ch ; chiffres `tabular-nums` ; insécables dans les horaires, téléphone, « 5 100 Namur ».
- **Grille** : 12 colonnes (gouttière fluide), lignes fortes : le rail horaire (filet pleine largeur en tête de section) et la colonne 8 (médias). Quatre humeurs d'espacement (`--s-tight`, `--s-med`, `--s-large`, `--s-vast`). Rayon : 0, partout.
- **Mouvement (réalisé en phase 2)** : une variable, l'heure de la soirée (`src/motion/minutage.ts`). Le défilement fait avancer l'horloge de l'en-tête de 16:00 à 00:00 (compteur scrubbé) ; la 404 l'épingle à « --:-- » (`data-state`). Au repos, l'aiguille de la feuille de route du hero parcourt la soirée type à vitesse constante (48 s, puis la soirée recommence), lit l'heure (« 17:48 ») et allume la case en cours ; le pointeur la pousse de quelques minutes. Chaque rail horaire tire son filet orange à son arrivée. Easing : `expo.out` (arrivées), `expo.inOut` (rideau, carnet), `power3.out` (UI, `--ease-soft` en CSS). Rôles de hover (3 traitements) : CTA = remplissage minuté (barre de progression qui traverse le bouton de gauche à droite) ; nav et liens texte = le trait (tiré pour la nav, épaissi et orange pour les liens soulignés au repos) ; index des formules = la ligne avance d'un cran, son filet orange se tire, la vignette quitte sa case et suit le pointeur en grand. En-tête : marque et liens s'écartent en descendant (patterns.md § 6), l'horloge reste. Menu mobile : « Menu » ouvre le carnet plein écran (programme horaire des pages, appel).
- **Plan de composition (accueil)** : 1. affiche (h1 mega, texte, photo 4/5, feuille des 5 moments) ; 2. paire asymétrique 18:30 ; 3. index des formules avec vignettes ; 4. plein cadre 20:00 avec trois chiffres ; 5. triptyque nuit 22:30 (colonnes décalées) ; 6. mur des salles 23:45 ; 7. pied « Fin de soirée » (numéro de téléphone en grand). Carte : en-tête, index grand format, mur de photos « ce qui circule », cinq atouts. Histoire : paire (photo + récit), équipe, références. Devis : contacts en grand + formulaire mailto, quatre informations à préparer.
- **Mobile 390** : le h1 passe devant, la photo en second, le texte ensuite ; la feuille des moments et « ce qui circule » deviennent des bandes `overflow-x` avec `scroll-snap` ; l'index des formules garde horaire, nom, vignette ; le téléphone du pied passe à `--t-l`.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur trois points, changés : (1) hero en photo plein écran avec titre centré, remplacé par une affiche typographique à photo verticale ; (2) trois cartes « nos services », remplacées par un index horaire ; (3) pied en quatre colonnes de liens, remplacé par le téléphone en très grand.

## Sur-utilisation de la skill (phase 1)

1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni mise en place sur le gril, ni cadre, ni solde courant, ni phrase unique) : le minutage est propre au traiteur d'événements.
3. [x] Concept Card au format exact, verbe « minuter » compris (arrivées à l'heure dite).
4. [x] Concept au pied (`Footer.astro` : « 00:00 Fin de soirée »), à la carte (`carte.astro`, rail 16:00 à 23:00), à la réservation (rail « Aujourd'hui »), à la 404 (`404.astro`, « --:-- Hors minutage »).
5. [x] Moment signature : rail horaire (`Tc.astro`, `site.css` `.tc`) ; recette : compteur scrubbé, phase 2.
6. [x] Palette de 6 rôles dérivée du logo et des tabliers du client (`tokens.css:9-17`).
7. [x] Défauts évités : pas de crème + serif + terracotta, pas d'acide sur noir, pas de dégradé violet ni de verre dépoli, pas d'eyebrow sur chaque titre (le rail est une information, pas un surtitre), aucun 01/02/03 décoratif, ni Inter, ni Fraunces, ni Instrument Serif, ni Playfair.
8. [x] Test de généricité : voir Système.
9. [ ] « Details that separate 7 from 8 » : favicon de l'identité (cadran noir et orange, `public/favicon.svg`) fait ; OG composée depuis le hero (`public/og.png`) faite ; focus dans l'accent (`engine.css:focus-visible` avec `--c-accent`) fait ; pied en composition finale fait ; 404 dans le concept fait ; sélection : couleur du texte inversée (`::selection`, engine.css) ; reste à vérifier en phase 3.
10. [x] Polices : Clash Display 500/600 et General Sans 400/500, `public/fonts/`, `@font-face` dans `tokens.css`, préchargement des deux plus utilisées (`Base.astro`).
11. [x] Échelle fluide unique `--t-*`, grands sauts (mega 12,5 rem contre body 1,125 rem).
12. [x] Display réglé : interlettrage par taille, interligne 0,84 à 0,98, `text-wrap: balance`, `padding-bottom` des lignes pour les descendantes (engine.css `.split-line`).
13. [x] Corps 16 à 18 px, UI 12 à 14 px, mesure 58 ch.
14. [x] Typographie française : apostrophes ’, « », insécables sur horaires, téléphone, « Pour aller vite, ayez en tête : ».
15. [x] Grille 12 colonnes ; lignes fortes : filet du rail et colonne 8 ; cadre quatre coins non retenu (justifié : le rail horaire tient la structure).
16. [x] Familles de section : affiche, paire, index, plein cadre, triptyque, mur, pied : chacune une seule fois sur l'accueil.
17. [x] Hero en 3 s : nom, métier, devis et téléphone en vue à 1440×900 (CTA à y=673 à 722).
18. [x] Mobile 390 recomposé (voir Système) ; mesures de phase 1 : h1 left 16 px, aucun débordement d'élément à 390.

## Sur-utilisation de la skill (phase 2)

19. [x] Menu mobile accessible : `Header.astro` (`<dialog id="carnet">`, bouton `aria-expanded`), `src/motion/menu.ts` (showModal, focus sur « Fermer », boucle Tab, Échap natif, focus rendu au bouton, fermeture avant navigation). Mesure Playwright 390×844 : ouvert, `aria-expanded` true, 8 Tab restent dans le carnet, Échap ferme, focus sur le bouton, navigation vers /histoire/ depuis le carnet.
20. [x] Engine copié tel quel (`src/engine/`), adaptateur `astro.ts` ; `transition:persist="curtain"` sur `#curtain`, `transition:animate="none"` sur `<html>` (`Base.astro`) ; pas de `#gl` ni `#cursor` (sans GL, sans follower).
21. [x] Une horloge : `grep` de `addEventListener('scroll'` et `requestAnimationFrame` hors `src/engine/` : aucun résultat ; repos et aiguille sur `gsap.ticker` (`idle.ts`, `minutage.ts`).
22. [x] Code de page dans `onPage()` avec nettoyage (`minutage.ts`, `menu.ts`, `apercu.ts` rendent chacun une fonction de nettoyage ; ScrollTriggers dans le contexte GSAP de la page).
23. [x] Aucune CSS `transform` sur élément animé par GSAP : filets par `scale: var(--b) 1` (GSAP tweene `--b`), aiguille par `style.translate`, intro de l'aiguille sur l'enfant `.aiguille__trait`, aperçu en `translate: -50% -50%` CSS et `x`/`y` GSAP.
24. [x] Module pilote `src/motion/minutage.ts` (heure de soirée) ; `startIdle()` (`idle.ts`) appelé une fois depuis `setup.ts` ; influence du pointeur sur l'aiguille (`idle.x * 0.04`), vitesse de défilement au toucher.
25. [x] Loader : non (Concept Card) ; aucun composant `#loader` dans le HTML.
26. [x] Transition « changement de service » : rideau Tablier 0,6 s à l'aller, 0,7 s au retour (`setup.ts`), dérivé du ton Tablier de la nuit.
27. [x] Intro `data-intro` : h1 en lignes et photo en clip, puis l'aiguille se dresse (0,5 s après) ; premier frame : nom, CTA et feuille de route lisibles (texte réel, LCP non caché hors `.motion`).
28. [x] Épinglages : aucun (le compteur suit la progression du défilement, sans pin) ; filets en scrub court `invalidateOnRefresh: true`.
29. [x] Repli statique : `html:not(.motion) .tc::before` plein ; en mouvement réduit l'aiguille est posée à 19:15 sur le cocktail, case allumée ; mesure : 0 élément `[data-split]`/`[data-reveal]` caché.
30. [x] Copies décoratives : l'horloge de l'en-tête, l'aiguille et l'aperçu sont `aria-hidden="true"` ; aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.out`, `ease.inOut`, `ease.soft`, et leurs équivalents `--ease-out`, `--ease-soft` en CSS) ; stagger 60 ms (carnet).
32. [x] Trois traitements : remplissage minuté (CTA), trait (nav, liens), ligne d'index qui avance avec aperçu (formules) ; `site.css` sections « Rôle ».
33. [x] Tous les `:hover` sous `@media (hover: hover)`, même état sur `:focus-visible` (`.btn`, `.nav a`, `.brand`, `.link`, `[data-index] li:has(.n:focus-visible)`, `.carnet__liens a`) ; `:active` (`scale: 0.97` sur `.btn` et `.menu-btn`) ; états visibles en réduit (changements instantanés).
34. [x] Liens texte soulignés au repos (`.link`, 1 px), dont le pied et la réservation.
36. [ ] `idleMotion` : aiguille mesurée en mouvement (43 px et 23 minutes en 1,5 s à 1440×900, haut de la feuille à 779 px) ; à confirmer par `report.json` en phase 3. À 1280×720 la feuille commence à 721 px (juste sous la ligne de flottaison).
37. [x] Curseur natif conservé, pas de follower ; l'aperçu de l'index est désactivé au toucher (`isTouch()` et `@media (hover: none)`), la vignette reste en ligne.
38. [x] Pas de blur animé, pas de `box-shadow`, aucun `will-change`.
39. [ ] Réduit : pas de Lenis (`initScroll`), pas de filets scrubbés, pas d'aiguille en marche ; mesure : `html` sans `.motion`, 0 texte caché ; `report.json` en phase 3.
40. [x] GL : sans objet, décision écrite dans la Concept Card ; aucun canvas.
44. [x] Skip link « Aller au contenu » en premier (`Base.astro`) ; anneau de focus dans l'accent (`engine.css`).
47. [x] « Menu » et « Fermer » 44 px de haut, CTA 48 px, « Appeler » du carnet 52 px.
9. (complément) favicon PNG 32 px et `apple-touch-icon` 180 px générés depuis `favicon.svg` (`public/`), liés dans `Base.astro`.
