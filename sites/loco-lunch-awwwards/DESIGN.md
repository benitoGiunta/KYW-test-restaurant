# DESIGN.md : Loco (Loco Lunch), variante awwwards

## Brief
- Sujet : Loco, comptoir de lunch à emporter, Rue de Bruxelles 80, Namur. 15 recettes en wrap, sandwich ou salade, trois niveaux de prix (5,50 à 11 €), lundi au vendredi 11 h à 14 h. Réservation du lunch par téléphone avant 11 h, retrait au comptoir. Business lunch dès 5 personnes (e-mail, veille avant 14 h).
- Publics : actifs du centre de Namur à midi (vite, sans file), habitués, équipes qui commandent pour une réunion.
- Métier du site : choisir une recette, appeler avant 11 h, savoir où et quand. Pas de réservation de table.
- Ressources : 12 photos de cuisine et de salle (aucune de plat fini), logo et 4 tuiles de l'identité (L rose/vert, O vert/orange, C brique/rose, fleur bleu/jaune).
- Contraintes : statique, `base` /loco-lunch/awwwards/, pas de backend.
- Hypothèses : voir `src/data/site.ts` (pas d'avis, pas de soupes, pas de date d'ouverture, horaires du site client, pas de parking inventé).

## Concepts (trois territoires)
| # | Territoire | Phrase | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|
| A | Matière et identité (carrelage de la cuisine + blocs du logo) | « Carreaux fous » : le site est un mur de carreaux, un carré de couleur par humeur, quinze recettes = quinze carreaux. | Logo en 4 blocs L-O-C-O, carrelage blanc de la cuisine (photos 02, 12), 15 recettes | 4 | 5 | 5 | 1 |
| B | Nom / étymologie | « Loco = fou » : tout dérape un peu (lettres qui se décalent, mots qui s'échappent). | Sens espagnol du nom | 3 | 4 | 4 | 3 |
| C | Rythme horaire | « Le coup de midi » : une horloge 11 h à 14 h qui pilote la page. | Fenêtre 11 h à 14 h, réserver avant 11 h | 3 | 4 | 3 | 4 |

Choix : A, parce qu'elle part de ce que le client possède déjà (un système de blocs carrés) et tient du héros au pied. Test de l'échange : la phrase échoue avec un autre restaurant (le logo 2 x 2 et les 15 recettes sont à Loco). Écartés : B fournit le ton de la copie (« Aucune n'est sage »), C fournit la mention « Avant 11 h, on réserve. À midi, on retire. ».

## Concept Card
- Idée : le site est un mur de carreaux ; chaque section est un carreau d'une couleur de l'identité Loco.
- Métaphore : le carrelage blanc de la cuisine, devenu coloré comme le logo (4 blocs carrés).
- Signature (et recette) : la mosaïque 2 x 2 du héros dont les carreaux se retournent un à un (motion.md, flip par stagger) puis le mur de 15 carreaux qui se retourne au scroll ; phase 2.
- Émotion (3 premières secondes) : un coup de couleur franc, drôle, appétissant, on lit « Loco, lunch, Namur, appeler ».
- Verbe : retourner (un carreau se retourne sec, sans fondu).
- Capture : le héros rose avec « Loco » en méga et la mosaïque 2 x 2 de l'identité.
- Ancre : logo en blocs L-O-C-O, 15 recettes sur 3 paliers de prix, carrelage de la cuisine.
- Théâtre : loader non (comptoir à emporter, le visiteur veut l'horaire et le téléphone, la transition de page suffit) ; GL non (les couleurs plates et les photos nettes font le travail, aucun gain pour un lunch).

Du héros au pied : mosaïque (accueil), mur des 15 carreaux, paliers colorés de la carte, 404 « Il manque un carreau », pied avec L-O-C-O en quatre carreaux colorés, favicon et OG en 2 x 2.

## Système
- Palette (rôles) : `ground` rose #F6B1AD (carreau L) ; `ink` vert-noir #14261A ; `muted` #573D3A ; `line` ink à 28 %; `accent` #A81D0A ; `curtain` #14261A. Humeurs : vert #3B5B43 (texte #FCD5D1, accent jaune), jaune #E6D500 (accent bleu #1E5A7C), noir #0E0E0E (texte #F6EFE6, accent jaune). Références : aplats du logo Loco et des tuiles fournies. Défaut n° 1 (crème, serif, terracotta) évité : fond rose franc, sans serif display.
- Typo : Clash Display 600/700 (display, titres, prix) et General Sans 400/500 (corps, UI), Fontshare, `font.mjs`. Échelle fluide `--t-mega` 5 à 20 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 18 px, `--t-s` 14 px, `--t-xs` 12 px. Display : interlettrage -0.025 à -0.04em selon la taille, interligne 0,8 (méga) à 1, `text-wrap: balance`. Prix `tabular-nums`, espaces insécables « 5,50 € », « 11 h ».
- Grille : 12 colonnes (gutter fluide), lignes fortes : bord gauche du gutter et colonne 8 (texte/mosaïque). Humeurs d'espacement : serré (`--u` x 4), standard (x 7), haut (x 10). Rayon 0 partout (carreaux).
- Mouvement (phase 2) : eases `ease.out|inOut` de l'engine ; durées 0,25 s (survol), 0,6 à 0,7 s (transition). Verbe : retourner. Hovers : CTA = décalage de -4px avec ombre dure ; carreau = translation + rotation -1,5° ; liens texte = soulignement qui s'épaissit ; nav = soulignement qui se remplit. Repos : la mosaïque du héros se retourne lentement une tuile à la fois (idle driver, phase 2).
- Plan de composition (accueil) : héros = poster (texte + mosaïque 2 x 2) ; mur = grille 5 x 3 ; cuisine = paire asymétrique ; façade = média plein cadre ; heures = statement + données ; pied = L-O-C-O en 4 couleurs. Carte : liste index par palier (3 humeurs), bloc « Et aussi » (paire). Histoire : statement, paire, valeurs, bande filmstrip, appel. Réservation : étapes en 3 cases, infos pratiques, pied d'appel. Mobile 390 : mosaïque sous le texte, mur 3 colonnes, prix du palier en ligne, filmstrip en `overflow-x` + `scroll-snap`.
- Test de généricité : un modèle atterrirait sur crème/serif/hero photo plein écran ; changé en rose franc, aplats colorés, mur de 15 carreaux, titres Clash.

## Sur-utilisation de la skill (phase 1)
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. Aucun exemple travaillé de concepts.md (ni braise, ni pavage de carte, ni solde, ni cadre).
3. Concept Card exacte : ci-dessus, verbe « retourner ».
4. Concept au pied (`Footer.astro` L-O-C-O en 4 couleurs), carte (`carte.astro`, humeurs par palier), réservation (étapes en cases), 404 (`404.astro`, mur avec un trou).
5. Moment signature : mosaïque du héros qui se retourne, recette flip/stagger de motion.md (phase 2).
6. Palette 4 à 6 rôles, références réelles : `tokens.css:1-3,12-30`.
7. Defaults évités : pas de crème+terracotta, pas d'acide sur noir (jaune seulement en accent, sur le noir du logo), pas de dégradé, pas de verre, pas d'eyebrow systématique, pas de 01/02/03 décoratif (les chiffres des étapes sont de vraies étapes), pas d'Inter/Fraunces/Instrument/Playfair.
8. Test de généricité : ci-dessus.
9. 7 à 8 : sélection (`engine.css` ::selection), focus dans l'accent (`:focus-visible` accent par humeur), favicon 2 x 2 (`public/favicon.svg`), OG composée (`public/og.png`), pied en composition, 404 dans le concept ; OG/icônes à raffiner en phase 3.
10. Polices : 4 fichiers WOFF2 (`public/fonts`), 2 préchargés (`Base.astro`).
11. Échelle fluide unique : `tokens.css`, sauts 20 rem / 6,5 rem / 3,4 rem / 1,75 rem.
12. Display réglé : `site.css` `.display*` (interlettrage par taille, interligne, balance).
13. Corps 16 à 18 px, interligne 1,5, mesure 62ch ; UI 12 à 14 px ; contrastes calculés par humeur (vert/rose 5,5, noir/crème élevé).
14. Typographie française : insécables dans `site.ts` (`euro()`), apostrophes courbes, « » absentes.
15. Grille 12 colonnes (`.grid`), lignes fortes, cadres 2 px (`.cadre`) comme équivalent des quatre coins.
16. Une famille de section au plus une fois par page : vérifié par plan.
17. Hero en 3 s : nom, offre, horaire, téléphone au-dessus de la flottaison (mesure ci-dessous).
18. Mobile 390 recomposé : `site.css` media 720/860 ; mesures : h1 [16,96,358,79], mosaïque [16,392,358,358], scrollWidth 390 (journal `.logs/loco-mesure.log`).
Mesure hero (x, y, l, h) : 1440 h1 [33,181,788,255] mosaïque [854,121,554,554] ; 1280 h1 [30,147,699,228] ; 1024 h1 [26,111,556,185] ; aucun `.display` sous le gutter, aucun débordement horizontal (1440 et 390, 4 pages).

## Mouvement réalisé (phase 2)
- Module pilote `src/motion/carreaux.ts` : une variable, la bascule (vitesse de défilement lissée) + pointeur décalé (`src/motion/idle.ts`, `startIdle()`), distribuée à la mosaïque du héros (penche vers le pointeur, ±10°), au mur des 15 carreaux (vacille avec la vitesse après sa cascade d'entrée) et à la mosaïque de la 404.
- Signature : la mosaïque 2 x 2 entre carreau par carreau (`rotationY` -90 à 0, stagger 0,12 s, `ease.out`), puis au repos deux carreaux échangent leur place en se retournant sur la tranche toutes les 2,2 s (pause hors écran). Le mur des 15 recettes se retourne en cascade (`rotationX`, stagger grille 0,05 s) à son entrée. 404 : le carreau manquant (pointillés) change de place de la même façon.
- Transition « carreaux » (`setup.ts`) : huit carreaux de l'identité (4 x 2, 2 x 4 au téléphone) se retournent pour couvrir (0,77 s) puis découvrir (0,84 s). Pas de loader (Concept Card).
- Repos : décidé et actif (échange de carreaux). Mouvement réduit : rien n'est lancé, mosaïque et mur peints à plat, transition en fondu 0,2 s de l'engine.

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : `motion/menu.ts` (`aria-expanded`, dialog plein écran, focus piégé Tab/Maj+Tab, Échap, focus rendu) ; mesure 390 : ouvert `true` focus « Fermer », Échap `false` focus `menu-bouton`.
20. [x] Engine copié tel quel, `engine/astro.ts`, `transition:persist="curtain"` (`Base.astro:67`), `transition:animate="none"` sur `<html>` (`Base.astro:37`) ; `#gl` et `#cursor` sans objet (pas de GL, pas de follower).
21. [x] Une horloge : grep `addEventListener('scroll')` et `requestAnimationFrame` hors engine = 0 ; tout par `gsap.ticker` (`carreaux.ts`, `idle.ts`).
22. [x] Code de page dans `onPage()` avec nettoyage (`carreaux.ts:97`, `menu.ts`).
23. [x] Aucune CSS `transform` sur élément GSAP : faces `[data-face]`, `li` du mur, `.curtain__tuile`, conteneurs de mosaïque n'ont aucun transform CSS ; les survols de `.carreau`/`.btn` passent par `translate`/`rotate` sur des éléments que GSAP ne touche pas.
24. [x] Module pilote avec `startIdle` et pointeur (`carreaux.ts:49`, `:89`).
25. [x] Loader décidé : non (Concept Card), aucun `#loader` ni `role="status"`.
26. [x] Transition du concept ≤ 1 s par sens : 0,77 s / 0,84 s (`setup.ts`), mesurée 1675 ms aller-retour avec chargement.
27. [x] Intro `data-intro` + `data-split="lines"` sur chaque h1 (5 pages), mosaïque jouée dans `intro` ; capture 1440 à 2,5 s : h1 et mosaïque complets.
28. [x] Épinglages : aucun (sans objet).
29. [x] Repli statique : en réduit, mosaïque 2 x 2 et mur 5 x 3 à plat, aplats dessinés ; mesure `hidden=0`, `transform: none` sur le mur.
30. [x] Copies décoratives : rideau `aria-hidden`, mosaïque `aria-hidden="true"` (images décoratives), aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.out|soft|inOut` + `power3.in` pour la tranche), durées du tableau Timing, stagger 0,05 à 0,12 s (mosaïque 4 éléments ; 404 plafonné à 0,9 s / 16).
32. [x] Trois traitements : carreau qui se soulève avec ombre dure (CTA et carreaux du mur), soulignement qui s'épaissit ou se remplit (liens, nav), glissement du titre de recette (carte, non lien).
33. [x] Hover sous `@media (hover: hover)` (`site.css:165`), même état sur `:focus-visible` (`site.css:175-180`), `:active` présent, aucune durée requise (visible en réduit).
34. [x] Liens texte `.lien` soulignés au repos.
35. [ ] `hover.noHoverChange` : à prouver par `report.json` (phase 3) ; lien du pied KYW souligné au survol et au focus.
36. [~] `idleMotion` : échange de carreaux toutes les 2,2 s (contrôle Playwright : ordre des tuiles changé en 4,6 s) ; `report.json` en phase 3.
37. [x] Curseur natif visible, pas de follower ; rien ne dépend du survol au toucher.
38. [x] Pas de blur animé, pas de `box-shadow` au scroll (ombres uniquement au survol/focus), pas de `will-change` permanent.
39. [x] Réduit : pas de classe `motion`, pas de Lenis (`lenis=false`), pas de scrub, pas de loader, `hidden=0`.
40. [x] GL sans objet, décision écrite (Concept Card), lignes `// GL` supprimées de l'engine.
41. [x] Sans objet (pas de GL).
44. [x] Skip link en premier (`Base.astro`), anneau de focus accent partout (`engine.css:33`), carreaux avec anneau intérieur.
45. [ ] Contraste AA : à mesurer en phase 3.
46. [x] Texte réel partout (SplitText garde le texte, aucun canvas).
47. [x] Cibles : `.btn` `min-height: 44px` (« Commander », « Appeler ») ; carreaux ≥ 70 px au téléphone.
