# Le Zorba (Jambes) : DESIGN.md, variante awwwards

## Brief
- Sujet : restaurant grec familial de Jambes (Namur), maison de 1972, famille Sopa Ekrem et fils depuis 1982. Brochettes à la grecque (spécialité), grillades au feu de bois, mezze, 73 lignes de carte en 8 chapitres. Tous les plats sont à emporter. Fermé le mardi.
- Publics : midi (travail, quartier), soir (familles, groupes), habitués de Jambes, clients à emporter. Peu de touristes.
- Métier du site : appeler pour réserver (téléphone seulement), lire la carte (aujourd'hui en images, ici en texte), venir (adresse, horaires).
- Ressources : 9 photos du client (façade de soir au néon bleu, salle, 7 plats), carte transcrite. Ni logo vectoriel, ni avis citables, ni photo d'équipe.
- Contraintes : site statique, `base` /zorba-jambes/awwwards/, noindex, pied KYW, pas de backend.
- Hypothèses : horaires du site officiel (flyer 2023 et Trouve Ton Resto divergent, voir RAPPORT.md) ; aucun contenu fictif en phase 1 ; pas de loader ni de GL.

## Trois concepts
| | A. La broche (matière) | B. L'enseigne (lieu, identité) | C. La table partagée (process) |
|---|---|---|---|
| Phrase | La page est une brochette : les sections sont enfilées sur un fer vertical que l'on tourne | Le site est l'enseigne au néon bleu de la façade : un tube court le long de la page, fait un coude vers chaque titre et ne brille que pendant le service | Tout se pose au centre de la table : la carte est un plateau tournant de plats à partager |
| Règle de mise en page | axe vertical, pièces alternées | colonne forte à gauche = tube, coudes vers les titres | centre fixe, plats autour |
| Verbe | tourner | s'allumer | poser |
| Typo | condensée lourde | condensée lourde, contour lumineux | sans serif large |
| Palette | braise, fer | bois de nuit, bleu néon, nappe rouge et blanche | nappes, olives |
| Signature | le fer tourne avec le scroll | le tube se trace et s'allume avec le scroll ; il s'éteint hors des heures de service (heure de Bruxelles) | les plats tournent au centre |
| Frame partageable | le fer et ses pièces | « Le Zorba » en tube bleu devant la façade | le plateau |
| Ancre | brochettes à la grecque (spécialité) | le néon bleu réel de la façade, les horaires réels, le mardi fermé | le mezze |
| Originalité / adéquation / faisabilité / portabilité | 3 / 4 / 3 / 3 | 4 / 5 / 4 / 2 | 3 / 3 / 3 / 4 |
- Test de l'échange : B ne tient qu'avec ce restaurant (enseigne bleue photographiée, mardi fermé, deux services). A et C tiennent avec n'importe quel grill ou mezze.
- Choix : B (meilleur total, preuve dans les photos du client). De A on garde un détail : la liste des grillades en filets de tube. De C : le bloc mezze partagé à l'accueil. 404 : l'enseigne éteinte, « fermé le mardi ».

## Concept Card
- Idée : le site est l'enseigne de la façade : un tube de néon bleu qui ne brille que pendant le service.
- Métaphore : l'enseigne néon d'un restaurant de quartier, tubes cintrés, pattes de fixation, coudes, transformateur.
- Signature (recette) : le tube vertical se trace puis s'allume avec le scroll, un seul pilote `--allume` pour tout le tube, les titres et les boutons (motion.md « Scroll-scrubbed light » via pilote unique, `stroke-dashoffset`/`clip-path` et opacité). Entrée de page : allumage en deux clignotements puis tenue.
- Émotion (3 premières secondes) : on arrive devant la façade un soir, le nom est écrit en lumière, on sait qu'on peut appeler.
- Verbe : s'allumer (deux amorces vives puis tenue stable, jamais de rebond).
- Capture : « LE ZORBA » en tube bleu sur bois sombre, façade de soir à droite, bouton Réserver allumé.
- Ancre : l'enseigne néon bleue visible sur la photo de façade (01-facade-soir), l'horaire réel (11 h 30 à 14 h, 18 h à 22 h, fermé le mardi).
- Théâtre : loader non (le restaurant n'en mérite pas, le premier rendu est le nom en tube) ; GL non (le tube est du CSS/SVG, la matière est la photo).

## Système
- Palette (rôles) : ground `#19110F` (bois des tables, façade de nuit), ink `#F3ECE0` (nappe blanche), muted `#B0A090`, line `rgb(243 236 224 / .18)`, accent `#5E8BFF` (néon bleu de l'enseigne), curtain `#B3261E` (nappe rouge). Variante claire `.nappe` (carte, spécialité, infos) : ground `#F3ECE0`, ink `#19110F`, muted `#6B5C50`, accent `#2A4FD0` (le bleu s'assombrit pour tenir AA). Références : photo de façade, nappe rouge et blanche de la salle (01, 02), tables en bois des plats (03 à 09). Écart au défaut n°1 (crème, terracotta, serif) : crème seulement en variante claire, bleu à la place du terracotta, condensée à la place du serif.
- Typo : Tanker (display, titres, prix, horaires ; fontshare) et Switzer 400 et 600 (corps, UI ; fontshare). Échelle `--t-mega` 5 à 17,5 rem (l'enseigne), `--t-xl` 3,25 à 8,5 rem, `--t-l`, `--t-m`, corps 16 à 18 px, UI 12 à 14 px. Display : interlettrage de -0,03 em (mega) à -0,012 em, interligne 0,86 à 0,96, `text-wrap: balance`. Prix `tabular-nums`, insécables « 24 € », « 11 h 30 », guillemets français, apostrophes typographiques.
- Grille : 12 colonnes (gouttière fluide 20 à 44 px), 4 humeurs d'espacement (hero 3/5u, nuit 9/8u, serré 5u, large 12/10u). Ligne forte n°1 : le tube vertical à gauche (retrait `--spine`). Ligne forte n°2 : colonne 6 (carte : liste à droite, aside à gauche).
- Forme : un rayon, le rayon de cintrage du tube (14 px) : coudes et boutons ; images et blocs à 0.
- Mouvement (à construire en phase 2) : famille `ease.out` de l'engine, durées 0,4 à 0,5 s sur les hovers, 0,9 s l'allumage de page ; verbe « s'allumer ». Hovers : CTA = remplissage bleu qui monte (« le tube se remplit ») plus halo ; nav = filet de tube qui se trace ; plats et prix = prix qui s'allume en bleu ; liens texte = soulignement bleu qui épaissit ; utilitaires = changement de couleur. État de repos : le tube respire (variation d'intensité de 0,94 à 1 sur l'horloge GSAP unique, pause hors écran, arrêt en reduced motion) ; hors service (mardi, hors heures), le tube est à demi éteint.
- Plan de composition : accueil = poster (h1 enseigne + façade) / données (3 services) / paire asymétrique (spécialité, nappe) / mur (mezze) / média plein cadre + deux dates (maison) / statement (à emporter) / pied. Carte = index des chapitres + pour chaque chapitre aside collant (chiffre, titre, note, photo) et liste à filets pointillés. Pages : tête enseigne + blocs en deux colonnes. Mobile 390 : une colonne, hero texte puis photo, services en lignes, mur empilé, carte liste pleine largeur, nav sur deuxième rang.
- Test de généricité : un modèle atterrirait-il sur « dark + néon + glow » ? Oui pour le glow, d'où : néon limité au tube, aux titres de l'enseigne et aux CTA ; carte en variante claire à carreaux de nappe ; le néon est justifié par la façade réelle ; le tube suit les horaires réels ; 404 = enseigne éteinte le mardi. Changé : le héros n'est pas centré, pas de dégradé, pas d'eyebrow.

## Sur-utilisation de la skill (phase 1)
1. Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus (matière, lieu/identité, process). OK.
2. Aucun exemple travaillé (pas de braise qui refroidit, pas de pavage, pas de mise en place, pas de cadre de viewport, pas de solde, pas de phrase unique) : le tube est un chemin avec coudes, pas un cadre. OK.
3. Concept Card au format exact, verbe « s'allumer ». OK.
4. Concept au pied (tube de la page continué jusqu'au pied : `.wrap.tube`), à la carte (coudes sur chaque chapitre, `site.css` `.coude`), à la réservation (tube + tel allumé), à la 404 (enseigne éteinte `.enseigne--eteinte`). OK (statique ; allumage en phase 2).
5. Moment signature : tube qui s'allume avec le scroll, pilote unique `--allume` (phase 2). Prévu, recette notée.
6. Palette 6 rôles, références nommées : voir Système, `tokens.css:5-14`. OK.
7. Défauts à éviter : héros non centré, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow, pas de 01/02/03 décoratif (les chiffres de la carte sont des nombres de plats réels), pas de Inter/Fraunces/Playfair, crème seulement en variante claire justifiée. OK.
8. Test de généricité : voir ci-dessus. OK.
9. Détails 7 vers 8 : sélection en bleu (`::selection`), focus dans l'accent (`:focus-visible`), favicon `public/favicon.svg` (Z en tube), OG composée (`public/og.png`, capture du héros), pied en composition (téléphone géant + ruban de nappe), 404 dans le concept. OK.
10. Polices : Tanker 400, Switzer 400 et 600, 3 fichiers woff2 (`public/fonts`), 2 préchargées. OK.
11. Échelle fluide unique `tokens.css:21-27`, sauts mega/xl/l. OK.
12. Display réglé : voir Système. OK.
13. Corps 16 à 18 px, interligne 1,55, mesure 62 ch, UI 12 à 14 px. OK.
14. Typographie française : insécables dans `site.ts` et `carte.json`, apostrophes typographiques, « œ ». OK.
15. Grille 12 colonnes, tube en ligne forte, pas de cadre quatre coins (remplacé par le tube vertical, justifié par le concept). OK.
16. Une famille de section au plus une fois par page : accueil poster, données, paire, mur, plein cadre, statement. OK.
17. Hero en 3 s : nom, cuisine, action (mesuré à 1440x900 : CTA à y=718 à 770). OK.
18. Mobile 390 recomposé : hero empilé, services en lignes, mur en colonne, nav sur deuxième rang, pas de débordement horizontal (mesuré, `ovx` false). OK.

## Sur-utilisation de la skill (phase 2)
19. Menu mobile accessible : `<dialog id="menu">` modal sous 720 px (`Header.astro`, `motion/menu.ts`), bouton « Menu » `aria-expanded` mis à jour, plein écran, focus piégé (8 Tab restent dans `#menu`), Échap ferme, focus rendu au bouton (mesuré 17/12 : `menu-open`, `trap: true`, `menu-esc focus: true`), fermeture au clic d'un lien avant la navigation. OK.
20. Engine verbatim (`src/engine/`), adaptateur `astro.ts`, `transition:persist` sur `#curtain` (`Base.astro:71`), `transition:animate="none"` sur `<html>` (`Base.astro:39`) ; ni `#gl` ni `#cursor` (pas de GL, pas de suiveur : décision). OK.
21. Une horloge : `gsap.ticker.add(tick)` (`motion/enseigne.ts`, `startIdle`) ; grep `addEventListener('scroll'` et `requestAnimationFrame` dans `src/motion`, `src/pages`, `src/components` : aucun. OK.
22. Code de page dans `onPage()` avec nettoyage (`pilote()` : `io.disconnect`, `tubes.clear`, retrait de l'écouteur `refresh` ; `menu()` : retrait des écouteurs, fermeture du dialog). OK.
23. Aucune CSS `transform` sur élément GSAP : GSAP anime `etat` (objet JS), `--trace` des `.wrap.tube`, le panneau `.curtain__panel` (sans transform CSS) ; `:active` des boutons en `translate`, filets de nav en `scale`. OK.
24. Module pilote `src/motion/enseigne.ts` : une variable `--allume` (heure réelle de Bruxelles : 1 en service, 0,5 hors service et le mardi) distribuée au tube, aux coudes, à l'enseigne en titre ; pointeur : `--py` réchauffe le tube à la hauteur du pointeur ; `startIdle()` appelé une fois depuis `setup.ts`. OK.
25. Loader : non (décision phase 1, premier rendu = le nom en tube) ; pas de `#loader` ni de `role="status"`. OK, sans objet.
26. Transition « nappe » : l'enseigne s'éteint (0,25 s) puis la nappe rouge et blanche est tirée depuis la gauche (0,8 s, départ à 0,15 s : 0,95 s), relevée vers la droite (0,8 s) ; la page suivante se rallume par l'intro (`setup.ts`). Mesure : clic vers carte, h1 « La carte » et rideau caché. OK.
27. Intro : allumage en deux amorces puis tenue (`allumage()`), tube du premier écran tracé en 0,9 s (`intro.fromTo('--trace')`) ; h1 jamais caché (contour gris du tube éteint au départ, LCP intact, `data-intro` retiré du h1 qui n'avait pas de split). OK.
28. Épinglage : aucun ; le tracé des tubes hors premier écran est scrubbé (`scrub: 0.6`, `invalidateOnRefresh: true`) ; mesure après 2 500 px : `--trace` 1,1,1,0.66,0,0. OK.
29. Repli statique dessiné : `html:not(.motion) .wrap.tube { --trace: 1 }`, coudes allumés sans `.motion`, `html[data-service='ferme']:not(.motion)` à demi éteint ; mesure réduit : `hidden: 0`, `--trace: 1`, `--allume: 1`. OK.
30. Copies décoratives : « Fermé » de la 404 et logo du menu en `aria-hidden="true"`, aucun titre dupliqué. OK.
31. Une famille d'easing (`ease.out`, `ease.inOut`, `ease.soft` de l'engine ; CSS `--ease` = expo.out), durées 0,25 à 0,9 s, stagger des photos du mur 80 ms, des liens du menu 70 ms. OK.
32. Traitements par rôle (3) : remplissage qui monte dans le bouton-tube (CTA), filet de tube qui se trace (nav, chapitres de la carte, pied, bouton Menu), lueur qui s'allume (prix des plats, téléphone géant, logo) ; liens texte : soulignement bleu qui épaissit. OK.
33. Hover sous `@media (hover: hover)` partout dans `site.css`, même état sur `:focus-visible`, `:active` présent (boutons, filets, liens texte). OK (à confirmer par report.json en phase 3).
34. Liens texte soulignés au repos (`.lien-texte`, souligné bleu 1 px). OK.
36. Repos : courant de lumière qui remonte le tube à 150 px/s en continu (`--flux`, écoulement à vitesse constante, leçon le-royal) + respiration 0,91 à 1 ; en pause hors écran (IntersectionObserver), à zéro en réduit. Mesure : `--flux` 749 puis 659 px en 0,6 s. À confirmer `idleMotion` en phase 3.
37. Curseur natif visible, aucun suiveur ; rien ne dépend du hover au toucher (menu par clic). OK.
38. Aucun blur animé, aucun `box-shadow` animé au scroll (la lueur varie par `opacity` du pseudo-élément), pas de `will-change`. OK.
39. Réduit : Lenis coupé par l'engine (classe `lenis` absente), pas de GL, pas de scrub (pilote : retour immédiat), pas de loader ; `hidden: 0`. OK.
40. GL : sans objet, décision écrite (Concept Card « GL non »). OK.
44. Skip link « Aller au contenu » en premier (`Base.astro:70`), anneau `:focus-visible` dans l'accent. OK (preuve report.json en phase 3).
46. Texte réel partout, rien dans un canvas. OK.
47. Cibles : bouton « Appeler » et « Menu » à 44 px de haut à 390 px (mesure `mob-head`), « Réserver » `.btn` min 2,75 rem ; numéro masqué sous 480 px dans l'en-tête (libellé « Appeler » conservé). OK.
