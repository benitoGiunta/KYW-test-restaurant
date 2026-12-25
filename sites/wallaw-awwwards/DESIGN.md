# Wallaw, variante awwwards : DESIGN.md

## Brief
Sujet : cabinet Wallaw, rue Thémis 10/32 à Namur (CEKAVOCAT SRL), quatre avocats présentés sur le site actuel.
Publics : particuliers (famille, pénal, roulage, dettes), entreprises (difficultés, créances, sociétés), personne pressée par une audience, confrère ou notaire qui oriente.
Métier du site : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
Ressources : textes du site, fiches d'équipe, six photos utilisables (448 px de large au plus : jamais agrandies). Contraintes : statique, base `/wallaw/awwwards/`, déontologie avocats v2.
Faits absents, sections retirées : horaires, montants, premier rendez-vous, documents à apporter, textes par matière.

## Trois concepts
| Concept | Territoire | Ancre | Orig. | Adéq. | Faisab. | Portab. |
|---|---|---|---|---|---|---|
| A. La contraction : « Wallonie » et « Law » se resserrent en un mot | nom | appellation publiée | 3 | 3 | 5 | 3 |
| B. La ligne qui change de couleur en entrant dans le carré | système formel tiré du signe | logo et son explication publiée par le cabinet (équilibre, dualité, carré, sourire) | 4 | 5 | 4 | 1 |
| C. L'allée piétonne, bâtiment B, deuxième porte | lieu | accès publié | 4 | 3 | 4 | 2 |

Choix B : seul concept qui ne tient pour aucun autre cabinet et qui structure toutes les pages. A devient la composition du pied, C le déroulé « venir au cabinet ». Aucun exemple travaillé de concepts.md n'est repris.

## Concept Card
```
Idée:        une ligne traverse le carré brun et change de couleur : deux intérêts, un équilibre.
Métaphore:   le signe du cabinet (carré, sourire, deux couleurs) devient la règle du site.
Signature:   le sourire sous la photo des associés, qui penche puis se remet d'équilibre (GSAP rotate sur [data-sourire], phase 2).
Émotion:     posée et accueillante.
Verbe:       s'équilibrer (pencher, puis se poser).
Capture:     le carré brun avec les deux associés, traversé par la courbe brune puis claire.
Ancre:       l'explication du logo publiée par le cabinet.
Théâtre:     loader non (on vient pour appeler) ; GL non (rien à simuler, la forme est plate).
```

## Système
Palette (relevée sur le logo du cabinet) : `ground #e9ece6` (gris pâle du fond du logo), `paper #f7f8f5`, `ink #1e1815`, `muted #52483f`, `line #bfc5b9`, `accent/curtain #8f4627` (brun du carré). Ce n'est pas le défaut crème, serif, terracotta : fond gris froid, aucun serif, brun imposé par la marque existante.
Typo : General Sans (Fontshare), une seule famille, 400, 500, 600 ; deux préchargements. Échelle `--t-mega` à `--t-body` (17 px au minimum partout). Display : interlignes 0,95 à 1,05, interlettrage -0,025 à -0,045 em, `text-wrap: balance`.
Forme : angle droit partout ; une seule courbe, le sourire.
Grille : 12 colonnes, lignes fortes aux colonnes 1, 7 et 8 ; espacements `--s-1` à `--s-4` ; sous 62 rem une colonne.
Mouvement (phase 2) : easing de l'engine ; le verbe « s'équilibrer » (rotation amortie, `ease.spring`). Hover : CTA = remplissage brun, nav et liens = soulignement qui s'épaissit, matières et avocats = petit carré qui se remplit, trait brun sous portrait qui monte. Repos : après 2,4 s sans geste, le sourire fait une dernière oscillation amortie (≈ 2 s) puis s'arrête à zéro ; il ne repart qu'au geste suivant (WCAG 2.2.2 : arrêt avant 5 s).

## Plan de composition
```
Accueil   [ h1 4 verbes + CTA 7 col | carré + photo + sourire 5 col ]   poster
          [ h2 5 col            | texte 6 col ]                        paire asymétrique
          [ registre des 16 matières sur 2 colonnes ]                  index
          [ bande brune : écouter / définir / hiérarchiser, en escalier ] statement
          [ 4 portraits ; bande à défilement horizontal au téléphone ]  mur / strip
          [ Wallonie + Law = Wallaw ; coordonnées ]                     pied final
Matières  [ titre ] puis [ nom 6 col | précisions + avocats 5 col ]     registre
Cabinet   [ signe en 4 cases sur brun ] [ fiches portrait 4 / texte 7 ] [ charte + toge ]
Honoraires[ titre | méthodes en liste de définitions ]
RDV       [ deux numéros géants ] [ 3 pas d'accès (vraie séquence) ] [ aide juridique ] [ e-mail ]
404       [ « Cette page sort du cadre » | carré vide et sourire ]
```
Mobile 390 : hero en une colonne (titre, texte, CTA pleine largeur, photo), registre en une colonne, portraits en `scroll-snap`.

