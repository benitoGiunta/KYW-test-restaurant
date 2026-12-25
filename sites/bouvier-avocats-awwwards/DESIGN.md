# Cabinet d’avocats Bouvier, variante awwwards

## Brief
- Sujet : cabinet d’avocats à Beez (Namur), fondé en 1967, six avocats.
- Publics : particuliers, entreprises, personne attendue à une audience, confrère ou notaire qui oriente.
- Métier du site : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : histoire datée, portraits noir et blanc des six avocats, portrait du fondateur, façade jour et soir, salle, photo de groupe, honoraires (méthode sans montant), FAQ.
- Contraintes : statique, `base`, déontologie avocat v3, aucun contenu inventé.

## Trois concepts
| Concept | Territoire | Phrase | Orig. | Adéq. | Fais. | Portab. |
|---|---|---|---|---|---|---|
| Trois plaques | lieu | Le cabinet se lit par les plaques de rue de ses trois adresses, jusqu’au 40 | 4 | 5 | 5 | 1 |
| La maison allumée | bâtiment | Chaque fenêtre de la façade ouvre une personne ou une matière | 4 | 3 | 2 | 2 |
| Le rôle | métier | Les matières et les avocats comme un rôle d’audience | 2 | 4 | 4 | 4 |

Choix : Trois plaques. Elle repose sur un fait propre à ce cabinet (rue Borgnet 1967, rue des Tanneries 13 en 1986, avenue Reine Elisabeth 40 depuis 2008) et échoue au test de l’échange avec tout autre cabinet. La façade du soir sert de détail à la page Rendez-vous.

## Concept Card
```
Idée : un cabinet namurois raconté par ses trois adresses.
Métaphore : la plaque de rue et le numéro de porte.
Signature : les trois plaques en trajet, puis le 40 géant qui se compose (compteur 13 vers 40, recette motion.md à la phase 2).
Émotion (3 premières secondes) : une maison stable, à une adresse précise.
Verbe : poser (une plaque se pose, à plat, sans rebond).
Capture : BOUVIER en capitales étroites face à la maison et à la plaque « 40 ».
Ancre : 1967 rue Borgnet, 1986 rue des Tanneries 13, 2008 avenue Reine Elisabeth 40.
Théâtre : loader non (le public vient appeler) ; GL non (rien dans le concept ne l’exige).
```

## Système
- Palette : `ground` #e9eceb (mortier), `paper` #ffffff, `ink` #18222c (ardoise du toit), `muted` #45515c, `line` #b7c0c6, `accent` #963a20 (brique de la façade), `curtain` #24384b (émail des plaques, pierre bleue).
- Typo : Archivo variable, un seul fichier. Plaques et titres en chasse 68 %, graisse 750 ; texte en chasse normale, 17 px, interligne 1,5.
- Échelle : `--t-mega`, `--t-xl`, `--t-l`, `--t-m`, `--t-body` (17 px minimum partout).
- Grille : deux moitiés 6/6 à l’accueil, paires 5/7 et 7/5 ailleurs, gouttière `clamp(1.25rem, 4vw, 4rem)`. Rayon : zéro.
- Mouvement (phase 2) : une variable `--pose` (0 à 1) pilotée par `src/motion/plaques.ts` ; une plaque se pose à plat (descente de 1,25 à 1,5 rem et opacité, `expo.out`, 0,9 à 1,1 s, sans rebond). Easing : `ease.*` de l’engine seulement (`expo.out`, `expo.inOut`, `power3.out`).
- Signature : sur la bande bleue, le filet blanc des adresses se trace au défilement (scrub 0,6) et pose chaque plaque qu’il atteint, 1967, 1986, 2008 ; au téléphone, chaque plaque empilée se pose en entrant dans l’écran. Le compteur « 13 vers 40 » prévu en phase 1 est abandonné : phase-2.md interdit tout compteur ou chiffre animé (déontologie § 2).
- Intro : la plaque « 40 » du hero se pose à 0,25 s ; le h1 et le texte du hero sont peints d’emblée (LCP). Titres intérieurs en `data-split="lines"` (`data-intro` pour les h1).
- Transition : une plaque d’émail plein écran (filet blanc intérieur) descend en 0,6 s, porte le nom de la page d’arrivée, se relève en 0,7 s.
- Pointeur : la plaque « 40 » suit le pointeur de 6 px au plus (`--px`, `--py`, `quickTo`).
- Repos : 2,5 s sans interaction, un reflet traverse une fois l’émail de la plaque « 40 » (1,8 s) puis tout s’arrête ; repart après l’interaction suivante ; en pause hors écran ; absent en mouvement réduit (WCAG 2.2.2).
- Survols, 3 traitements : remplir par la gauche (boutons, registre, filtres, filet de nav en brique) ; soulever (portraits) ; liens texte soulignés au repos, trait épaissi et brique au survol. Même état au `:focus-visible`, survols sous `@media (hover: hover)`, `:active` en appui de 2 px.

