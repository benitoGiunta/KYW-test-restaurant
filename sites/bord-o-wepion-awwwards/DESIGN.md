# DESIGN.md · Bord’O (Wépion, Namur) · variante awwwards « Le bord »

## Brief
- Sujet : Bord’O, « brasserie nouvelle génération » sur les quais de Wépion, vue sur la Meuse, terrasse, ponton privé. Patron : Semih. Cuisine 7 j/7 (lun-sam 12 h-14 h 30 et 18 h 30-22 h 30 ; dimanche 12 h-22 h 30 en continu).
- Publics : déjeuner en semaine, dîners en couple ou en groupe, promeneurs et touristes de la Meuse, plaisanciers (ponton), habitués de la terrasse.
- Métier : réserver (tel d’abord), venir (parking public, plain-pied, ponton), lire la carte (60 plats, 4 à 85 €).
- Ressources : 25 photos du client (salle, terrasse, vue, assiettes, cuisine), logo noir ; aucun avis, aucune presse, aucune équipe hors Semih.
- Contraintes : site statique Astro, `base` /bord-o-wepion/awwwards/, pas de backend (tel, lien externe, mailto).
- Hypothèses : voir `src/data/site.ts` (adresse n° 29, téléphone du site, lien de réservation « à confirmer », Facebook de l’ancienne enseigne non repris). « Bord’O se lit bord d’eau » est une lecture du nom, jamais présentée comme histoire.

## Trois concepts
| | A. Le bord (retenu) | B. La ligne de flottaison | C. Le ponton |
|---|---|---|---|
| Phrase | Tout est cerclé d’un liseré bordeaux, comme le bord des assiettes de la maison. | La page est coupée par la ligne d’eau : au-dessus la salle, au-dessous son reflet. | On arrive par l’eau : la page est un quai, chaque section un amarrage. |
| Matière et lieu | Assiettes BORD’O à liseré bordeaux, enseigne gravée sur la vitre, quai de Wépion | Meuse, berges boisées, reflet | Ponton privé, voie navigable |
| Règle | Deux formes seulement : rectangle franc ou cercle à liseré | Mise en page symétrique haut/bas | Rythme horaire des « passages » |
| Verbe | Border | Refléter | Accoster |
| Palette | porcelaine, bordeaux, vert Meuse | bleus, gris | bois, cordages |
| Signature | Le liseré se trace autour de l’assiette (phase 2) | Distorsion d’eau GL | Horaire de marée |
| Ancre | Assiettes au liseré bordeaux et logo gravé sur la vitre d’entrée | Vue sur la Meuse | Ponton privé |
| Originalité / adéquation / faisabilité / portabilité | 4 / 5 / 5 / 1 | 3 / 4 / 2 / 3 | 3 / 3 / 4 / 2 |
- Test de l’échange : A tombe avec un autre restaurant (l’assiette à liseré bordeaux est celle de Bord’O, photos 13 à 16). B et C s’échangent avec n’importe quel restaurant fluvial.
- Écarté mais gardé en détail : B fournit la section sombre « eau » (palette) et le titre « Venir par l’eau » (C) ; la 404 « tombée à l’eau » vient de B.

## Concept Card
- **Idée** : le bord de l’assiette, un liseré bordeaux fin, devient la règle du site.
- **Métaphore** : le restaurant est lui-même un bord (quai, terrasse, rive) ; la brasserie dresse chaque chose sur son bord.
- **Signature (et recette)** : assiettes rondes à liseré qui se tracent au scroll (motion.md, tracé de stroke / clip circulaire). Phase 2.
- **Émotion (3 premières secondes)** : calme, lumière d’eau, appétit ; on voit le nom, la Meuse, et on peut réserver.
- **Verbe** : border.
- **Capture** : le hero, nom en Boska géant et terrasse dans un cercle bordé de bordeaux.
- **Ancre** : assiettes au liseré bordeaux ; enseigne BORD’O gravée sur la porte vitrée.
- **Théâtre** : pas de loader (le site doit s’ouvrir sur l’eau et la réservation, un loader retarderait le CTA) ; pas de GL (photos fortes, rien à déformer ; le cercle à liseré fait la signature en CSS/GSAP).

