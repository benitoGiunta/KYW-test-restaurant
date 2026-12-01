# DESIGN.md : Chez Rouge, variante awwwards

## Brief
- Sujet : Chez Rouge, bistrot de quartier, rue Saint-Jean 7, Namur. Chef Antoine Noel. Carte courte (14 plats), cuisine ouverte sur la salle. Cuisine du mardi au samedi (midi, soir), bar tous les jours.
- Publics : midi (travailleurs du centre), soir (couples, amis), touristes, habitués du quartier. Métier du site : réserver, venir, lire la carte.
- Ressources : un dessin au trait de la façade (le seul rouge est le panneau de la vitrine), le logo rouge (personnage au verre, à la fourchette et à la baguette), un scan de presse (non utilisé). Aucune photo de salle ni de plat.
- Contraintes : statique, `base` /chez-rouge/awwwards/, réservation par liens (Zenchef sur chezrouge.be, téléphone, e-mail).
- Hypothèses : voir RAPPORT.md.

## Trois concepts
1. **Le rouge unique** (territoire : le dessin et le lieu). Tout est tracé à l'encre noire sur papier blanc, comme la façade ; le rouge n'apparaît que là où l'on vous attend (panneau de vitrine, réservation). Ancre : le dessin de façade dont le seul élément rouge est le panneau « CHEZ ROUGE ». Originalité 4, adéquation 5, faisabilité 5, portabilité 1. Test de l'échange : la phrase cite un dessin et un logo propres à ce restaurant, elle ne tient pas ailleurs.
2. **Boire et manger** (territoire : le rythme horaire). Deux horloges : le bar tous les jours, la cuisine du mardi au samedi. Ancre : « Boire : du lundi au dimanche / Manger : du mardi au samedi ». Originalité 3, adéquation 4, faisabilité 5, portabilité 2. Écarté comme concept, retenu comme détail : le tableau de la semaine de l'accueil.
3. **La passe** (territoire : la brigade, la cuisine ouverte). Le site se lit comme un pass entre cuisine et salle. Ancre : cuisine ouverte sur la salle (Le Vif). Originalité 3, adéquation 4, faisabilité 3, portabilité 3 (tout restaurant à cuisine ouverte). Écarté : seul un détail survit (titre « La cuisine est dans la salle »).
Choix : n°1, parce qu'il part des deux seuls objets visuels du client et tient du hero au pied, à la carte, à la réservation et à la 404.

## Concept Card
- **Idée** : une feuille blanche, un trait d'encre, un seul rouge.
- **Métaphore** : le site est le dessin de la façade, redessiné page après page ; le rouge est le panneau allumé dans la vitrine.
- **Signature (et recette)** : le trait se trace (rules et soulignés qui se dessinent de gauche à droite, motion.md « line draw / underline reveal ») ; phase 2 : le panneau « CHEZ ROUGE » de la façade s'allume en rouge à l'arrivée, le reste du dessin se trace au trait.
- **Émotion (3 premières secondes)** : on sait qu'on est dans un bistrot de quartier namurois, net, un peu graphique, qui sait ce qu'il sert.
- **Verbe** : tracer.
- **Capture** : l'accueil à l'arrêt, « CHEZ ROUGE » en condensé noir à gauche, la façade dessinée à droite, un seul bouton rouge.
- **Ancre** : dessin de façade de la rue Saint-Jean 7, logo manuscrit rouge, horaires Boire / Manger.
- **Théâtre** : loader non (le site pèse peu, le premier cadre est déjà l'affiche) ; GL non (un dessin au trait n'en tire rien, le rideau de transition rouge suffit).

