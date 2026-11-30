# Parfums d'Asie, variante awwwards : DESIGN

## Brief
- Sujet : restaurant chinois et thaïlandais, Rue Patenier 11, 5000 Namur (Salzinnes), tél. 081 73 88 22. Ouvert tous les jours midi 11 h 30 à 14 h 30 et soir 17 h 30 à 23 h, mardi midi fermé.
- Publics : midi (lunch 9 €, travail), soir (familles, anniversaires, dîners d'affaires), voisins de Salzinnes, plats à emporter. Métier du site : appeler pour réserver, lire la carte, venir.
- Ressources : 116 plats numérotés avec prix réels, 4 menus + lunch, 7 photos de salle utilisables (aucune de plat ni de façade ; 08 écartée : visages ; logo et cachet trop petits).
- Contraintes : statique, base `/parfums-d-asie/awwwards/`, pas de backend (tel:, mailto:).
- Hypothèses : histoire, équipe, avis, baseline, boissons, desserts inconnus : non affichés (rien d'inventé, aucun placeholder). Parking, accessibilité : « à confirmer, illustratif ».

## Concepts (trois territoires)
| | Concept | Territoire | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|
| A | **Le numéro** : chaque plat s'appelle par son chiffre, le site est un jeu de numéros | langage de la carte | 4 | 5 | 5 | 2 |
| B | **La lanterne** : la vitrine allumée sur la rue Patenier le soir (caractère shou des lanternes) | lieu, décor | 3 | 4 | 4 | 3 |
| C | **Deux services** : midi et soir, le site change de lumière selon l'heure | rythme horaire | 4 | 3 | 4 | 4 |

Ancres : A = 116 plats numérotés (01 à 104 avec variantes A/B), menus qui citent des numéros ; B = lanternes ajourées de la photo hero ; C = horaires midi/soir, mardi midi fermé.
Test de l'échange : A ne tient pas avec un restaurant sans carte numérotée ; B et C tiennent chez n'importe quel restaurant asiatique ou à deux services.
**Choix : A** (meilleure adéquation, ancre unique). B ne fournit que le favicon (cadre orange) et la teinte du rideau ; C : horaires en deux colonnes midi/soir.

## Concept Card
- **Idée** : le numéro suffit. Tout le site est un système de numéros : plats, plages de la carte, téléphone.
- **Métaphore** : le bon de commande, le chiffre que l'on énonce.
- **Signature (et recette)** : l'odomètre. Le numéro du hero roule (31, 55, 45, 100) comme un compteur (motion.md, texte roulant par masque clip-path + translate) ; chaque numéro de plat s'y accorde au survol (phase 2).
- **Émotion (3 premières secondes)** : chaleur de salle le soir, un chiffre orange énorme face au nom, le téléphone cliquable.
- **Verbe** : appeler (composer un numéro).
- **Capture** : hero « PARFUMS D'ASIE » + « 31 » orange + photo de vitrine aux lanternes.
- **Ancre** : 116 plats numérotés ; lunch = 15 numéros ; menus citant 31, 55, 45, 100.
- **Théâtre** : loader non (le téléphone est à l'écran dès le premier paint) ; GL non (l'odomètre et le rideau fuchsia suffisent, photos de 750 px peu adaptées au GL).

## Système
- **Palette** : ground `#1A110F` (cuir des banquettes, photos 02/07), ink `#F2E7DA` (nappe, porcelaine), muted `#BBA698`, line `rgb(242 231 218 / .18)`, accent `#FF6A2C` (serviettes orange, photo 05), curtain `#D81B60` (coussins fuchsia, photo 01), LED `#35C3EE` (comptoir, photo 06, réservé). Section « papier » `#F2E7DA` pour les formules (le ticket). Défaut crème + terracotta écarté : fond sombre, la crème n'est qu'une section.
- **Typo** : Big Shoulders Display 800 (condensée : chiffres, titres, majuscules), Schibsted Grotesk 400/600 (texte). 3 woff2, 2 préchargés. Échelle fluide `--t-mega` (15rem max) à `--t-xs`. Display : interlettrage -0,015em, interligne 0,88, text-wrap balance. Corps 16-18 px, interligne 1,6, mesure 62ch. Prix tabulaires, insécables « 11,00 € », « 11 h 30 », apostrophes courbes.
- **Grille** : 12 colonnes (1 colonne sous 900 px), lignes fortes aux colonnes 5 (carte) et 9 (hero, pied). Rayon 0. Espacements : serré (liste carte), aéré (statement), dense (formules), plein cadre (photo).
- **Mouvement (phase 2)** : ease out ; odomètre 0,6 s ; rideau fuchsia entre pages ; hover plat : le numéro roule ; CTA : fond qui se remplit ; nav : soulignement qui entre (déjà en CSS) ; liens texte soulignés au repos. Repos : le numéro du hero change toutes les 4 s (coupé hors écran et en reduced motion).
- **Plan de composition** : accueil = poster / statement / index de plages / données (formules papier) / paire asymétrique + horaires / pied affiche (téléphone à 15rem). Carte = index à colonne collante. Maison = texte + mur de photos. Réservation = affiche du téléphone + infos. 404 = « 404 » orange. Mobile 390 : titres à 24-26vw, numéro sous le titre, index en 2 colonnes, formules empilées, saut de familles en bande `scroll-snap`.
- **Test de généricité** : hero centré sur dégradé non ; trois cartes non ; eyebrow sur chaque titre non ; 01/02/03 décoratifs non (les numéros sont le contenu). Un modèle générique n'aurait pas la carte comme index de plages.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Concepts.
2. Aucun exemple travaillé de concepts.md (ni braise, pavage, solde, cadre).
3. Concept Card au format exact : § Concept Card.
4. Concept au pied (`Pied.astro`, téléphone en affiche), à la carte (`.plat__n`), à la réservation (`.gros`), à la 404 (`404.astro`).
5. Moment signature : odomètre (phase 2) ; état statique `.hero__bonnum` dans `site.css`.
6. Palette 6 rôles, références photos 01, 02, 05, 06 : § Système.
7. Défauts écartés : voir test de généricité ; fond sombre non acide ; ni verre ni dégradé violet ; polices hors liste de réflexe.
8. Test de généricité : fait ci-dessus.
9. Détails 7 vers 8 : sélection fuchsia (`::selection`, site.css), focus orange (`:focus-visible`), favicon « 31 » (`public/favicon.svg`), OG du hero (`public/og.png`), pied en affiche, 404 dans le concept.
10. Polices : `public/fonts/` (3 fichiers), `@font-face` dans tokens.css, préchargements dans Base.astro.
11. Échelle fluide unique `--t-*` (tokens.css), grand saut mega/body.
12. Display réglé : `.display` (site.css) : interlettrage, interligne, balance.
13. Corps 16-18 px ; UI 12-14 px ; `--c-muted` AA sur le fond.
14. Typographie française : `eur()` dans site.ts (insécables), « 11 h 30 », apostrophes courbes, « œ ».
15. Grille 12 colonnes, lignes fortes col. 5 et 9 ; pas de cadre quatre coins (justifié : hors concept, les filets horizontaux du bon le remplacent).
16. Famille de section au plus une fois par page : accueil = poster, statement, index, données, paire, pied.
17. Hero en 3 s : mesuré 1440x900, h1 et CTA « Appeler » dans la flottaison (log `.logs/pda-mesure.log`).
18. Mobile 390 : scrollWidth 390 sur 4 pages (`.logs/pda-mesure.log`), titres 24-26vw, saut en bande scroll-snap.

### Phase 2 (mouvement et interactions)
Décisions : pas de loader (inchangé), pas de GL ; curseur natif seul (pas de follower : le concept est au clavier téléphonique, pas au pointeur). Repos : l'odomètre change de numéro toutes les 4 s et ses roues respirent (au plus 0,06 cran), pointeur ± 0,05 cran ; pause hors écran et onglet caché.
19. [x] Menu mobile : `Header.astro` (bouton `.top__menu`, `aria-expanded`, `aria-controls`), `motion/menu.ts` (focus piégé Tab/Maj+Tab, Échap, focus rendu, fermeture au clic et au passage desktop), calque plein écran `motion.css` § Menu ; mesuré 390 : 390x844, focus « La carte », Échap → `aria-expanded=false`, focus sur `.top__menu` (`.logs/pda-aw2-check4.log`).
20. [x] Engine verbatim (`src/engine/*`), `astro.ts`, `transition:persist="curtain"`, `transition:animate="none"` sur `<html>` (`Base.astro`) ; ni `#gl` ni `#cursor` (sans objet).
21. [x] Une horloge : `grep addEventListener('scroll')|requestAnimationFrame` dans `src/motion`, `components`, `pages` = 0 ; odomètre et repos au `gsap.ticker` (`numero.ts`, `idle.ts`).
22. [x] Code de page dans `onPage()` avec nettoyage (`numero.ts`, `menu.ts` : écouteurs retirés, ticker retiré, texte d'origine rendu).
23. [x] Aucune CSS `transform` sur un élément GSAP : `.curtain__panel` (clip-path), `.curtain__num`, `.odo__piste`, `[data-odo-txt]` sans transform CSS ; les `.roll` et `.lien-nav::after` sont en CSS seule.
24. [x] Module pilote `src/motion/numero.ts` (variable : le numéro composé ; distribuée à l'odomètre, au texte du plat, au rideau de l'accueil), `startIdle()` (`idle.ts`), pointeur et clic.
25. [x] Loader décidé : aucun (Concept Card § Théâtre), pas de composant ni de `role="status"`.
26. [x] Transition du concept (`setup.ts`) : le bon sort de l'imprimante, panneau fuchsia en clip-path 0,8 s, numéro de la page visée (116 carte, 11 maison, 081 réservation, numéro courant pour l'accueil) ; aller 0,85 s, retour 0,9 s ; mesuré `curtain mid visible num=116` puis `hidden`.
27. [x] Intro : `data-split="lines" data-intro` sur chaque h1, `data-reveal` intro sur bon, média, bas du hero (`index.astro`) ; premier frame : nom, 31 orange, deux CTA.
28. [x] Épinglages : aucun scrub ni pin (seuls les sticky CSS de la carte).
29. [x] Repli statique : `html:not(.motion)` garde le numéro imprimé « 31 » (pas de roues), rien de caché (`reduced hidden=0 num=31`), roulements remplacés par un soulignement, rideau en fondu de l'engine.
30. [x] Copies décoratives (`.roll > span + span`) en `aria-hidden="true"`, jamais dans un titre.
31. [x] Une famille : `ease.out/inOut/soft` en JS, `--e` (power3.out) en CSS ; durées 0,25 à 0,9 s ; stagger 60 ms entre roues.
32. [x] Trois traitements : le numéro roule (plats, plages, téléphones), le bouton se remplit depuis le bas, le trait se trace (nav, pied, saut de familles).
33. [x] `:hover` sous `@media (hover: hover)` seulement (`grep -c ':hover' site.css` = 0), même état sur `:focus-visible`, `:active` présent, variante soulignée en mouvement réduit.
34. [x] Liens de texte soulignés au repos, trait épaissi à l'accent au survol (`motion.css` § 3).
37. [x] Curseur natif, aucun contenu au survol seul (l'odomètre tourne seul au toucher).
38. [x] Ni blur, ni box-shadow au scroll, aucun `will-change` posé.
39. [x] Réduit : `motion=false lenis=false roues=0 hidden=0` (`.logs/pda-aw2-check4.log`).
40. [x] GL sans objet (décision écrite, Concept Card) ; lignes `// GL` absentes de l'engine.
44. [x] Skip link premier (`Base.astro`), anneau orange partout, encre sur papier.
47. [x] « Réserver », « Appeler », bouton Menu ≥ 44 px ; liens du pied, du saut et de la nav à 44 px sous `(pointer: coarse)`.
À prouver en phase 3 par `report.json` : 35, 36, 41, 45 et la confirmation de 44 et 47.