## Test de généricité
Changé : titre du hero (les quatre verbes publiés, pas un slogan) ; pas de serif ni de bleu marine ; pas de grille d'icônes ; le pied montre la contraction du nom.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, trois territoires, notés, ancre : tableau ci-dessus.
2. [x] Aucun exemple travaillé repris.
3. [x] Concept Card au format demandé, verbe compris.
4. [x] Concept au pied (`Base.astro`, `.pied`), matières (`.registre a::after`), rendez-vous (`.chemin li::before`), 404 (`pages/404.astro`).
5. [x] Moment signature : le sourire arrive penché à -7° et se met d'équilibre par un ressort amorti (`motion/equilibre.ts`), mesuré : -7,00 à 100 ms, 2,44 à 700 ms, 0,03 à 2,2 s, 0 dès 5 s.
6. [x] Palette à rôles, références du logo : `styles/tokens.css`.
7. [x] Aucun des défauts évités (voir Système).
8. [x] Test de généricité.
9. [ ] Sélection et focus dans l'accent (`site.css` `::selection`, `:focus-visible`), favicon, OG composée (`public/og.jpg`), 404 dans le concept ; à vérifier en navigateur en phase 3.
10. [x] Polices : `public/fonts/` (3 woff2).
11. [x] Échelle unique : `tokens.css`.
12. [x] Display réglé : `site.css` h1, h2, `.verbes p`.
13. [x] Corps 17 px, interligne 1,55, mesure 62ch.
14. [x] Typographie française : apostrophes courbes, insécables, « ».
15. [x] Grille 12 colonnes (`.grille`), lignes fortes.
16. [x] Familles de sections distinctes sur l'accueil (plan ci-dessus).
17. [x] Hero : nom, matières, téléphone et « Prendre rendez-vous » au premier écran (mesure : CTA en bas à 690 px sur 900, 598 sur 720, 594 sur 844).
18. [x] Mobile recomposé, aucun débordement à 390 et 320 (mesure `scrollWidth`).

