# DESIGN : Le Méchoui (variante awwwards)

## Brief
- **Sujet** : Le Méchoui, restaurant marocain 100 % halal (couscous, tajines, grillades), Avenue des Combattants 17-18, 5000 Namur. Statut confirmé actif le 17/12/2026 malgré « Fermé » sur le site actuel.
- **Publics** : habitués du quartier (commande, livraison), midi et soir ; curieux qui cherchent un couscous halal à Namur ; familles qui veulent la carte et le prix avant d'appeler.
- **Métier du site** : appeler, commander (Takeaway.com), consulter la carte (59 plats), trouver l'adresse. Pas de réservation en ligne connue.
- **Ressources** : carte complète et prix réels, 752 avis Takeaway.com (5/5), un bandeau générique (qualité 2) et un logo. Ni photo du restaurant, ni horaires, ni e-mail, ni réseaux, ni histoire, ni équipe.
- **Contraintes** : site statique Astro sous `base` /le-mechoui/awwwards/, noindex, pied KYW, aucun backend, français vouvoyé, aucun tiret cadratin.
- **Hypothèses** : voir `src/data/site.ts` (tête) et RAPPORT.md. Aucune photo stock : des visages ou paysages au hasard trahiraient un restaurant halal de quartier ; la mise en page est typographique, le bandeau Takeaway est marqué illustratif.

## Trois concepts
| | Idée | Territoire | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|
| **A. La broche** | « Méchoui » vient de l'arabe *mashwi*, grillé : la page est une broche, une pique verticale traverse chaque page et chaque section est une pièce enfilée dessus, de part et d'autre de l'axe. | Nom/étymologie + matière du métier (brochettes) | 4 | 5 | 5 | 2 |
| B. Les trois temps du couscous | Semoule, bouillon, garniture : le scroll sert le couscous en trois strates. | Processus de service | 3 | 4 | 4 | 3 |
| C. Le 17-18 | Façade à deux numéros, la page comme une plaque de rue de l'avenue. | Lieu | 3 | 3 | 4 | 3 |

**Choix : A** (total 16, portabilité 2). Ancre réelle : l'étymologie *mashwi* et une carte qui compte quatre brochettes (agneau, bœuf, poulet, scampi), 7 catégories, 59 plats. **Test de l'échange** : « la page est une pique sur laquelle s'enfilent les pièces » ne tient pas pour un restaurant qui ne grille pas ; le mot du nom porte l'idée. B n'est gardé que comme formule de carte (« Quatorze façons de poser la semoule »), C donne le pied : la plaque « 17-18 ».

## Concept Card
- **Idée** : Mashwi, « grillé » : le site est une broche. Une pique verticale (harissa) traverse chaque page à l'axe `--axis` ; les sections sont des pièces enfilées, alternativement à gauche et à droite.
- **Métaphore** : la brochette. 7 pièces = 7 catégories de la carte, de l'entrée à la boisson.
- **Signature (et recette)** : la pique se trace au scroll (scrub `scaleY`, origine haut, recette motion.md « scroll-linked line ») et chaque pièce s'enfile (clip + translation latérale vers l'axe, `ease.out`). Phase 2.
- **Émotion (3 premières secondes)** : chaleur et appétit, bleu Majorelle et harissa, le mot « Méchoui » traversé d'une pique : on comprend « grillé » avant de lire.
- **Verbe** : enfiler.
- **Capture** : le hero, « Méchoui » énorme crème sur bleu nuit, la pique harissa passant au travers du « o ».
- **Ancre** : *mashwi* (arabe, « grillé »), 4 brochettes à la carte, 59 plats en 7 catégories.
- **Théâtre** : loader non (le site actuel est lent, 4,1 s sur mobile : la promesse est l'instantané ; l'intro est le hero lui-même) ; GL non (aucune matière photographique à déformer, la pique est du CSS).

Distinction des interdits : la pique est un axe de mise en page, pas une « mise en place qui glisse sur le gril » ; aucun dégradé braise, aucun pavage, aucun cadre.