## Système
- **Palette** (rôles) : ground `#f0f1ec` (porcelaine froide), ink `#10201f` (vert Meuse nuit), muted `#4b5956`, line `#c4ccc6`, accent `#8e1b2d` (liseré bordeaux des assiettes, 8,0:1), curtain `#0d1a1a`, section eau `#0f2423` avec accent clair `#f0a0ab`. Références : porcelaine et liseré des assiettes (photos 13 à 16), Meuse du soir (photo 3, 9). Défaut n°1 évité : ni crème, ni terracotta.
- **Typo** : Boska 500 (display, romain et italique, Fontshare) ; Switzer 400/500/600 (corps et UI, Fontshare). Échelle `--t-mega` à `--t-xs` fluide, display à -0,02 à -0,045 em, interligne 0,88 à 1. Corps 16 à 17 px, UI 13 à 14 px, prix `tabular-nums`, insécables dans « 24 € », « 12 h 30 », apostrophes ’.
- **Grille** : 12 colonnes (une sur mobile), gutter fluide, lignes fortes : filet noir pleine largeur sous les têtes de section, filet vertical de l’Écailler ; humeurs d’espacement serre, normal, aéré, entracte. Rayon : 0 ou 50 % (assiette), rien entre.
- **Mouvement (planifié)** : famille `ease.out` pour les entrées, `ease.inOut` pour l’iris de page ; verbe « border » = tracé d’un liseré ; hovers : CTA plein/fantôme inversés, liens à soulignement épaissi, vignettes d’index qui s’agrandissent ; repos : immobilité décidée (calme du lieu), seul le liseré du O du pied respire (phase 2).
- **Plan de composition** : accueil = poster (nom + assiette), statement, paire asymétrique, index 5 plats à vignettes rondes, données « Les heures du quai » + Écailler (section eau), média plein cadre « Venir par l’eau », pied. Carte = index à fil pointillé, catégorie sticky à gauche, assiettes rondes en respiration, bloc Écailler sombre. Histoire = récit asymétrique, nom unique de l’équipe, liste « Dans la maison » en eau. Réservation = deux CTA, blocs informatifs en grille décalée, formulaire mailto. Mobile 390 : une colonne, assiette pleine largeur sous le nom, CTA empilés.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur la section horaires (liste de lignes) : remplacée par des heures en Boska --t-l sur fond eau avec l’Écailler en vis-à-vis ; oui sur « 5 plats » en cartes : remplacé par un index à vignettes rondes.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l’échange : tableau ci-dessus.
2. Aucun exemple travaillé de concepts.md (pas de braise, pavage, gril, cadre, solde, phrase unique) : le cercle à liseré n’en fait pas partie.
3. Concept Card au format exact : ci-dessus, verbe « border ».
4. Concept au pied (`rond-cta` cerclé, Footer.astro), à la carte (assiettes rondes `rond--bande`, site.css), à la réservation (CTA et blocs bordés), à la 404 (`perdu__rond` à double liseré).
5. Moment signature : liseré qui se trace autour de l’assiette (recette phase 2, motion.md).
6. Palette en 6 rôles + eau, références réelles : tokens.css.
7. Aucun des 8 défauts : pas de crème/terracotta, acide sur noir, dégradé violet, verre dépoli, eyebrow sur chaque titre, 01/02/03 décoratifs, polices réflexes (Boska et Switzer).
8. Test de généricité : ci-dessus.
9. Détails 7 à 8 : `::selection` bordeaux et focus bordeaux (site.css), favicon à double liseré (public/favicon.svg), OG à composer (phase 3, placeholder uni à ce jour), pied en composition finale, 404 dans le concept.
10. Polices : tokens.css (@font-face ×5), préchargement de Boska et Switzer 400 (Base.astro).
11. Échelle fluide unique, mega 72 px à 224 px (tokens.css).
12. Display réglé : `.display` et `.titre-*` (site.css), `text-wrap: balance` par engine.css.
13. Corps 16-17 px, interligne 1,5, mesure plafonnée en `ch`.
14. Typographie française : insécables dans site.ts/carte.ts, « » et ’.
15. Grille 12 colonnes, filets forts ; cadre quatre coins non retenu : le liseré circulaire joue ce rôle (justifié par le concept).
16. Familles de section : poster, statement/paire, index, données, plein cadre, pied : une fois par page.
17. Hero en 3 s : nom, cuisine, Meuse, CTA Réserver et Appeler au-dessus de la flottaison (CTA y=545 à 1440×900 ; mesuré).
18. Mobile 390 : une colonne, assiette pleine largeur, CTA empilés, nav compactée ; strips à scroll-snap non utilisés (aucune séquence).

### Phase 2 : mouvement et interactions (construction-2, 17/12/2026)
**Langage de mouvement réalisé.** Pilote `src/motion/bord.ts` : la progression de la page (0 à 1) fait tourner le rang de pointillés du marli de chaque assiette `[data-bord]` (hero, cercle « Réserver une table » du pied, 404) ; le pointeur le penche (`idle.x`, avant tout défilement) ; l’horloge de repos le fait couler à vitesse constante (0,9 unité de `pathLength` par seconde, sens alterné d’une assiette à l’autre) ; le survol ou le focus de l’assiette l’accélère (×5) puis il revient au calme. Le liseré bordeaux de chaque assiette se trace (100 → 0, 1,6 s, `ease.out`) : avec l’intro au hero, à l’entrée dans l’écran ailleurs. Transition : iris d’eau sombre ouvert depuis le point de clic (0,8 s), refermé sur le centre de la nouvelle page (0,85 s). Pas de loader, pas de GL (décisions de la phase 1 maintenues).
**Repos.** L’immobilité « décidée » de la phase 1 est remplacée : le marli du hero coule au repos (objet du concept, pas une forme flottante), en pause hors écran, à zéro en mouvement réduit.
**Menu mobile : sans objet, décision écrite.** L’en-tête n’a que deux liens et le CTA « Réserver » ; ils tiennent sur une ligne de 320 à 1440 px (mesuré : bord droit de la nav à 304 px pour 320, 359 pour 375, 374 pour 390). Sous 24,3 rem, la marque ne garde que son O (nom porté par `aria-label`). Un bouton « Menu » cacherait trois liens pour rien.