## Composition
```
Accueil   [titre + appel | maison + 40]  / bande bleue : 3 plaques en ligne / registre des matières / six portraits / pied plaque
Matières  [titre + sommaire] / sections 6/6 (nom | situations + avocats), rubriques sans situations resserrées en une ligne (matière | noms, révision 1 : page trop longue) / appel
Cabinet   [titre | chapo] / photo de groupe / plaques en colonne | portrait du fondateur / six fiches 4/7 / salle 7/5
Rendez-vous [titre + numéro géant] / façade du soir | adresse / avant de venir (details) / formulaire 5/7
Honoraires [méthode] / règlement | prestations / bande bleue aide juridique / appel
Pied      plaque géante « avenue Reine Elisabeth 40 » puis coordonnées
390 px    en-tête sur deux rangées (nom, menu ; adresse, téléphone), une colonne, BOUVIER à 25 vw, galerie 2 colonnes, plaques empilées
```

## Test de généricité
Un modèle générique prendrait bleu marine, or et serif en capitales : remplacé par mortier, brique et émail bleu, Archivo étroit. Il ferait une grille d’icônes de matières : remplacé par un registre et des sections avec les avocats. Il mettrait « votre partenaire » en titre : le titre est le nom, l’adresse fait le reste.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l’échange : § Trois concepts.
2. [x] Aucun exemple travaillé de concepts.md : la plaque de rue n’en reprend aucun.
3. [x] Concept Card exacte, verbe compris : § Concept Card.
4. [x] Concept au pied, matières, rendez-vous, 404 : `Base.astro` (plaque géante), `matieres.astro` (matière, avocats), `rendez-vous.astro` (« Venir au 40 »), `404.astro` (plaque 404).
5. [x] Moment signature animé : filet du trajet qui pose les plaques (`src/motion/plaques.ts` `trajet()`, `site.css` `.trajet__filet`), mesuré : `--f` 1 et trois plaques à opacité 1 après défilement à 1440 et 390.
6. [x] Palette 7 rôles (6 teintes hors blanc), références réelles : `tokens.css`.
7. [x] Aucun des défauts à éviter : `tokens.css`, `site.css`.
8. [x] Test de généricité : ci-dessus.
9. [x] Détails : `::selection` brique (`site.css` l. 14), anneau de focus brique, blanc sur bleu ; `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (`Base.astro`) ; OG et 404 de la phase 1 (OG à relire en phase 3).
10. [x] Polices : `public/fonts/archivo-100_900-normal.woff2`, préchargé dans `Base.astro`.
11. [x] Échelle fluide unique : `tokens.css`.
12. [x] Display réglé (chasse, interligne, interlettrage) : `site.css` `.titre-mega`, `.titre-xl`.
13. [x] Corps et UI à 17 px : `tokens.css`, surcharge du pied KYW (`getComputedStyle` 17px à 5 largeurs).
14. [x] Typographie française : apostrophes courbes, insécables des heures et du téléphone (`site.ts`, `.num`).
15. [x] Grille et lignes fortes : `site.css` (`.hero`, `.duo`, `.fiche`).
16. [x] Familles de section non répétées dans une page : § Composition.
17. [x] Hero en 3 s : nom, téléphone, adresse, « Prendre rendez-vous » dans le premier écran à 1440, 1280, 1024, 390, 320 (mesure Playwright).
18. [x] Mobile recomposé, sans débordement à 390 et 320 (`scrollWidth` égal à la largeur).
19. [x] Menu mobile : `<dialog>` modal plein écran, `aria-expanded`, Tab bouclé (`setup.ts` `boucle`), Échap, focus rendu ; mesuré à 390 : 0 focus hors du menu sur 12 Tab et 4 Maj+Tab, focus rendu au bouton.
20. [x] Engine de la skill (copie wallaw) avec les trois corrections v3 : `traverse` → `scrollTop: false` (`astro.ts` l. 23), saut d’ancre après `initPage()` avec `lenis.resize()` et marge d’en-tête (`index.ts` l. 100-108, `scroll.ts` `marge`), révélations en opacité seule + `focusin` + secours CSS 2,5 s (`reveal.ts` l. 50-74, `engine.css` l. 66-71) ; `transition:persist` sur `#curtain` (pas de `#gl` ni de `#cursor`) ; `transition:animate="none"` sur `<html>`.
21. [x] Une horloge : aucun `addEventListener('scroll')` ni rAF maison dans `src/motion/` (ceux de `engine/scroll.ts` l. 19, natif en mouvement réduit, et `index.ts` l. 62 sont du moteur).
22. [x] Code de page dans `onPage()` avec nettoyages (`plaques.ts` `setupPlaques`, `setup.ts`).
23. [x] Aucune CSS `transform` sur un élément GSAP : plaques et « 40 » en `translate` calculé depuis `--pose`, GSAP ne tweene que des variables.
24. [x] Module pilote `src/motion/plaques.ts` : `--pose` distribuée, pointeur (`--px`, `--py`), `startIdle()`.
25. [x] Loader : aucun (le public vient appeler ; Concept Card).
26. [x] Transition du concept : 0,6 s + 0,7 s (`setup.ts` `setTransition`).
27. [x] Intro : plaque « 40 » posée par la timeline `intro` ; h1 de l’accueil peint d’emblée.
28. [x] Épinglage : aucun (scrub du filet sans pin, `invalidateOnRefresh`).
29. [x] Repli statique : `--pose` vaut 1 par défaut, filet plein (`html:not(.motion) .trajet__filet`), reflet absent ; mesuré en réduit : 0 élément caché sur /, cabinet, matières, pas de Lenis.
30. [x] Copies décoratives `aria-hidden` : « 40 » du hero, filet, rideau ; aucun titre dupliqué.
31. [x] Une famille d’easing (`ease.*`), stagger 60 ms (portraits) et 80 ms (lignes SplitText).
32. [x] Trois traitements de survol (voir Système).
33. [x] Survols sous `(hover: hover)` et sur `:focus-visible` (`site.css` fin de fichier).
34. [x] Liens texte soulignés au repos (`.lien`, `.prose a`, `.tete__tel`, téléphone du pied, numéro géant).
35. [x] `hover.noHoverChange` vide (shoot final de l’accueil) ; les 2 `colorOnly` (lien de la bande bleue, marque) sont un fond blanc et un soulignement, lus à l’œil.
36. [x] `desktop.idleMotion` = false, immobilité voulue : un seul reflet de 1,8 s après 2,5 s d’inactivité puis arrêt (`--reflet` à 1,4, immobile 3,5 s plus tard, WCAG 2.2.2).
37. [x] Curseur natif visible (pas de suiveur) ; rien ne dépend du survol au toucher.
38. [x] Ni blur animé, ni `box-shadow` au défilement, ni `will-change`.
39. [x] Réduit : ni Lenis, ni GL, ni scrub, ni loader (mesuré) ; champs `reduced.*` en phase 3.
40. [x] GL : sans objet, décision écrite (Concept Card) ; aucune ligne `// GL` dans l’engine.
41. [x] Sans objet (pas de GL).
44. [x] Lien d’évitement en premier (`Base.astro`), focus brique, blanc sur bleu ; ancres à 76 px (1440) et 112 px (390) sous le haut, soit juste sous l’en-tête.
45. [x] Contraste AA : axe 0 violation, les « needs review » (28 à l’accueil) lus sur les planches et captures (ardoise sur mortier, blanc sur émail).
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : boutons 48 px, liens de nav et téléphone 44 px (`min-height: 2.75rem`) ; vérification `report.json` en phase 3.