## Système
- **Palette** (références : encre de dessinateur, enseigne rouge de bistrot, papier d'architecte) : `ground` #FFFFFF (fond du dessin), `ink` #16110F, `muted` #5B504B (7,5:1), `line` #16110F, `accent` #D83828 (échantillonné sur le logo), `accent-ink` #B52A1C (petit texte rouge), `curtain` #D83828. Défaut n°1 évité : pas de crème, pas de serif, pas de terracotta (rouge franc d'enseigne, blanc pur).
- **Typo** : Big Shoulders 800 (condensé industriel, rappel du bardage et de la typo condensée du site actuel) pour affiches, titres, plats ; DM Mono 400/500 (monospace du site actuel) pour le corps et l'interface. Polices téléchargées par `font.mjs`, 3 fichiers, 2 préchargés. Échelle fluide `--t-mega` (5,6 à 16,5 rem, bornée par 27 svh) `--t-xl` `--t-l` `--t-m` `--t-body` `--t-s` `--t-xs` ; display : interligne 0,82 à 0,92, interlettrage -0,012 à -0,02 em, retrait optique -0,04 em, `text-wrap: balance` ; corps 16 à 17 px, interligne 1,55, mesure 60 car. ; prix `tabular-nums` ; insécables dans « 24 € » et « 12 h 30 », apostrophes courbes.
- **Grille** : 12 colonnes (gouttière fluide), lignes fortes : le trait d'encre de 1,5 px entre toutes les rubriques, et la colonne de gauche des titres. Humeurs d'espacement : serré, normal, aéré. Rayon : 0 partout (angles vifs du dessin).
- **Mouvement (livré en phase 2, voir § Mouvement livré)** : easing `ease.out` pour les tracés, `ease.inOut` pour le rideau ; durées 0,4 à 0,9 s. Hovers : CTA = l'encre monte dans le bouton ; liens et nav = le soulignement se retrace ; plats = trait de la ligne qui s'épaissit. Phase 1 : hovers CSS en place (CTA, liens). État de repos : le panneau de la vitrine respire (opacité 0,85 à 1, très lent) et le jour courant s'allume dans le tableau de la semaine ; coupé sous reduced motion.
- **Plan de composition** : Accueil : affiche (texte 7 col. / dessin 5 col.), données (tableau semaine, deux lignes), index (3 plats phares en grand), paire asymétrique (logo / texte), aplat rouge (pied de réservation). Carte : rubriques à titre collant (3 col.) et liste (9 col.) séparées par le trait. Histoire : texte 7 col. + fiche chef, liste de presse. Réservation : trois actions + formulaire mailto, fiche venir et horaires. 404 : le bonhomme du logo s'éloigne, trait pointillé rouge. Mobile 390 : hero empilé (titre 6 rem+, CTA avant le dessin), tableau semaine abrégé (oui/non), titres de carte au-dessus des listes.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui sur la liste de carte en lignes ruled : passée en titres display de 9 col. avec titre collant ; oui sur l'accueil centré : remplacé par affiche asymétrique ; oui sur les cartes à 3 colonnes : aucune.

## Sur-utilisation de la skill (preuves)
1. [x] Trois concepts notés, ancre, test de l'échange (§ Trois concepts). 2. [x] Aucun exemple travaillé de concepts.md (pas de braise, pavage, cadre, solde, phrase unique). 3. [x] Concept Card au format exact. 4. [x] Concept au pied (ligne de sol pointillée, pied.astro `.pied__sol`), carte (traits), réservation (aplat rouge), 404 (`404.astro`, trait pointillé rouge). 5. [x] Moment signature et recette (§ Concept Card ; livré en phase 2). 6. [x] Palette 6 rôles, références. 7. [x] Aucun des 8 défauts (crème+terracotta évité, pas de dégradé, pas d'eyebrow systématique, pas de 01/02/03). 8. [x] Test de généricité. 9. [x] Détails : sélection rouge (`::selection` site.css), focus rouge 3 px, favicon porte arquée rouge (public/favicon.svg), og.png composé depuis l'accueil, pied en composition, 404 dans le concept.
10. [x] Polices : Big Shoulders + DM Mono (public/fonts, tokens.css). 11. [x] Échelle fluide unique (tokens.css). 12. [x] Display réglé (`.display`, `.mega`). 13. [x] Corps 16 à 17 px, UI 13 à 14 px. 14. [x] Typographie française (insécables dans site.ts).
15. [x] Grille 12 col., lignes fortes, trait comme cadre. 16. [x] Une famille de section au plus une fois par page. 17. [x] Hero en 3 s : nom, cuisine, CTA visibles à 1440x900 (mesure : CTA bas 860 px). 18. [x] Mobile 390 recomposé : aucun débordement (scrollWidth 390 sur les 5 pages), titres 20 vw, tableau abrégé.

## Mouvement livré (phase 2)
- **Pilote** `src/motion/trait.ts` (variable : avance du trait, vitesse de défilement, pointeur via `idle.ts`) : façade tracée du toit à la rue (`--trace`, 1,5 s, `ease.inOut`), panneau CHEZ ROUGE allumé en clignotement d'enseigne (`--lum`, 0,7 s), filets d'encre redessinés de gauche à droite au défilement (`ScrollTrigger.batch`, 0,9 s, stagger 60 ms), ligne de rue pointillée qui défile (repos, accélérée par le défilement et le pointeur à droite), jour courant du tableau allumé en rouge.
- **Signature** : copie LCP en crayon gris (opacité 0,22), copie « encre » révélée par `clip-path` piloté par `--trace`, copie « panneau » coupée au rectangle de l'enseigne (mesuré : x 67,5 à 82,4 %, y 75,6 à 82,8 % du dessin) dont l'opacité suit `--lum`. Sans JS ou en réduit : seule l'image d'origine, en couleur.
- **Transition** (`setup.ts`) : un trait rouge se tire au milieu de l'écran (0,35 s), s'ouvre en aplat (0,45 s), se retire vers le haut sur la nouvelle page (0,8 s). `clip-path` piloté par variables (`--ct`, `--cr`, `--cb`) : GSAP interpole mal `inset(0% 0% 0% 0%)` (normalisé en 3 valeurs par le navigateur).
- **Repos** : panneau qui respire (opacité 0,72 à 1) et ligne de rue qui défile ; mesuré 1 349 px changés en 1,5 s à 1440×900 (0,10 %, sous le seuil `settled` de 1 %), 969 px à 1280×720. Au téléphone le dessin est sous la ligne de flottaison : pas de repos visible au premier écran (décision : le hero mobile met le CTA avant le dessin).
- **Hovers** (`@media (hover: hover)` + `:focus-visible`, `:active`) : CTA = l'encre monte ; liens = souligné retracé, plus épais (1,5 à 3 px) ; plats de l'index (désormais liens vers la rubrique de la carte) et de la carte = filet du haut qui s'épaissit (1,5 à 5 px). Pas de curseur suiveur.
- **Menu mobile** (≤ 640 px) : bouton « Menu », overlay rouge plein écran sous l'en-tête, rideau tracé, focus piégé, Échap, focus rendu.