19. Menu mobile : sans objet (décision ci-dessus, mesure `nav.mjs` du scratchpad : nav ≤ largeur moins gouttière à 320, 375, 390).
20. Engine verbatim (`src/engine/`), `astro.ts`, `transition:persist="curtain"` sur `#curtain` (Base.astro:72), `transition:animate="none"` sur `<html>` (Base.astro:35) ; ni `#gl` ni `#cursor` (pas de GL, pas de suiveur).
21. Une horloge : `grep "addEventListener('scroll'|requestAnimationFrame"` hors `src/engine/` = 0 ; `gsap.ticker` seul (bord.ts, idle.ts).
22. Code de page dans `onPage()` (bord.ts) avec nettoyage des écouteurs de survol et remise à zéro des anneaux ; tweens et ScrollTriggers dans le contexte GSAP de l’engine.
23. Aucune CSS `transform` sur élément GSAP : seuls `stroke-dashoffset` des cercles SVG et les cibles de reveal sont animés ; `rotate: -90deg` est posé sur le `<svg>`, jamais animé ; seul `transform` de site.css : `.plat__fil` (statique).
24. Module pilote `src/motion/bord.ts` avec `startIdle()` (`src/motion/idle.ts`) et influence du pointeur (`idle.x * 3` sur l’offset).
25. Loader : aucun (décidé, Concept Card) ; ni composant ni `role="status"`.
26. Transition du concept ≤ 1 s par sens : 0,8 s + 0,85 s (setup.ts) ; navigation mesurée sans erreur, rideau `hidden` et h1 visible à l’arrivée.
27. Intro `data-intro` : h1 (split lignes), assiette (clip + liseré tracé à 0,3 s), bloc d’accroche et CTA (`up`, 0,45 s) ; mesure 2,6 s après chargement : 0 bloc caché au-dessus du pli.
28. Épinglages : aucun (pas de section épinglée ni scrubbée hormis la progression du marli).
29. Repli statique dessiné : `html:not(.motion)` garde la bordure CSS 1 px du liseré et des pointillés immobiles (mesure réduit : bordure `rgb(142, 27, 45)`, cercle SVG `display: none`, 0 texte caché).
30. Copies décoratives : aucune copie de texte ; SVG décoratifs en `aria-hidden="true"`.
31. Une famille d’easing (`ease.out` entrées et tracés, `ease.inOut` iris, transitions CSS en `cubic-bezier(0.33, 1, 0.68, 1)` = power3.out) ; durées du tableau Timing (survol 0,35 à 0,5 s, tracé 1,6 s, iris 0,8 s) ; stagger de l’engine (35 à 80 ms).
32. Deux traitements dans le verbe « border » : (a) liseré qui se trace ou se double (CTA : second liseré intérieur ; vignettes de l’index : liseré de 3 px tracé ; cercle « Réserver » : remplissage et marli accéléré ; O de la marque rempli) ; (b) soulignement qui s’épaissit (liens texte, nav, téléphone du pied).
33. Survols sous `@media (hover: hover)`, même état sur `:focus-visible` hors media query (site.css, section « micro-interactions ») ; `:active` sur CTA, liens, nav, cercle.
34. Liens texte soulignés au repos (`.lien`, `.pied__tel` désormais souligné).
36. Repos : marli du hero qui coule (offset mesuré 2,37 puis 3,74 en 1,5 s sans action) ; `idleMotion` à confirmer par le shoot de la phase 3.
37. Curseur natif conservé (aucun suiveur) ; rien ne dépend du survol au toucher (index lisible sans survol, au toucher le marli suit la vitesse de défilement).
38. Pas de blur animé, pas de `box-shadow` au scroll (seulement au survol des CTA et de la nav), pas de `will-change`.
39. Réduit : pas de Lenis (scroll.ts), pas de reveal ni de tracé (`initReveals` et `startBord` sortent), pas de loader ; `reduced.hiddenText` mesuré 0.
40. GL : sans objet, décision écrite (Concept Card) ; lignes `// GL` retirées de l’engine.
44. Lien d’évitement en premier (Base.astro:71), anneau de focus bordeaux (rose clair sur l’eau et le pied).
46. Texte réel partout ; aucun canvas.
47. Cibles : aucune cible < 24 px à 320 et 390 sur les 5 pages (mesure check.mjs) ; « Réserver » de l’en-tête passé à 44 px (`.cta--petit { min-height: 2.75rem }`), CTA du hero 52 px.
