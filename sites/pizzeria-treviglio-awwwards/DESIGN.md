# DESIGN.md : Pizzeria Treviglio, variante awwwards

## Brief

- **Sujet** : Pizzeria Treviglio, restaurant et pizzeria italien familial, Rue Georges Emmanuel 3, Flawinne (Namur). Pizzas au four à bois, pâtes, secondi. Sur place, à emporter, livraison. Fermé le lundi.
- **Publics** : le midi (service 12 h à 15 h : travailleurs, retraités), le soir (17 h 30 à 22 h ou 23 h : familles, couples), le week-end, les habitués qui commandent à emporter, les nouveaux venus qui cherchent « pizza Namur ».
- **Métier du site** : faire téléphoner (081 57 07 90), faire lire la carte et ses prix, dire où et quand.
- **Ressources** : 8 photos du client en 300 px (qualité 2 à 3 sur 5), logo 478 x 310, 68 plats avec prix réels, horaires, deux téléphones, e-mail, Facebook, Instagram, six extraits d'avis sans auteur.
- **Contraintes** : statique Astro, `base` injecté, pas de backend, photos minuscules (jamais affichées au-delà de 340 px, en ronds), pas d'histoire datée, pas de chef nommé, pas de desserts ni de boissons dans la source.
- **Hypothèses** : voir RAPPORT.md (adresse Flawinne contre « Namur » de donnees.json ; pas d'équipe ; pas de privatisation, parking, terrasse : inconnus, donc tus).

## Trois concepts

| | A. Trois couches (Margherita) | B. La voûte | C. La comanda |
|---|---|---|---|
| Territoire | matière du métier (la garniture) | lieu et matière (four à briques) | service (le carnet de commande) |
| Phrase | Le site se pose en trois couches, sauce, mozzarella, basilic, comme la Margherita à 11 €. | Tout est cadré dans l'arche du four à bois. | La carte est un bloc de commandes que le serveur remplit. |
| Règle de page | chaque section prend une couche : rosso, bianco ou verde | toutes les images en arche, fonds suie et brique | lignes de ticket, numéros de plats, papier carbone |
| Verbe | napper | enfourner | noter |
| Signature | une couche en recouvre une autre, par un rond qui grandit depuis le point cliqué (clip-path, `motion.md` « clip reveal ») | l'arche s'ouvre comme la gueule du four | le ticket s'imprime ligne à ligne |
| Ancre | Margherita : sauce tomate, mozzarella, basilic, à 11 € en tête de carte ; logo tricolore | photo du four en briques | 25 pizzas numérotables, 68 plats |
| Originalité / adéquation / faisabilité / portabilité (bas = mieux) | 4 / 5 / 5 / 3 | 3 / 4 / 4 / 4 | 3 / 3 / 4 / 4 |

**Choix : A.** Seule idée qui traverse le pied, la carte (chaque chapitre prend une couche), la réservation et la 404, et qui s'appuie sur un fait de la carte. **B** fournit un détail : le rond (le four vu de face) devient la forme unique des photos. **C** est écartée, ses numéros décoratifs sont interdits. Test de l'échange : la phrase de A ne tient pas pour une pizzeria qui n'a pas la Margherita à 11 € et le logo tricolore ; elle reste plus portable qu'un concept de lieu, d'où la note 3.

## Concept Card

- **Idée** : le site est une Margherita en trois couches, chaque section est une couche, et chaque page a sa couleur dominante.
- **Métaphore** : la garniture d'une pizza, de bas en haut : sauce (rosso), mozzarella (bianco), basilic (verde).
- **Signature (et recette)** : « napper », une couche de couleur recouvre la précédente depuis le point de départ du geste (clic de navigation, entrée de section), rond qui grandit en `clip-path: circle()` ; recette `motion.md` clip reveal, transition de page `transition.ts` avec `#curtain` aux couleurs des couches. Phase 2.
- **Émotion (3 premières secondes)** : on a faim et on sait où téléphoner : un aplat rouge sauce, le nom en Tanker immense, une pizza ronde, un bouton « Réserver 081 57 07 90 ».
- **Verbe** : napper (étaler en recouvrant, du centre vers l'extérieur, durée moyenne, ease.out).
- **Capture** : l'accueil, rouge plein cadre, « PIZZERIA TREVIGLIO » et le rond de la pizza au ragù.
- **Ancre** : la Margherita à 11 € (sauce tomate, mozzarella, basilic, donnees.json) et le logo tricolore du client.
- **Théâtre** : loader non (le site est léger, un restaurant qui sert vite ; le premier écran est déjà le meilleur) ; GL non (3 couleurs et des ronds : CSS et clip-path suffisent, et les photos de 300 px ne supportent pas un shader).

## Système

**Palette** (références : sauce San Marzano cuite, fior di latte, basilic genovese, fond de four) :
`rosso #c0281c` (accent et couche haute), `rosso-deep #8f1a12`, `bianco #f3f2ec` (ground), `verde #14402a`, `ink #17120f`, `muted #655e54`. Rôles par couche via `.ground-rosso|bianco|verde` (`--c-bg`, `--c-fg`, `--c-muted`, `--c-line`, `--c-accent`, `--c-curtain`) : tout texte suit `--c-fg`. Le bianco est blanc de mozzarella, froid et un peu gris, pas crème : la combinaison crème + terracotta + serif est donc évitée (aplats rouge/vert saturés, grotesque condensée).

**Typo** : display **Tanker** 400 (Fontshare, condensée lourde, affiche italienne de rue), corps **General Sans** 400 et 600 (Fontshare). Échelle fluide `--t-mega` 4,6 à 17 rem, `--t-xl` 3 à 8, `--t-l` 2 à 4,25, `--t-m`, `--t-body` 16 à 18 px, `--t-s` 14, `--t-xs` 13. Display : majuscules, interligne 0,86 à 0,92, interlettrage -0,015 em en mega, `text-wrap: balance`, `padding-block` 0,04 em contre les descendantes. Prix `tabular-nums`, espaces insécables (« 11 € », « 12 h 30 » en `h` insécable à finaliser en phase 2 si besoin).

**Grille** : 12 colonnes, gouttière `--gutter`, `.wrap` 1560 px max sans `padding: X 0`. Lignes fortes : bord gauche à la gouttière et colonne 9 (disque et horaires). Humeurs d'espacement : `section--a` (grand), `section--b` (grand dessous), `section--c` (serré).

**Forme** : une règle, les images sont des ronds (`--round: 50%`), tout le reste est droit (`--radius: 0`).

**Mouvement (à implémenter en phase 2)** : easing `ease.out` pour « napper », `ease.inOut` pour la transition de page ; durées 0,6 s (petit) à 1,1 s (rond de section). Hovers, trois traitements : CTA = inversion de couleur par recouvrement (déjà en transition de couleur), nav et liens = soulignement qui se dessine, lignes d'index et de carte = décalage du texte de 0,4 em. **Repos** : la Margherita en ronds concentriques tourne très lentement (un tour en 120 s, une seule horloge GSAP), arrêtée hors écran et en mouvement réduit.

## Plan de composition

Accueil (familles différentes) :
```
HERO rosso (poster)     [PIZZERIA / TREVIGLIO ......][rond photo]   devise | [Réserver 081..][Carte]   barre : four, services, fermé lundi
COUCHES bianco (paire)  [titre + lede + liste 3 ingrédients]  [Margherita concentrique]
INDEX verde (index)     CHAPITRE ........................ 25 plats / 11 € à 19 €   (5 lignes)
FOUR bianco (asymétrie) [rond 08 grand] [rond 04 petit décalé]  [titre + lede]
APPEL rosso (final)     [À TABLE + 081 57 07 90 + bouton]  [horaires]   puis pied verde : TREVIGLIO géant, 4 colonnes
```
Carte : en-tête rosso, puis un chapitre par couche (bianco, verde, bianco, rosso, bianco, verde), chacun en liste index 2 colonnes avec un rond photo en tête. Le Margherita et le Treviglio sont mis en accent. À propos (« Le four ») : en-tête verde, texte + 4 ronds décalés (bianco), citations (rosso). Réservation : en-tête rosso, téléphone géant, formulaire `mailto:`, horaires, adresse (bianco). 404 verde : « Il manque une couche », la Margherita sans basilic (centre en pointillés).

Mobile 390 : titre à 4,6 rem sur deux lignes, rond de 11 rem décalé en haut à droite derrière le titre, boutons empilés, listes à une colonne, navigation de trois liens sans burger, mark masqué.

**Test de généricité** : « un modèle atterrirait-il sur un hero rouge ? » Oui pour le rouge, non pour le reste. Changé : pas de serif crème, pas de carte en pavage, pas d'eyebrow sur les titres, pas de 01/02/03, photos en ronds plutôt qu'en rectangles flous (elles font 300 px).

## Sur-utilisation de la skill

1. **Trois concepts, trois territoires, notés, ancre, test de l'échange** : tableau ci-dessus (matière, lieu, service). [coché : § Trois concepts]
2. **Aucun exemple travaillé** (braise qui refroidit, pavage, gril, cadre, solde, phrase unique) : le concept est une garniture, aucun n'y correspond. [coché]
3. **Concept Card exacte, verbe compris** : § Concept Card, verbe « napper ». [coché]
4. **Concept au pied, carte, réservation, 404** : pied verde `src/components/Footer.astro`, carte en chapitres par couche `src/pages/carte.astro:21`, réservation en rosso/bianco `reservation.astro`, 404 « Il manque une couche » `404.astro`. [coché]
5. **Moment signature et recette** : « napper », clip-path circle + `#curtain` colorié (phase 2) ; à ce stade, le signe statique est la Margherita concentrique `.margherita` dans `site.css`. [prévu, non réalisé]
6. **Palette 4 à 6 rôles, références** : `src/styles/tokens.css:6-10`, références dans le commentaire de tête. [coché]
7. **Aucun des « defaults to avoid »** : pas de hero centré sur dégradé, pas de 3 cartes égales, pas de dégradé violet, pas de crème + terracotta serif (bianco froid, rosso saturé, grotesque), pas d'acide sur noir, pas de verre dépoli, pas d'eyebrow sur chaque titre. [coché]
8. **Test de généricité** : § Plan de composition. [coché]
9. **Détails 7 à 8** : sélection `::selection` rosso/bianco (`site.css:9`) ; focus dans l'accent `:focus-visible` (`site.css:8`) ; favicon de l'identité `public/favicon.svg` ; OG `public/og.png` (capture du hero 1200 x 630) ; pied composition finale ; 404 dans le concept. [coché]
10. **Polices** : Tanker 400 + General Sans 400/600 en woff2 dans `public/fonts` (3 fichiers, 66 Ko), 2 préchargées (`Base.astro`). [coché]
11. **Échelle fluide unique, grands sauts** : `tokens.css` `--t-mega` à `--t-xs`, rapport mega/body environ 10. [coché]
12. **Display réglé** : `.display` (`site.css`), interlettrage et interligne par taille, `text-wrap: balance`. [coché]
13. **Corps et UI** : 16 à 18 px, interligne 1,55, mesure 58ch (`.prose`), UI 13 à 14 px. [coché]
14. **Typographie française** : apostrophes courbes (passe Python), insécables avant « ! » dans la devise et avant « € » (`euroEntier`), guillemets absents. À vérifier en phase 3 : « 12 h 30 ». [coché partiel]
15. **Grille, lignes fortes, cadre** : 12 colonnes, lignes à la gouttière et colonne 9 ; pas de cadre quatre coins (équivalent : aplats pleine largeur par couche, justifié par le concept). [coché]
16. **Famille de section au plus une fois par page** : accueil = poster, paire, index, asymétrie, appel (5 familles). [coché]
17. **Hero en 3 s** : nom, cuisine, action « Réserver 081 57 07 90 » dans le premier écran (capture 1440 x 900 lue). [coché]
18. **Mobile 390 recomposé** : capture lue ; débordement horizontal 0 sur les 5 pages ; rond décalé derrière le titre, boutons empilés, listes en une colonne. Pas de strip `overflow-x` : aucune séquence en filmstrip dans ce concept. [coché]

Mesure du hero (rects `left, top, right, bottom`) : 1440 x 900 h1 33,144,938,633 / disque 1023,144,1407,528 / CTA 736,723,1407,775 ; 1280 x 720 h1 30,104,833,571 / disque 904,104,1250,450 ; 1024 x 768 h1 26,161,665,540 / disque 722,161,998,438 ; 390 x 844 h1 16,293,374,455 / disque 198,141,374,317. Aucun `.display` à moins de 16 px du bord.

### Phase 2 (mouvement et interactions)

19. **Menu mobile accessible** : bouton « Menu » `aria-expanded` + `aria-controls="menu"` (`src/components/Header.astro:17`), couche verde plein écran nappée depuis le bouton, focus piégé dans l'en-tête, Échap ferme et rend le focus (`src/motion/menu.ts:20,39,46`) ; test Playwright 390 : `aria-expanded` true puis false, focus sur « Accueil » à l'ouverture, 8 Tab restent dans l'en-tête, focus rendu à `.menu-btn`. [coché]
20. **Engine verbatim** (`src/engine/` inchangé), `astro.ts`, `transition:persist` sur `#curtain` (`Base.astro:69`), `transition:animate="none"` sur `<html>` (`Base.astro:37`) ; `#gl` et `#cursor` n'existent pas (ni GL ni follower, décision écrite). [coché]
21. **Une horloge** : rotation par `gsap.ticker.add(tick)` (`margherita.ts:38`), vitesse de défilement par `onScroll` de l'engine ; grep `addEventListener('scroll'` et `requestAnimationFrame` dans `src/motion`, `src/components`, `src/pages` : 0. [coché]
22. **Code de page dans `onPage()` avec nettoyage** : `margherita.ts` (IntersectionObserver, pointermove, pointerenter rendus) et `menu.ts` (clavier, clic, matchMedia rendus). [coché]
23. **Aucune CSS `transform` sur élément GSAP** : grep `transform` dans `site.css` = seulement `text-transform` ; rotation et clip posés par GSAP sur `.hero__ring`, `.hero__disc .disc`, `.margherita`, `.curtain__panel`, `#menu`. [coché]
24. **Module pilote** `src/motion/margherita.ts` : une variable `spin` (angle de la Margherita) distribuée aux `[data-spin]`, accélérée par le défilement, inclinée par le pointeur (`lean`, ligne 89), `startIdle()` (ligne 35) appelé depuis `initMargherita()` lui-même appelé une fois par `setup.ts`. [coché]
25. **Loader décidé : non** (Concept Card) ; aucun composant ni `role="status"`. [coché]
26. **Transition du concept** (`margherita.ts:60`) : sauce, mozzarella, basilic nappent l'écran depuis le clic (0,7 s + 2 × 0,12 s = 0,94 s), puis se retirent en anneaux concentriques vers le centre (0,62 s + 2 × 0,09 s = 0,80 s) : la Margherita vue de dessus ; captures intermédiaires lues (rideau en cours : anneau rouge, blanc, rond vert). [coché]
27. **Intro** : `.hero__bar` en `data-intro` (`index.astro:24`), la pizza du hero se pose en rond qui grandit en tournant d'un quart (`margherita.ts:94`), l'anneau apparaît à 0,6 s ; titre et CTA jamais cachés (LCP). Capture 1440 lue à 2 s : composition complète. [coché]
28. **Épinglages** : aucun (sans objet, pas de scène épinglée). [coché]
29. **Repli statique** : en mouvement réduit, `initMargherita()` sort immédiatement (pas de rotation, pas de nappe, l'engine fond le rideau) ; aucun état caché en CSS hors `.motion` ; test réduit : `lenis` false, `motion` false, 0 élément caché. [coché]
30. **Copies décoratives** : l'anneau `svg.hero__ring` en `aria-hidden="true"` (Margherita, ingrédients et prix déjà dits dans la page). [coché]
31. **Easing** : `ease.out` (nappe), `ease.inOut` (rideau), `ease.soft` (anneau), CSS `--ease-nappe` = courbe expo.out ; staggers 90 à 160 ms sur 3 couches seulement (grands objets, assumé), SplitText de l'engine pour les titres. [coché]
32. **Un traitement par rôle, 3 au total, dans le verbe** : CTA = la couleur inverse se nappe en rond depuis le point d'entrée du pointeur (`.btn::before`, `--x/--y`) ; nav et liens texte = trait qui se dessine (nav) ou s'épaissit (liens) ; lignes d'index = glissement de 1,6 rem + rond de sauce qui se pose. Test : `::before` à `circle(150% at 118px 26px)` au survol. [coché]
33. **Hover sous `(hover: hover)`**, même état sur `:focus-visible`, `:active` présent (`scale: 0.97`, opacité, glissement) ; transitions CSS conservées à 0,01 ms en réduit, donc états visibles. [coché]
34. **Liens texte soulignés au repos** : `.textlink`, `.big-tel` (trait à 45 %, plein au survol). [coché]
36. **Repos** : l'anneau du hero et les Margherita tournent d'un tour en 120 s ; test : `transform` de l'anneau différent à 1,5 s d'écart, idem sur la 404. Mesure `idleMotion` par le shoot en phase 3. [code prêt]
37. **Curseur natif** toujours visible (pas de follower) ; rien ne dépend du hover au toucher (pointer listeners filtrés par `isTouch()`). [coché]
38. **Pas de blur animé**, pas de `box-shadow` au scroll, aucun `will-change`. [coché]
39. **Réduit** : ni Lenis, ni GL, ni scrub, ni loader (test : `html` sans `lenis` ni `motion`, 0 élément caché). [coché]
40. **GL** : sans objet, décision écrite (Concept Card) ; lignes `// GL` de l'engine sans effet (aucun `.gl-canvas`). [coché]
44. **Skip link** premier élément du `<body>` ; anneau de focus 3 px `--c-accent` par couche (bianco sur rosso, rosso sur bianco, #ffb59f sur verde). [coché par le code, mesure phase 3]
47. **Cibles** : en-tête 390 mesuré « Treviglio » 81 × 44, « Réserver » 89 × 44, « Menu » 81 × 44 ; `.btn` 52 px. [coché]

Finitions : `::selection` suit la couche (`--c-fg` sur `--c-bg`) ; favicon SVG Margherita + `favicon-32.png` et `apple-touch-icon.png` (180 px) générés depuis le SVG ; horaires en espaces insécables (« 12 h », « 17 h 30 ») ; pied KYW souligné au survol et au focus.
