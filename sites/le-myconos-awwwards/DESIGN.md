# DESIGN.md : Le Myconos, variante awwwards (phase 1)

## Brief
- Sujet : Le Myconos, restaurant grec familial, 8 rue de la Halle, 5000 Namur, dans le piétonnier. Takis le tient depuis 1986 (mois à confirmer), ses enfants Vangelis et Alexandra sont en cuisine. Tél. 081 23 19 18, réservation par téléphone uniquement (heures d'ouverture), fermé le mercredi, fermetures de fin d'année annoncées au 17/12/2026.
- Publics : midi (actifs du centre), soir (couples, familles, tablées), touristes du piétonnier, habitués de vingt-cinq ans. Métier du site : appeler, lire la carte, venir.
- Ressources : 10 photos du client (salle et terrasse, aucune de plat ; 08 et 09 horodatées 2005, non utilisées), carte 2026 complète, deux menus de groupe, un extrait de presse. Contraintes : statique, `base` /le-myconos/awwwards/, pas de backend.
- Hypothèses : pas d'e-mail (aucun `mailto`) ; pas de lien de réservation en ligne ; aucune donnée fictive en phase 1.

## Trois concepts
| | Idée | Territoire | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|
| A. La nappe dressée | Le site se dresse comme les tables de la ruelle : nappes bleues, blanches, pli de serviette | lieu et matière (terrasse) | Nappes bleues et blanches de la terrasse rue de la Halle (photos 01, 05, 06, 10) | 4 | 5 | 5 | 2 |
| B. Le coup de cognac | Le gigot flambé au cognac grec comme moment de salle : la page s'embrase | métier (feu) | Gigot d'agneau flambé au cognac grec, dès deux couverts | 3 | 4 | 4 | 3 |
| C. Quarante ans de ruelle | La carte comme registre depuis 1986, chiffres d'une maison | temps et lieu | Reprise du commerce en 1986, carte peu changée en vingt-cinq ans | 3 | 3 | 5 | 3 |

Test de l'échange : A échoue avec un autre restaurant (les nappes bleues, la ruelle piétonne et le pli de la serviette bleue des photos sont à lui) ; B tient avec toute maison qui flambe (écarté) ; C tient avec tout restaurant ancien (écarté). Choix : **A**, plus fort et seul à tenir jusqu'au pied. B fournit un détail (ambre des appliques pour la salle), C la mention « Depuis 1986 » en titre d'histoire.

## Concept Card
- **Idée** : le site est une ruelle dressée, section après section, comme la terrasse du Myconos.
- **Métaphore** : une page se lit comme une table qu'on dresse : la nappe bleue, la nappe blanche, la serviette pliée.
- **Signature (et recette)** : la nappe tirée sur la page, de gauche à droite (rideau de transition `motion.md` « curtain wipe », bleu des nappes), et en phase 2 l'entrée des sections nappe en clip-path déplié du pli vers l'angle opposé.
- **Émotion (3 premières secondes)** : on est déjà dans la ruelle, le nom en capitales serrées, le bleu des nappes, le numéro à portée.
- **Verbe** : dresser.
- **Capture** : l'affiche « LE MYCONOS » au-dessus de la ruelle aux nappes bleues, bande bleue en dessous.
- **Ancre** : les nappes bleues et blanches de la terrasse de la rue de la Halle (photos du client).
- **Théâtre** : loader non (un restaurant de quartier doit donner le téléphone en 3 secondes, la nappe tirée suffit) ; GL non (les photos du client sont de 800 px, le shader n'apporterait que du flou).

## Système
- **Palette** (rôles) : `ground` #f4f6fb blanc de nappe ; `ink` #0c1636 bleu nuit de l'enseigne ; `muted` #44507a ; `line` #c5cde3 ; `accent` #1a3fa3 bleu des nappes ; `curtain` #1a3fa3. Sections « soir » : #1d110c brique et bois, texte #f6e3c6, ambre #f2a34a (appliques de la salle, photos 02 à 04). Références réelles : nappes de la terrasse, enseigne bleu nuit de la façade (photo 01), site actuel bleu et blanc.
- **Typo** : Big Shoulders Display 600 à 900 (capitales condensées, écho de l'enseigne et de ses lettres de pierre grecque) pour titres, noms de plats, numéro ; Public Sans 400 à 700 pour le corps et l'interface. Échelle fluide `--t-mega` à `--t-xs` (tokens.css), grands sauts (mega 21 rem au plus, corps 16 à 18 px). Display : interligne 0,84 à 0,95, interlettrage -0,012 à -0,02 em, `text-wrap: balance`. Prix `tabular-nums`, insécables « 24,50 € », « 081 23 19 18 », « «\u00a0 »\u00a0».
- **Grille** : 12 colonnes (4 au téléphone), lignes fortes : colonne 1 (gouttière) et colonne 9 (texte secondaire), jamais de `padding: X 0` sur `.wrap`. Espacements : serré, normal, aéré, entracte. Règle de forme : angle vif, seule diagonale permise = le pli (triangle de serviette, `--pli`).
- **Mouvement (phase 2, livré)** : une famille d'easing (`ease.out` = expo.out pour les entrées, `ease.inOut` pour la nappe tirée ; en CSS `--e-out` = cubic-bezier(0,16, 1, 0,3, 1)) ; durées du tableau Timing (lignes 1,2 s stagger 0,08 ; nappes 1,3 s ; rideau 0,7 s par sens ; survols 0,45 à 0,6 s). Deux traitements de survol, un verbe : **la nappe tirée** (CTA : l'autre nappe glisse depuis la gauche, plein devient contour et inversement ; lignes de plats et d'index : une teinte de nappe glisse sous la ligne) et **le trait tiré** (navigation, logo, numéros de téléphone : trait qui se tire de gauche à droite ; liens de texte soulignés au repos, le trait se retire puis se retire épaissi). Pilote `src/motion/nappe.ts` : une variable, le vent de la ruelle (horloge + pointeur + vitesse de défilement), gonfle les plis de serviette visibles (`--vent`) et fait courir la bande des plats ; chaque `[data-nappe]` se déplie du pli (coin haut gauche) vers l'angle opposé. **État de repos décidé** : le pli de serviette du hero et des sections bat au vent (±32 % de sa taille), la bande des plats glisse lentement ; à zéro en mouvement réduit. Menu plein écran au téléphone (`src/motion/menu.ts`). Pas de loader, pas de GL (décisions de phase 1 maintenues), pas de curseur suiveur.
- **Plan de composition (accueil)** : affiche (nom + baseline + CTA, photo pleine largeur) ; bande bleue ; statement presse ; paire asymétrique sur nappe bleue ; index des plats ; mur de salle en soir (deux photos décalées) ; deux cartes de menu ; horaires sur nappe ; pied en grand « À table. ». Carte : liste index par catégorie, entêtes alternant nappe bleue et nappe blanche à contour. Mobile 390 px : lignes de plats recomposées (nom et prix puis description), navigation de catégories en strip `overflow-x` + `scroll-snap`, nom recalé à 21 vw.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui, sur les 3 premières versions mentales : hero photo plein cadre avec titre dessous (changé : le nom domine en affiche, la photo est la ruelle en perspective, bande bleue), grille de 3 cartes pour les menus (changé : deux menus en filets sans carte), fond sombre « grec » à colonnes blanches (écarté : bleu de nappe réel).

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. Aucun exemple travaillé : ni braise, ni pavage, ni cadre, ni solde (le flambé B n'est pas la braise qui refroidit, et il est écarté).
3. Concept Card au format exact, verbe « dresser » : ci-dessus.
4. Concept au pied (« À table. » sur fond ink avec pli, `Footer.astro`), carte (entêtes nappe bleue ou blanche, `carte.astro`), réservation (numéro en affiche sur nappe, `reservation.astro`), 404 (« Cette table n'est pas dressée », `404.astro`).
5. Moment signature et recette : nappe tirée, `src/motion/setup.ts` (rideau xPercent), phase 2 pour le clip-path des sections.
6. Palette de 6 rôles + soir, références réelles nommées (photos 01, 02 à 04).
7. Défauts écartés : pas de crème + serif + terracotta (blanc bleuté + condensée + bleu), pas d'acide sur noir, pas de dégradé violet ni de verre, pas d'eyebrow ni de 01/02/03, polices hors liste réflexe.
8. Test de généricité : ci-dessus.
9. Détails 7 à 8 : sélection (`::selection` de l'engine, couleur ink), focus dans l'accent (engine.css `:focus-visible`), favicon `public/favicon.svg` (M sur nappe avec pli), OG composée depuis le hero (`public/og.png`), pied comme composition finale, 404 dans le concept.
10. Polices : 2 fichiers woff2 (61 Ko), 2 préchargées (Base.astro).
11. Échelle fluide unique : tokens.css `--t-mega` à `--t-xs`.
12. Display réglé : `.display` (interligne 0,9, interlettrage négatif, balance).
13. Corps 16 à 18 px, UI 13 à 14 px, mesures 38 à 56 car. (`.petit`, `.paire p`).
14. Typo française : insécables dans prix, heures, téléphone, guillemets, apostrophes ’.
15. Grille 12 colonnes, lignes fortes colonnes 1 et 9, pli en coin comme cadre quatre coins équivalent (haut gauche des sections nappe et soir, haut droit du pied).
16. Une famille de section au plus une fois par page : affiche, statement, paire, index, mur, groupes, données, pied (accueil, chacune une fois).
17. Hero en 3 s : nom, cuisine, ville, numéro appelable, carte (accueil, `index.astro`).
18. Mobile 390 recomposé : voir plan ; mesures par script (scrollWidth 390 sur les 4 pages).
19. Menu mobile accessible : `Header.astro` (bouton `aria-expanded`, `aria-controls="menu"`, overlay `hidden`), `menu.ts` (plein écran, focus sur le premier lien, Tab piégé, Échap ferme, focus rendu au bouton, fermeture au passage au bureau). Mesuré à 390 : `aria-expanded` true puis false, overlay 390 × 844, focus « Accueil », piège vrai après 6 Tab, focus rendu à `tete__menu` (script de contrôle, 17/12).
20. Engine verbatim (`src/engine/`, sans GL), adaptateur `astro.ts`, `transition:persist="curtain"` (`Base.astro:72`), `transition:animate="none"` sur `<html>` (`Base.astro:35`) ; ni `#gl` ni `#cursor` (aucun GL, aucun suiveur : sans objet).
21. Une horloge : `grep "addEventListener('scroll'|requestAnimationFrame" src/motion/` vide ; `idle.ts:16` et `nappe.ts:49` sur `gsap.ticker`.
22. Code de page dans `onPage()` avec nettoyage : `nappe.ts:50` (ScrollTriggers tués, ensembles vidés, ligne 65), `menu.ts:7` (écouteurs retirés, ligne 61).
23. Aucune CSS `transform` sur un élément GSAP : `grep transform site.css` ne rend que `text-transform` ; la bande bouge par `style.translate`, les nappes par `clip-path`, le rideau par `xPercent` GSAP sans CSS.
24. Module pilote `src/motion/nappe.ts` : variable `vent` (horloge, pointeur `idle.x`, vitesse), `startIdle()` (`nappe.ts:48`) appelé une fois via `setupMotion`. Mesuré : `--vent` 0,327 au repos puis 0,784 pointeur à droite.
25. Loader : non (décision Concept Card), aucun composant ni `role="status"`.
26. Transition du concept : nappe tirée de gauche à droite puis retirée vers la droite, 0,7 s par sens (`setup.ts`) ; navigation carte vers histoire : rideau retiré en 1,5 s au total (aller + chargement + retour).
27. Intro : `data-split="lines" data-intro` sur chaque h1 (5 pages), `data-reveal="up" data-intro` décalé sur baseline et faits, nappe du hero `data-nappe="intro"` (dépliée à 0,12 s dans la timeline d'intro).
28. Épinglages : aucun (pas de pin ni de scrub ; `.carte-nav` est un `position: sticky` CSS).
29. Repli statique dessiné : `html:not(.motion)` pose la bande sur une ou deux lignes sans copie (`site.css:256-258`) ; sections et photos visibles sans clip (aucun état caché hors `.motion`). Mesuré en réduit : `cachés` = 0, `clip-path` du hero `none`, bande 83 px.
30. Copies décoratives : la bande (trois copies de la liste) est `aria-hidden="true"` ; aucun titre dupliqué.
31. Une famille d'easing (`env.ts` `ease`, `--e-out` en CSS), Timing respecté, stagger 0,06 (menu) à 0,08 (lignes).
32. Deux traitements dans le verbe « dresser » : nappe tirée (CTA `site.css:36-53`, lignes `site.css:107`, `168`) et trait tiré (`site.css:12-31`, `.nl`, `.menu__lien`).
33. Survols sous `@media (hover: hover)` (`site.css:27`, `46`, `64`, `107`, `168`, `241`), même état sur `:focus-visible` (CTA, `.nl`, `.lien`, numéros, liens du menu) ; en réduit l'état final reste visible (nappe pleine, trait épaissi). Mesuré : focus clavier sur le CTA du hero, `::before` à `inset(0px)`.
34. Liens de texte soulignés au repos (`.lien`, 1 px) ; `.kyw-footer__link` souligné au survol et au focus (`site.css:32`).
37. Curseur natif conservé, aucun suiveur ; rien ne dépend du survol au toucher (`:active` remplit le CTA et le réduit à 0,97).
38. Pas de blur, pas de `box-shadow` au défilement ; `will-change: clip-path` posé au début du dépli et retiré à la fin (`nappe.ts`, `deplier`).
40. GL : sans objet, décision écrite (Concept Card « GL non »), lignes `// GL` retirées de l'engine.
44 (code). Lien d'évitement premier dans `<body>`, anneau de focus dans l'accent (blanc sur nappe, ambre sur soir, blanc sur le pied et dans le menu).
47 (code). « Appeler » de l'en-tête et bouton « Menu » à 44 px (mesuré 109 × 44 et 79 × 44 à 390) ; CTA 52 px.
35, 36, 39, 41, 45 : à prouver par `report.json` en phase 3.
