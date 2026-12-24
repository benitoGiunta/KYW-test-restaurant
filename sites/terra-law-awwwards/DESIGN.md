# Terra Law, variante awwwards : « L’alignement »

## Brief
- Sujet : Terra Law, SRL, avocats à Namur (immobilier, urbanisme, administratif, environnement).
- Publics : collectivités locales, particuliers, entreprises ; confrère ou notaire qui oriente.
- Métier du site : joindre un avocat (aucun numéro général : lignes directes), trouver la matière, venir rue Jean-Baptiste Brabant.
- Ressources : 12 matières et leurs situations, 8 fiches et portraits, photo de réunion, toges, logo, articles datés.
- Contraintes : statique sous `base`, déontologie avocats v2, aucun contenu inventé, pas d’honoraires publiés (pas de page).

## Trois concepts
| Concept | Territoire | Orig. | Adéq. | Faisab. | Portab. | Ancre |
|---|---|---|---|---|---|---|
| L’alignement : un trait, limite entre voie publique et propriété, sur lequel tout le site se cale | matière du métier | 5 | 5 | 5 | 1 | article du cabinet du 27/11/2026 sur l’alignement des voiries ; matières voiries, biens, urbanisme |
| La coupe de terrain : les matières en strates sous le nom « Terra » | nom | 3 | 3 | 4 | 3 | le nom |
| Le registre des actualités : le site rangé par date comme un recueil | système formel | 2 | 3 | 5 | 5 | articles datés |
Choix : l’alignement. Test de l’échange : sans pratique des voiries et de l’urbanisme, la phrase ne tient pas. Écarté mais repris : aucun détail.

## Concept Card
Idée : un cabinet du droit du sol dont le site entier est aligné sur un seul trait, comme une rue sur son alignement.
Métaphore : le plan d’alignement (limite, bornes, ce qui est en deçà et au-delà).
Signature (et recette) : le trait orange continu de l’en-tête au pied, avec une borne à chaque section ; en phase 2 il se trace et les blocs viennent s’y caler (motion.md : tracé au défilement + entrée latérale).
Émotion (3 premières secondes) : netteté, ordre, on sait où l’on est.
Verbe : s’aligner.
Capture : « Terra Law » calé contre le trait, adresse et lignes directes de l’autre côté.
Ancre : l’article « Alignement et zone de recul des voiries régionales en Wallonie » et les matières voiries et droit des biens.
Théâtre : loader non (personne pressée, rien à attendre) ; GL non (un trait net suffit, coût sans gain).

## Système
- Palette : `ground` #f2f4f2 (calque de plan), `ink` / `curtain` #121d33 (bleu nuit du cabinet, fond du logo blanc), `muted` #4a5568, `line` ink à 20 %, `accent` #b23a0a (marque orange de géomètre sur la chaussée). Aucun or, pas de serif.
- Typo : Archivo variable (un fichier, auto-hébergé, préchargé) ; titres en chasse élargie 116 à 122 % (lettrage de signalisation), texte en 100 %. Corps 17 à 19 px, interligne 1,55, mesure 66 car. ; aucun texte sous 17 px. Échelle `--t-mega` à `--t-body` dans tokens.css. Téléphones en `tabular-nums`, insécables.
- Grille : deux côtés 3/9 ; le trait est la seule ligne forte. Mobile : trait à 12 px du bord, tout à droite, titre avant le complément. Rayon : 0.
- Espacement : hero ample, listes serrées, photo pleine largeur à droite du trait, talon en aplat encre.
- Mouvement (phase 2) : eases de l’engine ; 0,5 à 0,9 s ; hover : boutons en aplat accent, nav en soulignement, lignes d’index bordées d’accent, liens épaissis (déjà en CSS, à compléter par un déplacement vers le trait). Repos : la borne de la section courante, mouvement arrêté sous 5 s.