## Système
- **Palette** (références : jardin Majorelle de Marrakech, safran, harissa) : `ground` #101b4d, `plaque` #172566, `ink` #f6ecd6, `muted` #aeb6df (7,8:1 sur ground), `line` ink à 22 %, `accent` harissa #ff6b3d (5,4:1), `curtain` = accent. Aucun des défauts : pas de crème + terracotta (le crème est le texte, le fond est bleu), pas d'acide sur noir.
- **Typo** : Cabinet Grotesk 800 (display, 4 mots d'affiche, interlettrage -0,035 à -0,06em selon la taille, interligne 0,86 à 0,95) et 500 ; Switzer 400/500 (corps 16 à 18 px, interligne 1,55, UI 12 à 14 px). 4 fichiers woff2 (80 Ko), 2 préchargés (Cabinet 800, Switzer 400). Échelle fluide `--t-mega` (4,25 rem à 15,5 rem) … `--t-xs`. Prix `tabular-nums`, espaces insécables « 21,00 € », « 100 % », « » ».
- **Grille** : 12 colonnes (bloc 1-5 | pique | bloc 8-12), pique à 50 % ; téléphone : pique à gauche (gutter + 0,4 rem), contenu décalé à droite. Rayon 0 partout (boutons rectangulaires, nœuds en losange).
- **Espacement** : quatre humeurs : pièce (padding-block 4,5 à 10 rem), index serré (1,2 u), pied sans bas, bandeau plein cadre.
- **Mouvement (à planifier, phase 2)** : easing `ease.out` (entrées) et `ease.inOut` (rideau harissa), 0,6 à 0,9 s ; verbe enfiler = translation latérale puis calage sur l'axe. **Hover** : CTA = lève de 3 px et inversion bg/texte ; nav et liens texte = soulignement qui se retire ; lignes d'index et de plats = nom qui passe en harissa et glisse de 8 px vers l'axe. **Repos** : le losange-nœud de la pièce visible tourne lentement (rotation 45° à 405° en 24 s) ; reduced-motion = immobile, tout visible.
- **Plan de composition**
  - Accueil : hero poster | statement (aplat harissa) | index des 7 pièces | données (4 chiffres) | média plein cadre (bandeau) | paire asymétrique (trois pièces maîtresses) | avis | pied (plaque 17-18).
  - Carte : titre poster, 7 pièces en paires décalées (titre d'un côté de la pique, liste de l'autre, alternance), bandeau de commande, pied.
  - À propos : pièce étymologie (texte + enseigne), pièce « histoire à recueillir » (plaque), pied.
  - Réservation : pièce contacts (CTA + coordonnées), pièce accès, pied.
  - 404 : « Cette pièce a quitté la broche. », la pique reste.
  - Mobile 390 : pique au bord gauche, une colonne, titres re-réglés par `clamp`, index en bloc, chiffres 2×2.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur le hero centré avec CTA ; changé : titre threadé par la pique et deux colonnes séparées par l'axe. Oui sur « carte en deux colonnes » ; changé : titre et liste de part et d'autre de la pique, alternance. Oui sur « chiffres clés en grille » ; changé : chiffres sur plaque, calés sur l'axe.

## Sur-utilisation de la skill
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : § Trois concepts. [x]
2. Aucun exemple travaillé de concepts.md (braise qui refroidit, pavage, mise en place, cadre, solde, phrase unique) : § Concept Card, dernière ligne. [x]
3. Concept Card au format exact, verbe « enfiler » compris : § Concept Card. [x]
4. Concept au pied (plaque 17-18, pique qui finit en pointe : `Pied.astro`, `.pied__pointe` site.css), à la carte (`carte.astro`, titres/listes de part et d'autre de l'axe), à la réservation (`.piece` sur `reservation.astro`), à la 404 (`404.astro`, « Cette pièce a quitté la broche ») : [x]
5. Un moment signature et sa recette (pique tracée et pièces enfilées) : construit en phase 2, `src/motion/broche.ts` (`heroIntro`, `tracer`, `enfiler`). [x]
6. Palette 4 à 6 rôles, références réelles : § Système, `tokens.css:8-14`. [x]
7. Aucun des 8 « defaults to avoid » : fond bleu et non crème, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow sur les titres, pas de 01/02/03, polices Cabinet + Switzer (ni Inter, ni Fraunces, ni Instrument Serif, ni Playfair). [x]
8. Test de généricité : § Système. [x]
9. Details 7 → 8 : sélection en harissa (`site.css:2`), focus en accent (engine.css `:focus-visible`), favicon de l'identité (`public/favicon.svg`, pique + losange), pied en composition finale (`Pied.astro`), 404 dans le concept [x] ; OG composée [reste, phase 3].
10. Polices : `public/fonts/` 4 woff2, 2 préchargées (`Base.astro`), `@font-face` sous `/le-mechoui/awwwards/fonts/` (`tokens.css:3-6`). [x]
11. Échelle fluide unique, grands sauts : `tokens.css` `--t-mega` 15,5 rem à `--t-s` 0,875 rem. [x]
12. Display réglé : `site.css` `.display, h1, h2` (interlettrage négatif, interligne 0,86 à 0,95, `text-wrap: balance` de engine.css). [x]
13. Corps et UI : 16 à 18 px, interligne 1,55, UI ≥ 12 px, muted AA. [x]
14. Typographie française : insécables dans `prix()`, « » avec `&nbsp;`, apostrophes `’`, « bœuf », « méchoui ». [x]
15. Grille et lignes fortes : pique + bornes 1-5/8-12 ; cadre quatre coins non retenu (un cadre est un exemple interdit), la pique en est l'équivalent justifié. [x]
16. Famille de section au plus une fois par page : accueil = hero, statement, index, données, média, paire, avis, pied, chacune une fois. [x]
17. Hero en 3 s : nom, cuisine, ville, deux actions visibles à 1440×900 et 390×844 (mesuré, `.logs/mesure.log`). [x]
18. Mobile 390 recomposé : pique à gauche (`--axis`), une colonne, `scrollWidth` = 390 sur les 5 pages ; strips `overflow-x` : aucun strip (pas de vraie séquence). [x]

### Phase 2 (mouvement et interactions)
Langage réalisé : la pique perce le hero de haut en bas (0,9 s, `ease.inOut`), puis les lettres de « Méchoui » s'enfilent de part et d'autre de l'axe (1,1 s, `ease.out`, stagger 40 ms) ; au scroll, la pique de chaque pièce se trace (scrub 0,6) et chaque bloc arrive de son côté de l'axe (56 px bureau, 28 px téléphone) ; le bandeau s'ouvre depuis la pique (clip). Rideau de page : la pique s'élargit jusqu'à couvrir l'écran, un nœud tourne au centre, puis elle se resserre sur l'axe (0,8 s par sens). Repos : la broche tourne (nœuds en losange, 15 degrés par seconde, accélérés par la vitesse du scroll, ±10 degrés au pointeur), seulement pour les pièces à l'écran.

19. Menu mobile accessible : `Header.astro` (bouton `aria-expanded`, `aria-controls="menu"`, overlay plein écran), `src/motion/menu.ts` (focus sur le premier lien, Tab piégé, Échap, focus rendu, reste de la page `inert`, fermeture à la navigation). Mesuré 390 px : 14 Tab/Maj+Tab sans sortie de l'en-tête, Échap rend le focus à `entete__menu` (`.logs/mechoui-aw2-test.log`). [x]
20. Engine verbatim (`src/engine/*`), `astro.ts`, `transition:persist="curtain"` (`Base.astro`) ; pas de `#gl` ni `#cursor` (ni GL ni follower) ; `transition:animate="none"` sur `<html>`. [x]
21. Une horloge : `grep -rn "addEventListener('scroll'|requestAnimationFrame" src/motion src/components src/pages` vide ; repos et rotation par `gsap.ticker` (`broche.ts` `tick`, `idle.ts`). [x]
22. Code de page dans `onPage()` avec nettoyage (`broche.ts` retire le tick et vide `visibles` ; `menu.ts` retire ses écouteurs et rend `inert`). [x]
23. Aucune CSS `transform` sur élément GSAP : pique et nœuds pilotés par variables (`--trace`, `--rot`, `--ouvre`) lues par `scale`/`rotate`/`clip-path` ; nœud du rideau placé par `gsap.set`. [x]
24. Module pilote `src/motion/broche.ts` (une variable : le tour de la broche) avec `startIdle()` (`idle.ts`) et pointeur ; mesuré `--rot` du hero 38 → 53 → 73 degrés en 1,8 s, souris déplacée (`.logs/mechoui-aw2-rot.log`). [x]
25. Loader : non (décision § Concept Card : promesse d'instantané). Aucun composant ni `role="status"`. [x]
26. Transition du concept ≤ 1 s par sens : `setTransition` dans `broche.ts`, 0,8 s sortie, 0,8 s entrée (clic vers carte mesuré 1,65 s au total, chargement compris). [x]
27. Intro : signature du hero dans le timeline `intro` (pique puis lettres), `data-intro` sur lede et actions, `data-split="lines" data-intro` sur les h1 des autres pages ; à 2,6 s : 9 lettres opaques, `--trace` = 1. [x]
28. Épinglages : aucun pin ; scrub de la pique `start: 'top 90%'`, `invalidateOnRefresh: true`. `.cat-titre` sticky CSS conservé (`overflow-x: clip` ne le casse pas). [x]
29. Repli statique : sans `.motion`, `--trace` vaut 1 (pique entière), `--rot` 0 (nœuds à 45 degrés), aucun état caché ; mesuré en réduit : 0 élément caché, aucune lettre découpée. [x]
30. Copies décoratives : aucune ; titre du hero découpé avec `aria: 'none'` et `aria-label="Le Méchoui"` sur le h1. [x]
31. Une famille d'easing : `ease.out` / `ease.inOut` de l'engine, transitions CSS `cubic-bezier(.16,1,.3,1)` (équivalent expo.out) ; stagger 40 à 80 ms. [x]
32. Trois traitements, verbe « enfiler » : CTA se lève et s'inverse ; liens texte et nav soulignés qui se retirent ; lignes d'index qui glissent de 8 px vers la pique (nom en harissa). [x]
33. Hover sous `@media (hover: hover)`, même état sur `:focus-visible`, `:active` présent (`site.css`). [x]
34. Liens texte soulignés au repos (`.lien`, dégradé 1 px). [x]
35. `hover.noHoverChange` : à lire en phase 3 (report.json). [ ]
36. `idleMotion` : repos décidé et construit (nœuds qui tournent) ; champ à lire en phase 3. [~]
37. Curseur natif visible (aucun follower) ; rien ne dépend du hover au toucher (menu au clic). [x]
38. Pas de blur animé, pas de `box-shadow`, pas de `will-change` global. [x]
39. Réduit : Lenis non démarré (engine), pas de GL, pas de scrub ni de rotation (`startBroche` sort avant tout), pas de loader ; mesuré `motion=false`, 0 caché sur accueil et carte. Champs report.json en phase 3. [x]
40. GL : sans objet, décision écrite (§ Concept Card) ; lignes `// GL` absentes de l'engine copié. [x]
41. Sans objet (pas de GL). [x]
44. Skip link en premier (`Base.astro`), anneau de focus accent partout, bleu nuit sur l'aplat harissa (`.piece--braise :focus-visible`). [x] (à mesurer en phase 3)
45. Contraste AA : à mesurer en phase 3. [ ]
46. Texte réel, aucun canvas. [x]
47. Cibles : bouton Menu 44 × 44 px, « Appeler » de l'en-tête 44 px de haut à 390 px (mesuré) ; autres à lire en phase 3. [~]