## Sur-utilisation, phase 2 (preuves)
19. [x] Menu mobile : `Header.astro` (`aria-expanded`, `aria-controls="menu"`), `motion/menu.ts` (piège Tab, Échap, retour du focus) ; mesuré à 390 : ouvert, focus « Accueil », 7 Tab restent dans le menu, Échap ferme et rend le focus au bouton.
20. [x] Engine verbatim, `engine/astro.ts`, `transition:persist` sur `#curtain` (pas de `#gl` ni `#cursor`), `transition:animate="none"` sur `<html>` (Base.astro).
21. [x] Une horloge : grep `addEventListener('scroll'|requestAnimationFrame` dans `src/motion`, `src/pages`, `src/components` = 0 ; tout par `gsap.ticker` (`idle.ts`, `trait.ts`).
22. [x] Code de page dans `onPage()` avec nettoyage (`trait.ts`, `menu.ts`).
23. [x] Aucune CSS `transform` sur élément GSAP (`.btn:active` passé en `translate`) ; GSAP n'anime que des variables (`--t`, `--trace`, `--lum`, `--ct/--cr/--cb`, `--mb`) et `yPercent` des lignes du menu.
24. [x] Pilote `motion/trait.ts` + `startIdle()` (`idle.ts`) et pointeur (`idle.x` accélère la rue et avive le panneau).
25. [x] Loader décidé : aucun (Concept Card), pas de composant ni de `role="status"`.
26. [x] Transition du concept 0,8 s par sens (mesure : couvert à 801 ms, découvert à 1 704 ms).
27. [x] Intro : `data-split="lines" data-intro` sur les 5 h1 ; tracé de la façade dans la timeline d'intro ; premier frame = affiche complète en crayon.
28. [x] Épinglages : aucun (titres de rubrique en `position: sticky` CSS seulement).
29. [x] Repli statique : en réduit `motion` absent, 0 élément caché, 0 `.trace`, copies de façade en `display: none` (mesure navigateur).
30. [x] Copies décoratives `aria-hidden` (`.facade__encre`, `.facade__panneau`, `alt=""`) ; pas de titre dupliqué.
31. [x] Une famille d'easing (`ease.out`, `ease.inOut`) ; durées du tableau Timing ; stagger 50 à 60 ms.
32. [x] Un traitement par rôle, 3 au total, verbe « tracer ».
33. [x] Hover sous `(hover: hover)`, même état sur `:focus-visible`, visible en réduit (souligné épais sans animation).
34. [x] Liens texte soulignés au repos (`.lien`).
35. [ ] `hover.noHoverChange` : phase 3 (report.json).
36. [x] Repos mesuré (diff de pixels ci-dessus) ; `idleMotion` à confirmer en phase 3.
37. [x] Curseur natif, rien ne dépend du hover au toucher.
38. [x] Pas de blur animé, pas de `box-shadow` au scroll (l'ombre interne du jour courant est statique), pas de `will-change`.
39. [x] Réduit : ni Lenis (engine), ni GL, ni scrub, ni loader ; champs `reduced.*` en phase 3.
40. [x] GL sans objet, décision écrite (Concept Card).
41. [x] Sans objet (pas de GL).
44. [x] Skip link en premier (Base.astro) ; focus rouge 3 px, blanc sur l'aplat et le menu rouges.
45. [ ] Contraste AA : phase 3.
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : bouton Menu 44 px, Réserver 44 px au téléphone, 48 px sous `pointer: coarse` ; liens en ligne en `inline-block` + padding sous `pointer: coarse`.

## Phase 3 (preuves)
42 à 60 : audit.txt 0 FAIL ; report.json home2/carte/histoire/reservation (failed 0, overflow false, axe serious 0, LCP 1208 ms, CLS 0,007, scrollFps 60, idleMotion true) ; robots présent partout ; 0 tiret long ; sitemap-index lié. 61 à 63 : non prouvés (pas de critique neuf, outil Agent absent).
