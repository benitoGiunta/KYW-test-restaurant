# DESIGN : La Toque Noire, variante awwwards (phases 1 et 2)

## Brief
- Sujet : La Toque Noire Ristorante, table italienne, Chaussée de Nivelles 338, Namur (Temploux). Cuisine « authentique, soignée et généreuse », plats créés à la minute (sources : dossier.md, donnees.json).
- Publics : midi (lun-ven, à confirmer), soir, habitués et clients de la commande en ligne, passants (« trouvé par hasard »).
- Métier : réserver par téléphone, voir la carte (66 lignes, vins italiens), commander en ligne.
- Ressources : aucune photo du restaurant (hero Takeaway = banque d'images, écarté). Logo PNG 465x320 de faible qualité, non utilisé : marque redessinée. Site statique, `base` /la-toque-noire/awwwards/.
- Hypothèses : voir en-tête de `src/data/site.ts` et ETAT.md.

## Trois concepts (notes 1 à 5 : originalité / adéquation / faisabilité / portabilité, bas = mieux)
1. **Sous la toque** (territoire : nom et objet). La toque noire du logo comme dôme : la page s'ouvre sous elle, le liseré tricolore du logo est l'unique filet. Verbe : lever. Ancre : le nom et le liseré du logo. 4 / 5 / 5 / 1. **Retenu.**
2. **La râpe** (territoire : matière, la truffe). Copeaux qui tombent sur la carte. Ancre : 8 plats à la truffe. 3 / 4 / 3 / 2. Écarté : le geste reste un effet de hero ; il fournit la donnée « 8 plats à la truffe » de l'accueil.
3. **Senise** (territoire : lieu et culture, Basilicate). Crusco IGP séché, rouge brun. Ancre : crusco sur 8 lignes. 3 / 3 / 3 / 2. Écarté : lieu non confirmé (agrégateur) ; fournit le rouge et la ligne crusco.
Test de l'échange : « la page s'ouvre sous une toque noire dont le liseré tricolore sert de filet » ne tient avec aucun autre restaurant.

## Concept Card
- Idée : le site est le dessous d'une toque noire, sombre et net, où un seul filet tricolore trace la structure.
- Métaphore : le chef lève sa toque pour saluer, la page se lève sur la table.
- Signature (et recette) : le rideau de transition se lève comme une toque (clip-path du panneau noir, liseré qui se trace) ; recette motion.md « curtain / clip reveal » (phase 2).
- Émotion (3 premières secondes) : sobriété italienne, élégance Bodoni, rouge crusco sur noir ; le nom, le téléphone, la carte.
- Verbe : lever.
- Capture : accueil en haut, nom « La Toque Noire » (La Toque en blanc, Noire en italique rouge) et toque au trait à droite.
- Ancre : liseré tricolore du logo ; « Tout nos plats sont créés à la minute » ; truffe et crusco sur 8 lignes chacun.
- Théâtre : loader non (un restaurant se lit vite, LCP = texte) ; GL non (aucune photo à déformer, le dessin au trait suffit).

Le concept tient jusqu'au pied (liseré au-dessus du pied, nom en Bodoni), à la carte (filet tricolore sous chaque temps), à la réservation (téléphone en italique rouge) et à la 404 (« Plat épuisé, selon disponibilité », formule réelle de la carte, toque penchée).

## Système
- Palette : ground #0e0d0c (feutre de toque), ink #efe9dd (nappe), muted #a8a193, line ink à 20 %, accent #ea5a45 (crusco), curtain #0e0d0c ; sections claires `data-tone="nappe"` : #efe9dd / #0e0d0c / accent #a8281d ; liseré vert #2f9a52, blanc, rouge #d8402e. Défaut n° 1 (crème + serif + terracotta) évité : le fond de base est noir, la nappe n'est qu'une alternance.
- Typo : Bodoni Moda (display, Parme, G. Bodoni) variable 400 à 900 + italique 400 ; Hanken Grotesk (texte, UI) variable. Échelle fluide `--t-mega` à `--t-xs` (tokens.css), display −0,035 em, interligne 0,88 à 1, `text-wrap: balance`, prix `tabular-nums` avec espaces insécables.
- Grille : 12 colonnes (une seule colonne au téléphone), lignes fortes aux colonnes 1 et 7, humeurs d'espacement : poster serré, statement aéré, listes denses. Rayon 0.
- Mouvement (fait en phase 2) : easing `ease.out`/`ease.inOut` de l'engine seulement. Rideau : aller 0,95 s (panneau qui monte en clip-path, nom, liseré tracé), retour 0,9 s (le panneau se lève, son bord inférieur est un liseré tricolore qui balaie la page : le bord de la toque). Intro : la toque se dessine au trait (1,3 s, stagger 60 ms) puis son bandeau tricolore se pose (stagger 80 ms) ; le h1 reste peint (LCP). Reveals : titres h2 `data-split="lines"`, chiffre 8 `data-reveal="clip"`. Pilote `src/motion/toque.ts` : variable `lever` (part du hero défilée) qui lève et incline la toque ; pointeur (inclinaison ±3,5°, liseré ±30 px) ; repos : liseré qui s'écoule à 26 px/s et revient par l'autre bout, toque qui oscille de 1,2°. Hovers (3 traitements, verbe lever) : CTA = remplissage qui se lève du bas ; nav, logo et liens texte = trait qui se trace ou s'épaissit (liens soulignés au repos) ; lignes d'index = décalage, rouge, prix qui se lève. Pas de curseur suiveur, pas de loader, pas de GL (décisions de la phase 1 maintenues).
- Composition : accueil = poster, statement, index (nappe), donnée (8), paire asymétrique (nappe), pied final ; carte = rail collant + index de listes (une seule famille) ; histoire = statement + équipe + citations ; réservation = paire + notes. Mobile 390 : hero titre sur 3 lignes, toque réduite, rail de carte en bande défilante `scroll-snap`.
- Test de généricité : le « 8 » géant en italique rouge remplace un trio de cartes ; le rouge et le noir viennent du logo, pas d'un réflexe ; le pied porte le nom et le liseré.

## Sur-utilisation de la skill
1. [x] Trois concepts, territoires nom / matière / lieu, notés, ancres, test de l'échange (ci-dessus).
2. [x] Aucun exemple travaillé de concepts.md (pas de braise, pavage, mise en place, cadre, solde, phrase unique).
3. [x] Concept Card au format, verbe « lever » compris (rideau).
4. [x] Concept au pied (`Footer.astro` : liseré + nom), carte (`site.css` `.carte__temps-titre`), réservation (`.resa__tel`), 404 (`404.astro`).
5. [x] Moment signature : rideau qui se lève, recette curtain / clip (phase 2 ; rideau et liseré posés dans `Base.astro`, `site.css` fin).
6. [x] Palette en rôles, références réelles : `tokens.css` lignes 1 à 3 et 12 à 25.
7. [x] Huit « defaults to avoid » : pas de héros centré, pas de trio de cartes, pas de dégradé violet, pas de crème + terracotta, pas d'acide sur noir, pas de verre, pas d'eyebrow systématique, 01/02/03 absents (`grep` : aucun).
8. [x] Test de généricité fait (ci-dessus).
9. [~] Détails 7 vers 8 : sélection (`engine.css` ::selection), focus dans l'accent (`engine.css:33`), favicon de l'identité (`public/favicon.svg`), 404 dans le concept faits ; OG composée et pied final : OG phase 3.
10. [x] Polices : 3 fichiers (`public/fonts/`), 2 préchargés (`Base.astro`).
11. [x] Échelle fluide unique (`tokens.css`), sauts : mega, xl, l, m.
12. [x] Display réglé : `.display` dans `site.css`.
13. [x] Corps 16 à 18 px, interligne 1,55, UI 12 à 14 px, mesure ≤ 62 car.
14. [x] Typographie française : insécables dans `site.ts` (prix, heures), guillemets « », apostrophes ’.
15. [x] Grille 12 colonnes, lignes aux colonnes 1 et 7 ; cadre quatre coins : remplacé par le filet tricolore de l'en-tête et du pied (justifié : le liseré du logo).
16. [x] Une famille par section et par page (poster, statement, index, donnée, paire, pied).
17. [x] Hero en 3 s : nom, cuisine, adresse, téléphone, carte (mesure 1440x900 : h1 bas 502, CTA bas 574).
18. [x] Mobile 390 recomposé : `site.css` blocs `max-width: 62rem` et `40rem`, rail en `overflow-x` + `scroll-snap`, mesure `docW` 390 sur 5 pages.

### Phase 2 (construction-2, 01/12/2026)
19. [x] Menu mobile : `Header.astro` (`aria-expanded`, `role="dialog"`, plein écran), `motion/menu.ts` (piège Tab, Échap, retour du focus, fermeture au clic de lien). Mesure Playwright 390 px : ouvert `aria-expanded=true`, focus sur « Fermer » ; Échap : `false`, focus sur `menu-bouton`.
20. [x] Engine verbatim (`src/engine/` non modifié en phase 2), `astro.ts`, `transition:persist="curtain"` (`Base.astro:68`), `transition:animate="none"` (`Base.astro:37`). `#gl` et `#cursor` : sans objet (ni GL ni suiveur, décision écrite).
21. [x] Une horloge : `grep` de `addEventListener('scroll'` et `requestAnimationFrame` dans `src/motion`, `src/pages`, `src/components` : aucun ; repos et pilote par `gsap.ticker` (`toque.ts:24`, `:69`).
22. [x] Code de page dans `onPage()` avec nettoyage (`toque.ts:72`, `menu.ts`), aucun code DOM au niveau module.
23. [x] Aucune transform CSS sur élément GSAP : porte-toque `[data-toque]` (seul `transform-origin`, `site.css:210`), rideau (`engine.css:75`), traits et bandes SVG sans transform CSS ; `.quatre__toque` garde son `rotate` mais seuls ses enfants sont animés.
24. [x] Pilote `src/motion/toque.ts` : `lever`, `startIdle()` (`:17`), pointeur (`:23`), toucher : vélocité du défilement ; appelé une fois depuis `setup.ts`.
25. [x] Loader décidé : aucun (Concept Card, « un restaurant se lit vite »), ni composant ni `role="status"`.
26. [x] Transition du concept : `motion/rideau.ts` (aller 0,95 s `:18-20`, retour 0,9 s `:25`) ; mesure clic vers rideau caché, fetch compris : 1 875 ms pour les deux sens.
27. [x] Intro : dessin de la toque joué par la timeline `intro` (`toque.ts:45-46`) ; h1 sans `data-intro` (leçon LCP). Premier frame : nom, téléphone, toque qui se trace (capture de contrôle à 300 ms puis 2,6 s).
28. [x] Épinglages : aucun (le rail de la carte est `position: sticky` en CSS) ; sans objet.
29. [x] Repli statique dessiné : `html:not(.motion) .toque__trait path` (`site.css:255`), bloc `prefers-reduced-motion` (`site.css:251`) ; mesure réduite : 0 élément caché, page immobile, pas de classe `motion`.
30. [x] Copies décoratives : le chiffre 8 et le nom du rideau sont `aria-hidden` ; aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.out`/`ease.inOut`, CSS `cubic-bezier(0.16, 1, 0.3, 1)` et `(0.165, 0.84, 0.44, 1)` de motion.md pour les survols), staggers 60 et 80 ms, rideau 0,9 s.
32. [x] Trois traitements par rôle, dans le verbe lever (ci-dessus, `site.css:219-250`).
33. [x] Survols sous `@media (hover: hover)` (`site.css:238`), mêmes états sur `:focus-visible` (`site.css:221-236`), `:active` (`:223`, `:232`), visibles en réduit (seules les transitions tombent).
34. [x] Liens texte soulignés au repos (`.lien`, `.final__tel`, `.resa__tel`).
35. [ ] `hover.noHoverChange` : à prouver par `report.json` (phase 3). Mesure ciblée : `.btn` `background-size` 0 % vers 100 %, couleur du texte inversée.
36. [~] Repos : liseré qui s'écoule + toque ; diff de captures sur 1,5 s : différentes. `idleMotion`/`idleAt` à lire en phase 3.
37. [x] Curseur natif jamais masqué ; aucune information au seul survol ; aucune copy « survolez ».
38. [x] Ni `filter: blur()` animé, ni `box-shadow`, ni `will-change` permanent (`grep`).
39. [~] Réduit : ni Lenis (engine), ni GL, ni scrub, ni loader, rideau en fondu 0,2 s de l'engine ; `reduced.hiddenText`/`moving` à confirmer en phase 3 (mesure maison : 0 et false).
40. [x] GL sans objet, décision écrite (Concept Card), aucune ligne `// GL`.
41. [x] Sans objet (pas de GL).
44. [~] Skip link premier (`Base.astro`), focus dans l'accent (`engine.css:33`) ; à confirmer par `keyboard.stops` en phase 3.
45. [ ] Contraste AA : phase 3 (axe).
46. [x] Texte réel partout, aucun canvas.
47. [~] Cibles : mesure 390 px, aucune cible sous 24 px ; « Réserver » et « Appeler » à 2,75 rem (44 px).