## Mouvement (phase 2)
- Pilote `src/motion/equilibre.ts` : une variable, l'angle du sourire ; ressort sous-amorti (K 70, C 5,2) vers une cible faite du poids du défilement (vitesse Lenis, s'efface en ~1 s) et du pointeur (±2,5° selon le côté de l'écran). Ticker retiré à l'équilibre (seuils), en pause hors écran (`IntersectionObserver`), rien en mouvement réduit.
- Sourire en deux copies qui tournent ensemble : brune hors du carré, claire dans `.sourire__cadre` coupé aux bords du carré ; la couleur change exactement au bord, même penché (`components/Sourire.astro`).
- Transition : le carré brun monte penché de 6° et se pose (0,75 s), puis repart vers le haut en penchant de -4° (0,8 s) (`motion/setup.ts` `setTransition`).
- Intro : `data-split="lines" data-intro` sur chaque h1, chapô `data-reveal="up" data-intro` ; h2 en `data-split="lines"` au défilement ; aucun reveal sur un bloc qui contient un lien.
- Ancres : `anchors` de Lenis retiré ; liens `#` de la page interceptés en capture (`setup.ts`) et passés à Lenis avec focus sur la cible ; `enter()` va à la cible d'une ancre d'une autre page et garde la position au retour arrière (`engine/index.ts`, `engine/astro.ts`). Mesures 1440 : `matieres/#penal` cible à 16 px du haut (scroll-margin 1 rem) ; `#acces` même page à 0 px, focus sur la cible ; retour arrière 1400 puis 1400.
- Menu mobile (< 40 rem, avec JS) : `<dialog>` modal plein écran brun ; sans JS, la nav en ligne reste.

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : bouton « Menu » `aria-expanded` (`Base.astro:61`), `showModal` plein écran, focus piégé (8 Tab restent dedans), Échap ferme, focus rendu au bouton ; mesuré à 320, 360 et 390.
20. [x] Engine verbatim de la skill sauf ancres (voir Mouvement), `engine/astro.ts`, `transition:persist` sur `#curtain` (`Base.astro:54`), `transition:animate="none"` sur `<html>` (`Base.astro:23`) ; ni `#gl` ni `#cursor` (aucun GL, aucun suiveur).
21. [x] Une horloge : pilote, Lenis et loader sur `gsap.ticker` ; seuls restes de l'engine : un `requestAnimationFrame` unique pour `ScrollTrigger.refresh` (`engine/index.ts:62`) et l'écoute `scroll` native en mouvement réduit seulement (`engine/scroll.ts:19`).
22. [x] Code de page dans `onPage()` avec nettoyage (`setup.ts:37`, `equilibre.ts:98`).
23. [x] Aucune CSS `transform` sur un élément GSAP (`[data-sourire]`, `.curtain__panel`, cibles de reveal) ; `scale` CSS seulement sur `.btn:active` et les carrés de survol, non animés par GSAP.
24. [x] Module pilote avec `startIdle` (`equilibre.ts:57`) et pointeur (`equilibre.ts:89`), appelé une fois depuis `setup.ts`.
25. [x] Loader : non (on vient pour appeler) ; aucun `#loader` ni `role="status"`.
26. [x] Transition du concept 0,75 s et 0,8 s.
27. [x] Intro `data-intro` sur h1 et chapô ; le premier frame est le carré et le sourire penché, posé en 2 s.
28. [x] Aucun épinglage.
29. [x] Repli statique : mouvement réduit mesuré sur les 7 pages, 0 texte caché, pas de Lenis ; sourire droit (aucun réglage d'angle).
30. [x] Copies décoratives `aria-hidden` (sourire, marque du menu, verbes) ; titres non dupliqués.
31. [x] Une famille d'easing : `ease.*` de l'engine, `--ease-ui` = expo.out en CSS (`tokens.css`) ; staggers de l'engine (35 à 80 ms).
32. [x] Trois traitements dans le verbe : remplissage du carré (CTA, menu, puces de matières), carré qui se remplit et nom qui glisse (registre, avocats d'une matière), trait qui s'alourdit (liens, nav, portraits : barre brune qui monte).
33. [x] Survol sous `@media (hover: hover)`, même état sur `:focus-visible`, `:active` présent (`site.css:16-21`, `:51-61`).
34. [x] Liens de texte soulignés au repos (`site.css:16`, surcharge du `text-decoration: none` d'`engine.css`).
36. [x] Repos : oscillation amortie finie en moins de 5 s (mesure ci-dessus), relancée au geste suivant.
37. [x] Curseur natif visible, aucun suiveur ; rien ne dépend du survol au toucher.
38. [x] Pas de blur animé, pas de `box-shadow` au défilement, aucun `will-change`.
39. [x] Réduit : ni Lenis, ni GL, ni scrub, ni loader (mesure ci-dessus).
40. [x] GL sans objet, décision écrite (Concept Card) ; aucune ligne `// GL` dans l'engine.
44. [x] Lien d'évitement en premier (`Base.astro`), intercepté vers `#main` ; anneau de focus 3 px dans l'accent, clair sur le brun (`site.css:6-7`).
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : menu, nav, téléphones 44 px ; « Appeler » 52 px.
Restent pour la phase 3 (report.json) : 35, 45, et la preuve navigateur de 9, 36, 44, 47.
Finitions : favicon SVG du signe, `favicon-32.png` et `apple-touch-icon.png` (180 px) tirés du SVG, `::selection` brun.

## Sur-utilisation de la skill (phase 3)
9. Preuve navigateur : favicon, OG et 404 dans le concept (capture 404, `dist/wallaw/awwwards/favicon.svg`, `og.jpg`).
35. [ ] `noHoverChange` : marque de l'en-tête corrigée (fond encre mesuré au survol) ; lien de navigation de la page courante déjà souligné (assumé) ; autres pages non mesurées.
36. [x] `reduced.moving` false (report.json), repos fini (mesure phase 2). 44. [x] Lien d'évitement en premier (QA-build). 47. [x] `smallTargets` vide (report.json accueil et Matières).
45. [ ] axe 0 violation sérieuse sur accueil, Matières, 404 (QA-build) ; autres pages non passées à axe.
42. [x] `lang="fr"`, un h1 par page (script sur `dist/`). 43. [x] Titres uniques, canonical (hors 404), OG, twitter:card, sitemap, LegalService.
48. [x] Images par `astro:assets` (avif, webp), hero `fetchpriority="high"`. 49. [x] LCP 1024 et 1848 ms. 50. [x] CLS 0,007 et 0. 51. [x] 248 Ko, JS 61 Ko gz (audit). 52. [x] settledMs 2563, FPS 60/59.
53. [x] 0 tiret long (grep). 54. [x] 0 filler ou cliché ; phrases répétées justifiées (RAPPORT). 55. [x] Appeler et rendez-vous au premier écran. 56. [x] 0 lorem, example.com, TODO.
57. [x] Crédit « Photos : Wallaw. » et grep déontologie (RAPPORT). 58. [x] Meta robots partout. 59. [x] KywFooter et mention sur chaque page (contrôle métier). 60. [x] 0 requête en échec (QA-build, console des captures).
61. [ ] Une seule auto-notation. 62. [ ] Lecture de l'idée par un critique neuf : non faite. 63. [ ] Design et Creativity sous 8 (RAPPORT).
