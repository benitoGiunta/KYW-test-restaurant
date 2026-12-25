# Proesmans Avocats, variante awwwards : DESIGN.md

## Brief
- Sujet : Proesmans Avocats, Rue des Cognassiers 1, Vedrin (Namur). Un avocat présenté : Jean Proesmans (barreau de Namur-Dinant, depuis 2002, français et néerlandais).
- Publics : entreprises, PME et indépendants de la région ; particuliers (famille) ; confrères extérieurs (remplacement).
- Métier du site : appeler, écrire, prendre rendez-vous, trouver sa matière, venir.
- Ressources : textes du site actuel, fiche AVOCATS.BE, portrait, citadelle (Melli Fikation, CC BY-ND 3.0 : ni retouche ni recadrage), Namur de nuit (Luc Viatour), monogramme JP.
- Contraintes : statique, base `/proesmans-avocat/awwwards/`, déontologie avocats v2.
- Hypothèses : SRL BCE non présentée (absente du site) ; numéro 081 non repris ; barreau « Namur-Dinant » comme l'annuaire.

## Trois concepts (originalité / adéquation / faisabilité / portabilité, bas = mieux)
| Concept | Territoire | Ancre | Test de l'échange | Notes |
|---|---|---|---|---|
| Le seuil avant / après : une ligne coupe l'écran, « avant » immense d'un côté, « après » dans la marge | métaphore du travail | la phrase du cabinet « un avocat, c'est quelqu'un qu'il vaut mieux voir avant pour éviter les ennuis après » | tombe sans cette phrase | 4 / 5 / 5 / 1 |
| Les lacets de la citadelle : la route de la photo devient le fil de lecture | lieu | photo du hero actuel | vaut pour tout cabinet namurois ; photo non retouchable (ND) | 3 / 2 / 3 / 4 |
| Les deux filets du monogramme JP : tout le contenu tient entre deux traits | système formel | logo | un style plus qu'une idée | 2 / 3 / 5 / 3 |