## Plan de composition
```
[logo      ]|[Matières  Cabinet            Prendre rendez-vous]
[adresse   ]|[TERRA LAW]                      poster
[3 lignes  ]|[phrase][CTA][CTA]
            |[photo de réunion]               média
[titre     ]|[index des 12 matières]          index
[titre     ]|[mur de 8 portraits]             mur
[titre     ]|[articles datés]                 registre
[adresse   ]|[TERRA LAW, 3 associés]          pied (aplat)
```
Matières : sommaire puis une bande par matière (avocats | situations). Cabinet : paires portrait / texte. 404 : titre « Hors alignement » décalé du trait.

## Test de généricité
Un modèle générique ferait un hero centré, bleu marine et or, grille d’icônes : remplacé par le trait, l’orange de géomètre, l’index typographique.

## Sur-utilisation de la skill
1. [x] Trois concepts notés (tableau ci-dessus).
2. [x] Aucun exemple travaillé de concepts.md.
3. [x] Concept Card avec verbe.
4. [x] Concept au pied, matières, rendez-vous, 404 (`src/layouts/Base.astro` section.talon, `src/pages/404.astro`, classes `bande/borne`).
5. [x] Moment signature animé : le trait se trace, la borne se pose, les blocs se calent ; titres qui sortent du trait ; visée au pointeur (`src/motion/alignement.ts` l. 23 à 56 et 77).
6. [x] Palette 5 rôles, références nommées (`src/styles/tokens.css`).
7. [x] Aucun défaut « to avoid ».
8. [x] Test de généricité.
9. [x] Sélection, focus accent, favicon, OG composée, 404, pied (`site.css`, `public/`) ; états de mouvement : `site.css` l. 112 à 167.
10-13. [x] Polices, échelle, display, corps (`tokens.css`, `site.css`).
14. [ ] Typographie française : insécables des téléphones posées ; contrôle complet en phase 3.
15-17. [x] Grille, familles de section, hero en 3 s (capture 1440 et 390 du 24/12).
18. [x] Mobile 390 recomposé (mesure : aucun débordement à 320, 390, 1024, 1280, 1440).

