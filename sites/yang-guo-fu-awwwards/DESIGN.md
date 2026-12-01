# DESIGN.md : Yang Guo Fu, variante awwwards (phases 1 et 2)

## Brief
- Sujet : Yang Guo Fu (Yangguofu Malatang Namur), Rue Saint-Jacques 30, 5000 Namur. Malatang à composer au poids (3,49 € les 100 g, minimum 400 g), 4 bouillons dont 2 vegan, 6 sauces. Site statique sous `base` /yang-guo-fu/awwwards/.
- Publics : midi (12 h à 15 h), soir (18 h à 22 h), curieux qui ne connaissent pas le malatang, végétariens et vegan, habitués qui veulent la commande en ligne.
- Métier : comprendre le principe en 3 secondes, voir la carte, appeler ou commander en ligne. Pas de réservation de table connue.
- Ressources : 8 visuels de marque (aucune photo du local, de la salle ni de l'équipe), logo 200 px non utilisé tel quel. Histoire, équipe, avis, dimanche, prix des boissons : inconnus, non inventés.
- Hypothèses : voir commentaire de tête de `src/data/site.ts` (horaires du site actuel, dimanche « à confirmer », numéro 081 60 08 89).

## Trois concepts
| | Concept | Territoire | Ancre | Orig. | Adéq. | Faisab. | Portab. (bas = mieux) |
|---|---|---|---|---|---|---|---|
| A | **Quatre gestes** : la seule structure du site est la composition du bol (Prendre, Piocher, Choisir, Composer) | service / rituel de libre-service | les 4 étapes « bol et pince, ingrédients, saveur, sauce » du site client | 4 | 5 | 4 | 2 |
| B | **Au poids** : tout se lit en grammes, la page se remplit comme un bol sur la balance | matière du métier (la pesée) | 3,49 € / 100 g, minimum 400 g | 3 | 4 | 4 | 3 |
| C | **麻 et 辣** : deux voix, l'engourdissant et le brûlant, page en deux colonnes qui s'opposent | culture Sichuan, langue | niveaux d'épices léger/moyen/extra, sinogrammes des bouillons | 4 | 3 | 3 | 3 |

Test de l'échange : A tombe si l'on remplace le nom (« bol, pince, saveur, sauce » est propre à ce service). B et C tiennent aussi pour un wok ou un ramen : plus portables.
**Choix : A.** Raison : c'est le seul système qui existe déjà dans la maison, il structure la carte, la réservation et le pied sans rien forcer. B fournit la 404 (« 0 g, votre bol est vide ») ; C fournit les sinogrammes en seconde voix (kickers, noms de bouillons, gestes du pied).

## Concept Card
- **Idée** : le site est le bol en quatre gestes ; chaque page, de l'accueil à la 404, est un moment de la composition.
- **Métaphore** : le comptoir libre-service : on prend, on pioche, on choisit, on compose.
- **Signature (et recette)** : la narration collante « Le bol en quatre gestes » sur l'aplat orange : titre épinglé, quatre verbes qui arrivent un à un, chacun avec son visuel (motion.md : pinned section + `data-split="lines"` sur les verbes, reveal `clip` des photos). Phase 2.
- **Émotion (3 premières secondes)** : appétit et franchise : le nom en plein cadre, un bol fumant sur l'ardoise, « Un bol, une pince. »
- **Verbe** : Piocher.
- **Capture** : le bandeau orange « PIOCHER » avec le visuel du bol et le chiffre 2.
- **Ancre** : les quatre étapes du site client, le prix au poids 3,49 € / 100 g, minimum 400 g, Rue Saint-Jacques 30.
- **Théâtre** : loader non (un restaurant de midi : l'information d'abord, pas d'attente) ; GL non (les photos sont des visuels de marque 645 à 1920 px, un shader n'ajouterait rien au verbe, et le bol est la matière).

## Système
- **Palette** (rôles) : ground `#14161a` (ardoise de la photo hero), ink `#f3e8d2` (bouillon crème), muted `#a99f8d`, line `rgb(243 232 210 / .18)`, accent `#ee6a35` (orange du logo Yangguofu, éclairci pour l'AA), accent profond `#c4491f` (rideau de transition seulement : 3,7:1 avec l’ardoise, insuffisant sous du petit texte ; la section gestes et le menu passent sur l’accent `#ee6a35`, 5,9:1, en phase 2), papier `#f3e8d2` + encre `#1b1510` pour la section données, piment `#b3261e`.
- **Défauts évités** : fond crème + serif + terracotta (le crème n'est qu'une section claire et un ink, le fond est ardoise, la typo est une condensée sans empattement) ; pas d'acide sur noir, pas de dégradé violet, pas de verre dépoli, pas d'eyebrow systématique ; les chiffres 1 à 4 sont l'ordre des gestes, donc fonctionnels.
- **Typo** : display Gabarit (Big Shoulders Display 900, Google Fonts, variable), corps Corps (Hanken Grotesk, variable), sinogrammes en pile système (`Noto Sans SC`, PingFang, Microsoft YaHei) : pas de fichier CJK embarqué. 2 fichiers woff2 (35 Ko chacun), les deux préchargés.
- **Échelle** : `--t-mega` 4,5 rem à 21 rem, `--t-xl`, `--t-l`, `--t-m`, `--t-body` 16 à 18 px, `--t-s` 14, `--t-xs` 12. Display : majuscules, interligne 0,86 à 0,92, interlettrage -0,01 à -0,015 em, `text-wrap: balance`, `padding-bottom` des lignes pour les descendantes. Prix `tabular-nums`, insécables « 3,49 € », « 12 h », apostrophes typographiques, vouvoiement.
- **Grille** : 12 colonnes, gouttière fluide ; lignes fortes aux colonnes 5/6 (gauche de la colonne de contenu) et 9 ; 3 humeurs d'espacement (hero serré, sections 8 à 10 u, blocs de carte 5 u). Rayon : 0 (angles vifs).
- **Mouvement (plan, phase 2)** : easing `ease.out` pour les entrées, `ease.inOut` pour les transitions de page ; durées 0,6 à 1 s. Verbe « piocher » : les éléments entrent par le bas, pris comme à la pince (reveal `up` bref), photos `clip`. Hovers : CTA aplat qui monte (déjà en CSS), liens trait qui se déploie, images zoom 1,04 (déjà). Repos (phase 2) : la vapeur du bol monte en continu au-dessus de la photo du hero (voir § Mouvement).
- **Composition** : accueil = poster (nom en plein cadre + photo 16/9) → énoncé (statement + paragraphe asymétrique) → narration collante (4 gestes) → mur (4 bouillons décalés) → données (3,49 en papier) → pied final. Carte = liste index (bouillons avec vignettes) + liste de sauces + prix ; réservation = paire asymétrique + média plein cadre ; à propos = photo collante + récit ; 404 = chiffre « 0 g ». Mobile 390 : titre 18,4 vw sur une ligne, photo d'abord, strip des bouillons en `overflow-x` + `scroll-snap`, colonnes empilées.
- **Test de généricité** : « un modèle générique atterrirait-il ici ? » Oui : un hero sombre avec photo (changé : le nom en plein cadre prime, la photo est calée à 16/9 sur 8 colonnes) ; oui : une grille de 4 cartes (changé : tuiles décalées, scroll-snap au téléphone, et la vraie structure est la narration à 4 gestes).

## Mouvement (phase 2)
- **Module pilote** `src/motion/bol.ts` : variable = geste en cours (0 à 3), posée par un `ScrollTrigger` par geste (`top 55%`). Elle pilote le compteur collant (piste 1 à 4 masquée, `yPercent -25 × i`), le verbe du compteur, la barre de 4 segments, le filet du geste actif et la densité de la vapeur. Pointeur : la vapeur se penche vers lui (`idle.x`, au toucher la vitesse de défilement). `startIdle()` appelé une fois depuis `setup.ts`.
- **Signature** : narration collante « Le bol en quatre gestes » : colonne gauche collante (titre + grand chiffre + verbe + barre), gestes qui défilent à droite, verbes en `data-split="lines"`, photos en `clip`. Téléphone : colonne non collante, compteur masqué, chaque geste garde son chiffre (forme adaptée).
- **Repos** : trois volutes de vapeur au-dessus du bol (`.vapeur`), montée à vitesse constante avec retour par le bas (`gsap.utils.wrap`, opacité `sin(p·π)` donc saut invisible), en pause hors écran, immobiles et dessinées en mouvement réduit. Mesure : 1 808 pixels changés en 1,5 s à 1440×900 (0,14 %, au-dessus du seuil de 0,05 % et sous le seuil `settled` de 1 %).
- **Transition** « le bouillon monte » (`setup.ts`) : l’aplat orange monte par le bas, surface bombée qui s’aplanit (`borderTopLeftRadius` 50 % 18vh vers 0), 麻辣烫 au centre ; sortie vers le haut. 0,75 s puis 0,8 s.
- **Intro** : seul le bandeau du haut du hero (`data-reveal="fade" data-intro`) ; titre et photo peints dès le premier frame (LCP). Pages intérieures : titre `data-split="lines" data-intro` ; 404 : « 0 g » `data-reveal="up" data-intro`.
- **Interactions** (3 traitements) : CTA aplat qui monte (`.btn::before`), liens texte trait qui se retire puis se redéploie plus épais (`@keyframes trait`), images qui avancent (zoom 1,04). Tout sous `@media (hover: hover)` et repris sur `:focus-visible` ; `:active` sur boutons et liens.
- **Menu téléphone** : bouton « Menu » (`aria-expanded`, `aria-controls`), tiroir plein écran orange (`role="dialog"`, `aria-modal`), focus piégé, Échap ferme, focus rendu au bouton (`src/motion/menu.ts`, repris d’un site frère).
- **Loader** : aucun (décision phase 1). **GL** : aucun, lignes `// GL` retirées.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (ni braise, ni pavage, ni gril, ni cadre, ni solde courant, ni phrase unique) : « au poids » est écarté en B justement parce qu'il frôle le solde courant.
3. [x] Concept Card au format exact, verbe « Piocher ».
4. [x] Concept au pied (`Pied.astro` : quatre verbes), carte (blocs Prendre/Choisir/Composer, `carte.astro`), réservation (« Venez, ou appelez »), 404 (« Votre bol est vide », `404.astro`).
5. [x] Moment signature et recette : narration collante des gestes (`index.astro` section `.gestes`, `.gestes__titre { position: sticky }`), animation en phase 2.
6. [x] Palette de 6 rôles, références nommées : tokens.css:6-17.
7. [x] Aucun des défauts à éviter : voir Système.
8. [x] Test de généricité : voir Système.
9. [~] Détails 7 à 8 : sélection orange (`site.css:2`), focus orange (`site.css:3`), favicon bol (`public/favicon.svg`), 404 dans le concept faits ; OG composée : capture de l'accueil (`public/og.png`), à recomposer en phase 3 ; pied en composition finale : fait.
10. [x] Polices : 2 woff2 dans `public/fonts`, préchargées (`Base.astro`).
11. [x] Échelle fluide unique : tokens.css `--t-*`, grands sauts (mega/xl/l/m/body).
12. [x] Display réglé : `.display` dans `site.css`.
13. [x] Corps 16 à 18 px, UI 12 à 14 px, mesure `max-width` en ch.
14. [x] Typographie française : insécables, « » et apostrophes dans `site.ts` et pages.
15. [~] Grille 12 colonnes et lignes fortes (col. 5/6 et 9) : faits ; cadre quatre coins : non retenu, remplacé par le filet horizontal de chaque section (justifié : le concept est séquentiel, pas encadré).
16. [x] Familles de section : poster, énoncé, narration collante, mur, données, pied : chacune une fois sur l'accueil.
17. [x] Hero en 3 s : nom, cuisine, adresse, Appeler / Voir la carte au-dessus de la flottaison (mesuré 1440×900 : bas du CTA vers 880 px après réglage).
18. [x] Mobile 390 recomposé : `site.css` bloc final `@media (max-width: 900px)`, scrollWidth 390 sur les 4 pages (mesure Playwright).
19. [x] Menu mobile accessible : test Playwright 390 px : `aria-expanded` true, focus sur « Fermer », 8 tabulations restent dans le menu, Échap : `hidden` true, `aria-expanded` false, focus rendu au bouton.
20. [x] Engine verbatim, `astro.ts`, `transition:persist` sur `#gl`/`#curtain`/`#cursor` (Base.astro:71-73), `transition:animate="none"` sur `<html>` (Base.astro:38).
21. [x] Une horloge : `grep addEventListener('scroll')|requestAnimationFrame` dans src/motion, pages, composants, layouts = 0 ; vapeur et repos sur `gsap.ticker`.
22. [x] Code de page dans `onPage()` avec nettoyage : bol.ts:70-76, menu.ts:5-48.
23. [x] Aucune CSS `transform` sur élément GSAP : `.volute`, `.compteur__piste`, `.curtain__panel`, `.tiroir`, `.tiroir__lien`, `.photo` sans `transform` CSS (le repli réduit utilise `translate`, GSAP absent).
24. [x] Module pilote avec `startIdle` et pointeur : bol.ts:13-25.
25. [x] Loader : aucun, décidé (Concept Card).
26. [x] Transition du concept, 0,75 s et 0,8 s (setup.ts) ; navigation mesurée accueil vers carte 1 681 ms aller-retour du rideau compris.
27. [x] Intro `data-intro` ; premier frame = titre et photo peints (index.astro).
28. [x] Épinglage : CSS `position: sticky` (`.gestes__colle`), aucun `pin` GSAP.
29. [x] Repli statique dessiné : volutes fixes visibles, compteur masqué, tout le texte visible (Playwright réduit : 0 élément caché sur /, /carte/, 404).
30. [x] Copies décoratives `aria-hidden` : compteur, barre, vapeur, sinogrammes du menu ; aucun titre dupliqué.
31. [x] Une famille d’easing (`ease.out`, `ease.inOut`, `ease.soft`), durées 0,35 à 1,3 s, stagger des tuiles 80 ms.
32. [x] Trois traitements : aplat, trait, image.
33. [x] Hover sous `(hover: hover)` (site.css:174), repris sur `:focus-visible` (site.css:183-191), états instantanés mais visibles en réduit.
34. [x] Liens texte soulignés au repos (`.lien { background-size: 100% 1px }`).
35. [ ] `hover.noHoverChange` : à lire dans report.json (phase 3).
36. [~] Repos voulu (vapeur, 1 808 px en 1,5 s) : `idleMotion` à confirmer dans report.json (phase 3).
37. [x] Curseur natif visible (`#cursor` décoratif, masqué au toucher) ; rien ne dépend du hover au toucher.
38. [x] Pas de blur animé, pas de `box-shadow`, aucun `will-change` ajouté.
39. [x] Réduit : Lenis non créé (scroll.ts), pas de GL, pas de scrub, pas de loader ; 0 texte caché (Playwright) ; vapeur immobile.
40. [x] GL : sans objet, décision écrite (Concept Card), lignes `// GL` supprimées.
41. [x] Sans objet (pas de GL).
44. [~] Skip link « Aller au contenu » en premier (Base.astro:70) ; focus orange, crème sur bouton, encre sur l’aplat orange : à confirmer par report.json.
45. [~] Contraste : section gestes et menu passés sur `#ee6a35` (5,9:1 avec `#14161a`), survol de `.btn--sombre` sur piment (5,3:1 avec le papier) ; reste à mesurer (phase 3).
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : « Menu », « Fermer », « Appeler » d’en-tête et du menu à 44 px (2,75 rem) au téléphone ; à confirmer par `smallTargets`.