## QA phase 3
42. [x] `lang="fr"`, un h1 par page, landmarks : axe 0 violation (accueil, matières, 404).
43. [x] Titre, description, canonical, OG, favicon, sitemap (`sitemap-index.xml` lié), JSON-LD (`Base.astro`) ; OG relu à l’œil, accents corrects.
48. [x] Images par `astro:assets` (WebP, dimensions), 0 requête en échec.
49. [x] LCP mobile 2168 ms. 50. [x] CLS 0. 51. [x] JS 61 Ko gz, page la plus lourde 1009 Ko (`/cabinet/`), police woff2. 52. [x] `settledMs` 2434, `scrollFps` 60.
53. [x] 0 tiret long dans le HTML, CSS, SVG et XML construits. 54. [x] Audit : 0 filler, 0 cliché ; 2 répétitions justifiées (sommaire et titre de section). 55. [x] Téléphone et rendez-vous sur chaque page (en-tête). 56. [x] 0 placeholder.
57. Sans objet : aucun crédit photo (auteur non nommé par la source, déontologie § 1).
58. [x] `controle-metier.sh` : 0 ALERTE ; « spécialisation » = intitulés de diplômes ; mise en garde sur le formulaire ; page Mentions.
58bis. [x] Meta robots sur toutes les pages. 59. [x] Pied KYW partout, 17 px. 60. [x] 0 requête en échec sous la base.
61. [ ] Deux passes jury avec critique neuf : non fait (auto-notation unique, voir RAPPORT.md). 62. [ ] Sans objet sans critique indépendant. 63. [x] Écarts justifiés dans RAPPORT.md ; aucun accessoire retiré.