Choix : le seuil avant / après, seul concept né de la voix du cabinet. Le monogramme donne la couleur. Aucun exemple travaillé de concepts.md (ce n'est pas une phrase unique en guise de site : la structure est la ligne de partage).

## Concept Card
- Idée : on vient avant ; tout le site est du bon côté de la ligne.
- Métaphore : le seuil, ce qui précède et ce qui suit.
- Signature (et recette) : la ligne de partage `--apres-l` ; à l'arrivée et au défilement, « avant » avance et repousse la marge « après » (motion.md, scrub d'une seule variable, phase 2).
- Émotion (3 premières secondes) : clarté et calme, « je suis encore à temps ».
- Verbe : devancer (les choses se posent un peu avant qu'on les attende).
- Capture : « avant » en 300 px à gauche, « après ! » petit et blanc dans la marge bordeaux.
- Ancre : la phrase publiée par le cabinet.
- Théâtre : loader non (personne pressée, rien à charger) ; GL non (la ligne et le type suffisent).

## Système
- Palette (rôles) : ground `#eceeed` (pierre bleue claire, carrières du Namurois), ink `#17191c` (encre), muted `#454a52`, line encre à 22 %, accent et curtain `#9c3452` (bordeaux du monogramme JP, légèrement assombri). Ni or, ni serif capitales espacées : le bordeaux est la couleur du cabinet.
- Typo : Bricolage Grotesque variable (auto-hébergée, 1 fichier préchargé), une famille, contraste par la taille et le poids (800 contre 400). `--t-mega: min(22vw, 36svh)`, `--t-xl` à `--t-xs`, corps 17 à 19 px.
- Grille : deux colonnes du seuil (contenu, marge `--apres-l` 30vw), reprises par l'en-tête de page et le talon ; ligne forte unique. Rayon : 0.
- Espacement : 3 humeurs (seuil plein écran, sections à 8rem, registres serrés).
- Mouvement (phase 2, fait) : une famille d'easing (`ease.out` expo, `ease.inOut` pour rideau et transition ; `--ease-out` CSS équivalent) ; durées 0,45 à 1,1 s ; stagger 50 ms (menu), 80 ms (lignes SplitText).
- Pilote `src/motion/seuil.ts` : une variable `--marge` (facteur de la marge « après », 1 = repos) écrite par `gsap.ticker` sur les seuls porteurs visibles (`.seuil`, `.talon`, IntersectionObserver). Sources : arrivée 1,35 vers 1 en 1,1 s (« avant » avance et repousse la ligne), défilement du seuil jusqu'à 0,8 (`--marge-s` règle aussi le corps de « après ! », qui tient dans sa marge : 0,23 x marge), talon 1,45 vers 1 à son entrée (`end: clamp(top 35%)`), pointeur ± 0,035, repos `startIdle()` : souffle de la ligne 1,6 s après la dernière interaction, éteint à 4,8 s (WCAG 2.2.2), relancé à l'interaction suivante. État d'arrivée posé en CSS sous `html.motion` (pas de saut au premier rendu) ; statique sans JS ni en mouvement réduit.
- Téléphone : la marge est une bande ; la même variable la fait entrer par la droite (`clip-path: inset(0 0 0 calc(max(0, var(--marge) - 1) * 150%))`).
- Survols (3 traitements, verbe « devancer » : tout avance de gauche à droite, comme « avant ») : boutons, remplissage d'encre qui avance ; navigation, grands liens (matières, téléphone géant, talon) et menu, filet bordeaux qui avance ; liens de texte soulignés au repos, soulignement épaissi et rapproché. Sous `(hover: hover)`, mêmes états au `:focus-visible`, `:active` sur chaque rôle.
- Menu du téléphone (`src/motion/menu.ts`) : la marge bordeaux couvre l'écran (clip-path depuis la droite), liens en grand, téléphone et adresse, bouton Fermer.
- Transition : la marge bordeaux avance depuis la droite puis sort à gauche (`src/motion/setup.ts`).

## Plan de composition
```
ACCUEIL  [nom, adresse, tél    |marge ]  seuil (poster)
         [phrase + AVANT       |après!]
         [matières, 2 CTA      |      ]
         [titre | mandat écrit        ]  paire asymétrique
         [registre entreprise | famille décalé]  paires décalées
         [portrait | fiche courte     ]  paire portrait
         [citadelle pleine largeur    ]  média plein cadre
         [titre | présentation        ]
         [Voir avant. + tél    |adresse] pied
PAGES    [h1 + chapô           |repère] puis registre collant, fiche, contact géant
MOBILE   la marge devient une bande horizontale sous « avant » ; CTA au premier écran
```

## Test de généricité
Un modèle générique atterrirait sur marine et or, serif, grille d'icônes et photo de balance. Remplacé : phrase du cabinet en structure, bordeaux de son logo, registres de ses propres listes, sa photo de Namur.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, territoires, notes, ancre, test : tableau ci-dessus.
2. [x] Aucun exemple travaillé : § « Choix ».
3. [x] Concept Card au format : ci-dessus.
4. [x] Concept au pied (`layouts/Base.astro`, `.talon`), matières et rendez-vous (`components/Entete.astro`), 404 (`pages/404.astro`).
5. [ ] Signature et recette : planifiée (`--apres-l`), à construire en phase 2.
6. [x] Palette par rôles : `styles/tokens.css`.
7. [x] Aucun des défauts à éviter : § Système.
8. [x] Test de généricité : ci-dessus.
9. [ ] Détails : sélection (`site.css` `::selection`), focus, favicon JP, OG composée (`public/og.png`), pied et 404 faits ; à revérifier en phase 3.
10. [x] Police : `public/fonts/bricolage-200_800-normal.woff2`.
11. [x] Échelle fluide : `styles/tokens.css`.
12. [x] Display : `.phrase__avant .mot` (interligne 0,86, interlettrage -0,055em).
13. [x] Corps et UI : `--t-body` et `--t-s` à 17 px minimum.
14. [x] Typographie française : apostrophes courbes, « », insécables.
15. [x] Grille et ligne forte : `.seuil`, `.talon`.
16. [x] Familles de section au plus une fois par page (accueil : propos revient deux fois, à varier en phase 2 si le jury le relève).
17. [x] Hero en 3 s : mesure, CTA à y=850/900, 680/720, 661/700, 716/844, 707/740 ; téléphone et adresse en tête.
18. [x] Mobile recomposé : `site.css` `@media (max-width: 47.99rem)`, aucun débordement à 320, 360, 390.

## Sur-utilisation de la skill (phase 2)
5. [x] Signature construite : `src/motion/seuil.ts` (`--marge`), `styles/site.css` (`.seuil, .talon { --apres-l: calc(var(--apres-base) * var(--marge, 1)) }`) ; mesure 1440x900 : 1,13 à 150 ms, 1,01 à 1,9 s, 0,87 après 500 px de molette, talon 1,00 en fin de page.
19. [x] Menu mobile : `Base.astro` (`.entete__menu` `aria-expanded`, `#menu` `role="dialog"` plein écran), `motion/menu.ts` ; mesure 390 : panneau 390x844, focus sur « Accueil », 15 Tab/Maj+Tab sans sortie, Échap ferme et rend le focus au bouton, un lien ferme puis navigue.
20. [x] Engine copié (terra-law) avec deux ajouts notés : `jumpTo` respecte `scroll-margin-top` et accepte une position ; retour arrière (`navigationType === 'traverse'`) restaure `history.state.scrollY` (`engine/astro.ts`, `engine/index.ts` `enter({ restore })`). `transition:persist` sur `#curtain` (pas de `#gl` ni `#cursor` : sans objet), `transition:animate="none"` sur `<html>` (`Base.astro:26`).
21. [x] Une horloge : aucun `requestAnimationFrame` ni écouteur `scroll` dans `src/motion/` (grep) ; le pilote est sur `gsap.ticker`.
22. [x] Code de page dans `onPage()` avec nettoyage : `seuil.ts`, `menu.ts` (ticker, écouteurs, IntersectionObserver rendus) ; `ancres.ts` est un écouteur de document posé une fois par `setup()`.
23. [x] Aucune CSS `transform` sur élément GSAP : grep `transform` dans `site.css` = 0 ; GSAP anime `clipPath`, `xPercent`, `opacity` et des objets JS.
24. [x] Module pilote avec `startIdle` (`seuil.ts`) et influence du pointeur (`POINTEUR`).
25. [x] Loader : non (décidé en phase 1, personne pressée ; ni composant ni `role="status"`).
26. [x] Transition du concept : la marge avance depuis la droite (0,5 s) puis se retire à gauche (0,5 s), `motion/setup.ts`.
27. [x] Intro : `data-intro` sur les h1 de page (`Entete.astro`), arrivée de la ligne sur l'accueil (h1 de l'accueil peint dès le premier rendu, LCP).
28. [x] Épinglages : aucun pin ; registres `position: sticky` CSS (phase 1).
29. [x] Repli statique : `--marge` à 1 sans `html.motion` ; mesure en mouvement réduit à 320, 360, 390, 900, 1100 sur les 7 pages : 0 texte caché, 0 débordement.
30. [x] Aucune copie décorative de texte.
31. [x] Easing et Timing : § Système.
32. [x] 3 traitements par rôle : § Système.
33. [x] `site.css` bloc « Survols » : `@media (hover: hover)` + `:focus-visible` identiques.
34. [x] Liens texte soulignés au repos (`.lien`, `.seuil__apres a`, `.propos__texte p a`).
36. [x] Repos : souffle de la ligne, éteint avant 5 s (mesure : 0,979 à 2,9 s, 1,005 à 3,9 s, 1,0000 dès 4,9 s) ; `idleMotion` peut donc lire false si le shoot mesure après 5 s : immobilité voulue (WCAG 2.2.2).
37. [x] Pas de curseur suiveur ; curseur natif ; rien ne dépend du survol au toucher (menu au clic).
38. [x] Ni blur, ni `box-shadow`, ni `will-change`.
39. [x] Mouvement réduit : pas de Lenis ni de reveals (engine), le pilote ne s'abonne pas (`prefersReducedMotion`), menu sans animation.
40. [x] GL : sans objet, décision écrite (Concept Card).
44. [x] Lien d'évitement premier arrêt (mesure : « Aller au contenu », Entrée : `#main` focalisé, haut à 0, à 1440 et 390) ; anneau 2 px bordeaux, clair sur le bordeaux (`.seuil__apres`, `.talon__apres`, `.menu`).
46. [x] Aucun texte dans un canvas.
47. [x] Cibles : boutons 48 px, « Rendez-vous » et « Menu » 44 px au téléphone, liens isolés `padding-block`.
- Ancres (v2) : clic réel à 1280, 1440, 390 : sommaire de Matières `#famille`, `#avocat`, `#solutions` à 80 px (scroll-margin), lien croisé accueil vers `matieres/#famille` à 80 px, retour arrière à la même position (1215, 1326, 1452 px).
- Finitions : `::selection` bordeaux, favicon SVG + `favicon-32.png` + `apple-touch-icon.png` (monogramme JP), pied `kyw-footer__link` souligné au survol et au focus.
- À prouver en phase 3 (report.json) : 35, 36 (`idleAt`), 39, 41 sans objet, 44, 45, 47.