## Mouvement (phase 2, 24/12/2026)
- Pilote `src/motion/alignement.ts`, appelé une fois par `src/motion/setup.ts`. Variable distribuée : `--trace` (0 à 1) de chaque bande, puis `--b` (borne) et le calage des blocs (droite depuis la droite, gauche depuis la gauche, tout depuis la droite au téléphone ; une photo se découvre depuis le trait). Titres de page : lignes qui sortent du trait (masque élargi jusqu'au trait).
- Intro : trait de l'en-tête (0,5 s), premier écran calé, titre sorti du trait ; les autres bandes au défilement (`top 85%`, une fois).
- Transition : le trait se trace à sa place, le rideau s'ouvre depuis lui vers les deux bords (0,75 s) ; à l'arrivée il se referme dans le trait, qui se retire vers le bas (0,75 s).
- Repos : la borne du premier écran fait un relevé le long du trait avec sa visée (filet perpendiculaire), 2,4 s après l'arrivée ou la dernière interaction, durée 2,6 s, puis vitesse nulle et ticker retiré ; au pointeur, borne et visée suivent la hauteur du pointeur ; pause hors écran.
- Survols (3 traitements) : bouton rempli d'orange depuis la gauche ; ligne d'index ou d'actualité reliée au trait par une cote et décalée de 0,75 rem ; lien texte au soulignement épaissi en orange. Même état au focus, `:active` présent.
- Menu mobile : sans objet, décision écrite : trois liens (Matières, Cabinet, Rendez-vous) restent visibles de 320 à 960 px (logo puis liens au téléphone) ; un bouton « Menu » cacherait sans gain les deux seules destinations.
- Mouvement réduit : ni Lenis, ni scrub, ni loader, ni repos ; tout le contenu visible (le masquage n'existe que sous `html.motion`) ; bordures statiques du trait. Depuis la révision 1, le masquage est en `opacity: 0` seul (jamais `visibility: hidden` : ordre Tab et lecteurs d’écran), le focus joue la bande d’un coup, et la classe `motion` saute après 5 s si le moteur ne démarre pas.

## Sur-utilisation (phase 2)
19. [x] Menu mobile : sans objet (décision ci-dessus ; 3 liens visibles, `site.css` § max-width 60rem).
20. [x] Engine repris, `astro.ts`, `transition:persist` sur `#curtain` (`Base.astro` l. 50), `transition:animate="none"` sur `<html>` (l. 25) ; `#gl` et `#cursor` absents (pas de GL ni de suiveur). Écart : `anchors` retiré de Lenis (`engine/scroll.ts` l. 22, v2).
21. [x] Une horloge : aucun listener scroll ni rAF dans `src/motion/` (grep 0) ; tout par `gsap.ticker`, tweens et `delayedCall`.
22. [x] Code de page dans `onPage()` avec nettoyage (`alignement.ts` l. 146 à 175, `ctx.revert()` l. 151).
23. [x] Aucune CSS `transform` sur élément GSAP : trait et borne en `scale`/`rotate`/`translate` de pseudo-éléments pilotés par variables ; blocs sans transform CSS.
24. [x] Pilote avec `startIdle` (l. 141) et pointeur (`visee`, l. 77).
25. [x] Loader : non (décision de la Concept Card), aucun `#loader` ni `role="status"`.
26. [x] Transition du concept 0,75 s par sens (`setup.ts` l. 15 à 32).
27. [x] Intro `onPage` + `intro.add` (trait, calage, titre) ; premier frame : capture 1440 à 3 s (titre, trait, borne, visée).
28. [x] Pas d'épinglage (aucun pin) : sans objet.
29. [x] Repli statique dessiné : bordures du trait et borne fixes hors `html.motion` (`site.css` l. 8 à 10).
30. [x] Copies décoratives : seule la visée, `aria-hidden="true"`, aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.out`, `ease.inOut` de l'engine ; CSS `cubic-bezier(0.16, 1, 0.3, 1)` = expo.out) ; 0,35 à 1,1 s ; stagger 0,05 à 0,08 s.
32. [x] Trois traitements dans le verbe (voir Mouvement).
33. [x] Survol sous `@media (hover: hover)` (`site.css` l. 132), mêmes états en `:focus-visible`, visibles en réduit (transitions CSS courtes).
34. [x] Liens texte soulignés au repos (`.lien`, `p a`).
35. [ ] Phase 3 (`report.json`).
36. [ ] Phase 3 : `idleMotion` attendu vrai ; mesure maison : relevé de 2,4 à 5 s puis `--by` 0 et `--v` 0 stables (vérif Playwright du 24/12).
37. [x] Curseur natif, aucun suiveur ; rien ne dépend du survol au toucher (cote masquée sous 60 rem).
38. [x] Aucun blur animé, aucun `box-shadow`, pas de `will-change`.
39. [x] Réduit : classe `motion` absente, 0 texte caché sur accueil et matières (vérif Playwright) ; `report.json` en phase 3.
40. [x] GL : sans objet, décision écrite (Concept Card, « Théâtre »).
41. [x] Sans objet (pas de GL).
44. [x] Lien d'évitement premier arrêt Tab, mène à `#main` (vérif Playwright) ; focus orange 3 px partout, blanc sur le talon.
45. [ ] Phase 3 (contraste par `report.json`) ; blanc sur orange #b23a0a : 6,0:1 calculé.
46. [x] Texte réel, aucun canvas.
47. [x] Cibles : boutons 52 px, liens 44 px, nav 44 px (`site.css`).

## QA (phase 3)
- La visée se limite à la gouttière et le titre d'accueil n'est plus animé (LCP) ; `idleMotion` faux accepté : relevé court puis immobilité. Points 14, 35, 45 : voir RAPPORT.md (jury non exécuté).
