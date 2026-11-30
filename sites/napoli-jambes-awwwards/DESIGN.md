# DESIGN : Pizzeria Napoli Jambes, variante awwwards « Le carton »

## Brief
- Sujet : pizzeria italienne de Jambes (Namur), avenue du Bourgmestre Jean Materne 55. Commande en ligne (Takeaway.com), livraison, emporter. 144 références, pizzas en 30 et 50 cm.
- Publics : midi en semaine (salariés), soir tous les jours (familles, tablées), habitués de la livraison. Métier du site : commander, appeler, voir la carte et les prix.
- Ressources : une image générique Takeaway (placeholder), un logo. Aucune photo propre, aucun texte d'histoire, aucun réseau, aucun e-mail.
- Contraintes : statique, `base` /napoli-jambes/awwwards/, pas de backend, pas de réservation de table (le client n'en a pas).
- Hypothèses : voir RAPPORT.md. Tout complément est marqué ou absent.

## Trois concepts
| | A. Le carton | B. Le trajet chaud | C. Le coup de four |
|---|---|---|---|
| Territoire | objet du métier (boîte de livraison, kraft, cotes) | service (du four à la porte, chrono) | matière (feu, pâte) |
| Phrase | Le site est un carton de pizza : plis, cotes en cm, un seul rond. | La page se lit comme une course de livraison, minute par minute. | La page cuit : de la pâte crue à la croûte dorée. |
| Règle | plis verticaux, cotes, disque unique | frise horaire, étapes | dégradé de cuisson au scroll |
| Verbe | Grandir (30 à 50) | Livrer | Cuire |
| Ancre | pizzas en 30 et 50 cm, margherita 11,00 / 21,00 € | 952 avis Takeaway, livreur attentionné | pizzas au four, vue du dessus |
| Originalité / adéquation / faisabilité / portabilité (bas = mieux) | 4 / 5 / 5 / 2 | 3 / 4 / 3 / 4 | 2 / 3 / 4 / 5 |
Test de l'échange : B et C tiennent pour n'importe quelle pizzeria à livraison ; A ne tient qu'ici, parce qu'il s'appuie sur la double taille de CETTE carte. Choix : A. Détail repris de B : le chrono horaire (midi et soir) pour la page Commander. De C : rien.

## Concept Card
- **Idée** : le site est un carton de pizza. La seule unité est le diamètre : 30 cm ou 50 cm.
- **Métaphore** : choisir sa pizza, c'est choisir son rond ; le carton le contient, les plis le tiennent.
- **Signature (et recette)** : le rond de 30 cm grandit en 50 cm (anneau pointillé), section « Pour 1,9 fois le prix, 2,8 fois la pizza ». Recette motion.md : scale + stroke-dashoffset sur la clock GSAP, en phase 2.
- **Émotion (3 premières secondes)** : on sait que c'est une pizzeria, qu'il y a deux tailles, et on peut commander.
- **Verbe** : Grandir (de 30 à 50). Transition de page : le couvercle se ferme.
- **Capture** : le hero, « TRENTE OU CINQUANTE » et son disque à deux cotes.
- **Ancre** : la carte du client vend la même pizza en 30 et 50 cm (margherita 11,00 et 21,00 €).
- **Théâtre** : loader non (site de commande rapide, le hero doit être immédiat) ; GL non (une image générique ne justifie pas un shader, le disque se fait en CSS/SVG).

## Système
- **Palette** : ground #d9c6a2 (kraft du carton), ink #1d1712 (encre, 10,6:1), muted #54452f (5,5:1), line #a8946c (plis), accent #b3281a (tomate du tricolore du logo, titres/aplats) et #8f2013 (texte, CTA), curtain #1f2a1c (basilic noir, couvercle et sections sombres ; texte #efe4cc 11,8:1). Références : carton ondulé de livraison, impression flexo une couleur, tricolore du logo Napoli.
- **Typo** : Big Shoulders Display 800 (display, condensé industriel des impressions de boîtes), Hanken Grotesk 400 à 700 (corps, UI). Échelle fluide `--t-mega` 4,25 à 16 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 17 px, `--t-s` 14, `--t-xs` 13. Display : interligne 0,84 à 0,92, interlettrage -0,012 à -0,02 em, `text-wrap: balance`. Prix `tabular-nums`, insécables « 11,00 € », « 11 h 30 ».
- **Grille** : 12 colonnes (4 au téléphone), deux plis verticaux à 1/3 et 2/3 (lignes fortes, `main::before`), cadre : cotes du disque en quatre points (50 cm en haut, 30 cm au centre haut). Humeurs d'espacement : serre, normal, aéré, entracte. Rayon 0 partout, sauf le disque (seul rond).
- **Mouvement (à faire en phase 2)** : easing `ease.out`/`inOut`, couvercle 0,7 s. Rôles de hover : CTA = remplissage de bas en haut (couvercle qui se ferme) ; nav = pastille qui grandit ; rangs de carte = fond teinté. Repos : l'anneau de 50 cm tourne très lentement (clock GSAP, pause hors écran, arrêt en reduced motion).
- **Plan de composition** (familles, chacune une fois par page) : accueil = poster (hero), chiffres, index (signatures), données/échelle (section sombre), mur (avis), pied final (disque-bouton + horaires). Carte = poster + index. À propos = statement, paire asymétrique, narration en trois pas (sombre), données. Commander = poster, trois voies, horaires (sombre), faits. Mobile 390 : une colonne, hero texte puis disque, index en deux lignes par plat (nom + prix, puis description), sauts de rubrique en bandeau `overflow-x` + `scroll-snap`.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Kraft + serif + terracotta : refusé, la typo est condensée sans empattement et le kraft est un objet (carton) avec ses plis. Héros avec photo plein cadre : refusé, la photo est un disque de 30 cm dans son anneau de 50. Cartes en pavage : refusé, index à deux prix.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (pas de braise, pavage, glissade sur le gril, cadre, solde, phrase unique).
3. [x] Concept Card au format exact, verbe « Grandir » : § Concept Card.
4. [x] Concept au pied (`.pied`, disque-bouton `.bouton-disque`), carte (colonnes 30 / 50 cm), réservation (trois voies, chrono midi et soir), 404 (« Boîte vide », disque pointillé) : `src/pages/*.astro`, `site.css`.
5. [x] Moment signature : section `.diam` de `index.astro`, recette en § Concept Card (animation en phase 2).
6. [x] Palette en six rôles, références réelles : `src/styles/tokens.css:22-34`.
7. [x] Aucun des 8 « defaults to avoid » (kraft justifié : objet carton ; pas d'acide sur noir, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow systématique, pas de 01/02/03, pas d'Inter/Fraunces/Instrument/Playfair).
8. [x] Test de généricité : § Système.
9. [~] Détails 7 à 8 : sélection en accent (`site.css:2`), focus en accent (engine.css), favicon du disque (`public/favicon.svg`), OG composée par `og.mjs` (`public/og.png`), pied en composition (`Footer.astro`), 404 dans le concept ; hover/focus complets en phase 2.
10. [x] Polices : `public/fonts/` (2 fichiers, 2 préchargés), `tokens.css:5-19`.
11. [x] Échelle fluide unique : `tokens.css`, sauts d'environ x2.
12. [x] Display réglé : `.display`, `.d-mega`, `.d-xl` dans `site.css`.
13. [x] Corps 16 à 17 px interligne 1,5, UI 13 à 14 px AA.
14. [x] Typographie française : insécables dans `euro()`, `heure()`, « » avec insécables, apostrophes ’.
15. [x] Grille 12 colonnes, deux plis, cotes du disque.
16. [x] Une famille de section au plus une fois par page.
17. [x] Hero en 3 s : mesures en ETAT.md (h1, CTA au-dessus de la flottaison à 1440×900).
18. [x] Mobile 390 recomposé : `site.css` fin de fichier, mesure sans débordement (scrollWidth 390).

## Mouvement (phase 2)
- **Pilote** : `src/motion/carton.ts`. Une variable, g (0 = 30 cm, 1 = 50 cm), distribuée à la figure de la section « diam » (`--g` fait grandir le rond plein jusqu'à l'anneau, la cote compte de 30 à 50 cm, la surface de × 1,0 à × 2,8) et aux anneaux pointillés (un quart de tour de pointillés sur la course). Entrée de repos (`src/motion/idle.ts`, recette motion.md) : les pointillés de chaque anneau à l'écran défilent à 0,5 unité/s sur 100 (un carton qui tourne sur le comptoir), le pointeur les pousse de ± 1,5 unité. Anneaux en SVG `pathLength="100"`, animés par `stroke-dashoffset` : aucun transform, aucun débordement de boîte (leçon ferme-blanche).
- **Signature** : au bureau (≥ 48 rem), la section sombre s'épingle (`start: 'top top'`, `end: '+=90%'`, `pin`, `scrub: 0.6`, `invalidateOnRefresh`) et le défilement fait grandir le rond de 30 à 50 cm ; au téléphone, même scrub sans épinglage sur la figure (`top 75%` à `bottom 45%`). Mesure : g = 0 / 0,56 / 1, « 30 cm / 41 cm / 50 cm », « × 1,0 / × 1,9 / × 2,8 ».
- **Intro du hero** : h1 `data-split="lines" data-intro`, chapeau et actions `data-reveal="up" data-intro` (0,3 et 0,42 s), photo du disque de 0,86 à 1, anneau de 50 cm qui part de 0,6 (la taille de la 30) et grandit jusqu'à 1 (1,2 s, `ease.inOut`), puis les deux cotes (stagger 60 ms). Le dernier frame est le hero de la phase 1 : premier frame lisible = meilleur frame.
- **Transition** : le couvercle se rabat de bas en haut (0,7 s) puis se relève (0,8 s), `setTransition` dans `setup.ts`.
- **Survols** (sous `@media (hover: hover)`, mêmes états en `:focus-visible`) : CTA et bouton « Menu » = remplissage de bas en haut (le couvercle) ; nav = la pastille grandit ; disque-bouton et liens du volet = le rond grandit / la ligne glisse ; liens texte soulignés au repos, trait épaissi (1,5 à 3 px) au survol. Trois traitements : remplir, grandir, souligner. `:active` sur CTA, nav, disque-bouton, liens.
- **Menu téléphone** : `src/motion/menu.ts` (bouton « Menu » `aria-expanded`, volet plein écran `role="dialog"`, focus sur le premier lien, piégé, Échap ferme et rend le focus, fermeture avant navigation), volet sombre avec un anneau pointillé en coin.
- **Mouvement réduit** : ni Lenis ni loader ni GL (aucun), pas de scrub ni d'épinglage ; la figure garde l'état dessiné de la phase 1 (30 pleine dans 50 pointillée, « 30 cm », compteur de surface masqué), anneaux immobiles.
- **Curseur** : natif, pas de follower (décision : site de commande, le curseur suiveur n'apporte rien au verbe).

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile accessible : `src/components/Header.astro` (volet), `src/motion/menu.ts` ; mesure Playwright 390 : `aria-expanded` true puis false, focus piégé après 6 Tab, Échap rend le focus au bouton, volet caché après navigation.
20. [x] Engine verbatim, `src/engine/astro.ts`, `transition:persist="curtain"` (`Base.astro:71`), `transition:animate="none"` (`Base.astro:34`) ; ni `#gl` ni `#cursor` (absents, décision).
21. [x] Une horloge : `gsap.ticker` (`carton.ts`, `idle.ts`) ; grep `addEventListener('scroll'|requestAnimationFrame` dans `src/motion/` : 0.
22. [x] Code de page dans `onPage()` avec nettoyage (`carton.ts` : observer, matchMedia, références ; `menu.ts` : écouteurs).
23. [x] Aucune CSS `transform` sur élément GSAP : `.diam__30` par `scale: calc(…var(--g))`, anneaux par `stroke-dashoffset`, photo et anneau du hero sans transform CSS.
24. [x] Module pilote `carton.ts` + `startIdle()` (`idle.ts`) et pointeur (`idle.x`), appelés une fois dans `setup.ts`.
25. [x] Loader décidé : aucun (Concept Card, Théâtre) ; pas de composant ni de `role="status"`.
26. [x] Transition du concept 0,7 s + 0,8 s (`setup.ts`).
27. [x] Intro `data-intro` sur toutes les pages (h1 + chapeau) ; capture 1440 à 2,9 s = hero complet.
28. [x] Épinglage conforme (`carton.ts`, `start: 'top top'`, `pin`, `invalidateOnRefresh`), section à `min-height: 100svh`.
29. [x] Repli statique dessiné : `html:not(.motion) .diam__x`, `.is-statique`, figure de la phase 1 intacte ; 390 réduit : 0 texte caché sur 5 pages.
30. [x] Copies décoratives : aucune copie de titre ; anneaux et cotes `aria-hidden`, figure `role="img"` avec `aria-label`.
31. [x] Une famille d'easing (`ease.out`/`ease.inOut` de l'engine, `cubic-bezier(0.22, 1, 0.36, 1)` en CSS), durées 0,3 à 1,2 s, stagger 60 ms.
32. [x] Trois traitements (remplir, grandir, souligner), dans le verbe « Grandir ».
33. [x] Hover sous `(hover: hover)` (`site.css`, bloc « Survols »), `:focus-visible` équivalent hors media query.
34. [x] Liens texte `.lien` soulignés au repos.
35. [ ] `hover.noHoverChange` : à lire dans `report.json` (phase 3).
36. [~] Repos : défilement des pointillés, mesuré -1,333 à -1,842 en 1 s (1440) ; `idleMotion` à confirmer par `report.json`.
37. [x] Curseur natif, rien ne dépend du survol au toucher (menu au clic, signature au défilement).
38. [x] Pas de blur, pas de `box-shadow` animée (l'ombre du disque est fixe), pas de `will-change`.
39. [~] Réduit : ni Lenis, ni GL, ni scrub, ni loader (code) ; `reduced.*` en phase 3.
40. [x] GL sans objet, décision écrite (Concept Card, Théâtre).
41. [x] Sans objet (pas de GL).
44. [~] Skip link « Aller au contenu » en premier (`Base.astro`), focus en accent (`engine.css:33`) ; preuve `report.json` en phase 3.
45. [ ] Contraste AA : phase 3.
46. [x] Texte réel partout, aucun canvas.
47. [~] Cibles : « Menu » 74 × 44 px, CTA 52 px, nav 40 px ; `report.json` en phase 3.
