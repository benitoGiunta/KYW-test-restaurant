# Pierre Lothe, avocat : DESIGN.md (variante awwwards)

## Brief
- Sujet : cabinet d'un seul avocat (SRL), barreau de Namur, Saint-Servais. Généraliste : pénal, famille, civil et biens, étrangers, circulation routière, occasionnellement social et commercial.
- Publics : particulier cité à comparaître, parent en conflit familial, personne en procédure de séjour, victime d'accident, confrère ou proche qui oriente.
- Métier : écrire, prendre rendez-vous, trouver sa matière, venir au cabinet. Pas de téléphone affiché (conflit de numéros).
- Ressources : textes à la première personne par matière, parcours daté au barreau, honoraires publiés, aide juridique, 2 petits portraits N&B (255 px), 1 vue aérienne de Namur.
- Contraintes : statique, base `/avocat-lothe/awwwards/`, déontologie avocat v1, aucun contenu inventé.

## Concepts (3 territoires)
| Concept | Règle, verbe, voix, palette, signature, ancre | Orig. | Adéq. | Fais. | Port. |
|---|---|---|---|---|---|
| **Le rôle** (métier) : « devant qui devez-vous vous présenter ? » | chaque contenu est rangé par lieu de comparution ; comparaître ; grotesque étroite ; robe, rabat, pierre ; nom du tribunal qui se remplace ligne à ligne (motion.md, révélation masquée) ; les juridictions citées dans ses textes et l'attestation art. 425 | 4 | 5 | 5 | 2 |
| La vue des lieux (lieu) : « aller voir sur place » | plan et relevé sur la vue aérienne ; arpenter ; mono de géomètre ; ardoise ; zoom cadré ; vues des lieux (droit civil) | 4 | 3 | 3 | 2 |
| L'écoute (travail) : « écouter d'abord » | alternance question et réponse, grands blancs ; écouter ; humaniste ; craie ; lignes qui cèdent la place ; « Je mets l'écoute au centre » | 2 | 4 | 5 | 4 |

Choisi : **Le rôle**, le seul qui organise tout le site à partir de faits du cabinet et aide à s'orienter sous stress. Test de l'échange : la liste des lieux vient de ses textes (SAJ, SPJ, Salduz, cassation pénale, vues des lieux) ; un cabinet d'affaires ne pourrait pas la reprendre. Détail repris d'un concept écarté : la citation sur l'écoute en plein cadre sombre.

## Concept Card
- Idée : un avocat se choisit par l'endroit où l'on doit se présenter.
- Métaphore : le rôle d'audience, lu depuis le justiciable.
- Signature (et recette) : « À vos côtés devant le [Tribunal de la famille] », le nom du lieu se remplace par lignes masquées (motion.md, SplitText lines, yPercent) ; la liste complète du rôle reste lisible dessous. Phase 1 : état statique.
- Émotion (3 premières secondes) : « mon cas a un nom et cet avocat y va ».
- Verbe : comparaître (la ligne se lève et prend sa place).
- Capture : le titre sur deux lignes, noir puis bleu, posé sur un filet épais.
- Ancre : ses textes nomment les juridictions une à une ; attestation art. 425 C.i.cr. depuis le 22 janvier 2016.
- Théâtre : loader non (urgence, accès au rendez-vous immédiat) ; GL non (le concept est typographique).

## Système
- Palette : `ground` #eceeec plâtre de salle ; `ink` #15191c drap de robe ; `muted` #48535b ; `line` #bcc5ca joint de pierre ; `accent` #254e7e bleu du logo du cabinet assombri ; `curtain` #222e38 pierre bleue mouillée ; blanc du rabat pour les bandes. Pas d'or ni de serif : le bleu est l'identité du client, pas un réflexe.
- Typo : Sofia Sans Extra Condensed 750 (display, écho du sans condensé du site actuel) et Sofia Sans (corps 17 à 19 px). 2 fichiers variables, 2 préchargés.
- Échelle : `--t-mega` à `--t-xs` dans tokens.css ; interligne display 0,88 à 0,92.
- Grille : 12 colonnes, repère 1 à 4, contenu 5 à 12 ; rayon 0 ; marges `--gutter`.
- Mouvement (phase 2) : `ease.out` pour les lignes (0,8 s), `ease.inOut` pour le rideau. Hover : boutons (fond encre), lignes du rôle (le lieu avance de 0,75 rem et passe au bleu), liens texte (soulignement épaissi). Repos : immobile hormis la rotation lente du lieu dans le hero, arrêtée en mouvement réduit.

## Composition
```
Accueil   [qui, matières]          Matières  [De quoi s'agit-il ? + sommaire]
          [À VOS CÔTÉS DEVANT LE]            [nom + lieux | texte + situations] x6
          [TRIBUNAL ______________]  Cabinet  [nom | portrait] [écoute] [parcours] [formation]
          [CTA             adresse]  Honoraires [registre 7 lignes] [aide juridique]
          [Le rôle : registre]       RDV      [e-mail géant] [au cabinet | formulaire]
          [hors audience : 3 lignes] Pied     [Devant qui ? + CTA + coordonnées]
          [portrait | citation, sombre]  404  [Affaire non inscrite au rôle]
          [Namur plein cadre]
```
390 px : une colonne, titre sur 4 lignes, rôle empilé (lieu puis matière), nav sur sa propre ligne.
Test de généricité : un modèle générique poserait une photo de palais et six cartes à icônes ; ici le titre est un lieu, les matières un registre.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts notés, ancre, test de l'échange : ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md repris.
3. [x] Concept Card avec verbe.
4. [x] Concept au pied (`Base.astro`, « Devant qui »), matières (`matieres.astro`, `.lieux`), rendez-vous (objet du formulaire), 404 (`404.astro`).
5. [x] Signature animée (phase 2) : `src/motion/role.ts`, lieux empilés dans `index.astro` (`.hero__lieux`).
6. [x] Palette 7 valeurs, 6 rôles et blanc : `tokens.css`.
7. [x] Aucun des défauts listés : `tokens.css`, pas d'eyebrow ni de numérotation.
8. [x] Test de généricité ci-dessus.
9. [ ] Sélection, focus, favicon, OG (`public/og.png`), pied, 404 faits ; à vérifier en QA.
10. [x] Polices : `public/fonts/`. 11. [x] Échelle unique : `tokens.css`. 12. [x] Display réglé : `base.css` `.display`, `.mega`. 13. [x] Corps 17 px minimum. 14. [x] « », apostrophes courbes, aucun tiret long.
15. [x] Grille `.split`, gouttière mesurée (left 20 à 47 px). 16. [x] Une famille de section par page. 17. [x] Hero : CTA à 640 px sur 900, 580 sur 844. 18. [x] 390 px : scrollWidth 390 sur 7 pages.

## Mouvement (phase 2, 23/12/2026)
- Pilote `src/motion/role.ts` : variable « appel en cours » (index du lieu) et `p` (0 à 1, temps avant l'appel suivant, 3,2 s). Distribuée au titre (le lieu sortant monte et disparaît, le suivant se lève depuis le bas, l'article « le » ou « la » se remplace en fondu), au filet sous le titre (`--p`, il se remplit jusqu'à l'appel) et au registre de l'accueil (`.is-appele` : barre bleue à gauche de la ligne appelée). Pointeur : survoler le titre suspend l'appel (lecture). En pause quand ni le hero ni le registre ne sont à l'écran ; si seul le registre est visible, l'appel avance sans animation du titre. Un bouton « Mettre en pause » (44 px, clavier et toucher) sous le filet arrête et reprend la rotation (WCAG 2.2.2) ; absent en mouvement réduit et sans JS.
- Intro : les deux lignes du titre se lèvent (`--lv` de 1 à 0, 0,9 s, stagger 80 ms), puis `.hero__who` (fondu) et `.hero__bas` (`data-intro`, délai 0,35 s). Secours CSS : `@keyframes lv-secours` (2,6 s) remet `--lv` à 0 si le script ne démarre pas ; le pilote le neutralise (`animation: none`) dès qu'il prend la main.
- Transition « l'appel » (`src/motion/setup.ts`) : la pierre bleue se lève depuis le bas (0,6 s) en portant le nom de la page appelée (`.curtain__label`), puis se retire vers le haut (0,75 s).
- Hovers, 3 traitements dans le verbe (se lever, prendre sa place) : boutons, l'encre se lève depuis le bas (`background-size`) ; lignes du rôle et « hors audience », le lieu avance de 0,75 rem et passe au bleu ; nav et liens texte, le filet se lève ou s'épaissit. Tous sous `@media (hover: hover)`, même état sur `:focus-visible`, `:active` (scale 0,97 ou avance de 1 rem).
- Mobile : bouton « Menu » (`<dialog>` plein écran, le panneau se lève, liens en stagger 50 ms) ; lieu à 0,6 em, pile réservée sur 2 lignes (70 px) : aucun décalage de mise en page pendant la rotation.
- Mouvement réduit : pas de Lenis (engine), pas d'intro ni de rotation, premier lieu seul (`html:not(.motion)`, les autres en `display: none`), filet plein, ligne du Tribunal de la famille marquée.

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : `Base.astro` (`[data-menu-open]`, `aria-expanded`, `#menu`), `src/motion/menu.ts` (boucle Tab, Échap natif, `btn.focus()` à la fermeture). Mesure Playwright 390 : ouvert, `aria-expanded=true`, focus sur « Fermer », focus dans le dialogue après 12 Tab, Échap ferme et rend le focus au bouton.
20. [x] Engine verbatim (`src/engine/`), `astro.ts`, `transition:persist="curtain"` (pas de `#gl` ni `#cursor` : sans GL, sans suiveur), `transition:animate="none"` sur `<html>` (`Base.astro`).
21. [x] Une horloge : grep `addEventListener('scroll'` et `requestAnimationFrame` hors engine : aucun ; `gsap.ticker.add(tick)` dans `role.ts`.
22. [x] Code de page dans `onPage()` avec nettoyage (`role.ts`, `menu.ts` retournent une fonction).
23. [x] Aucune CSS `transform` sur élément GSAP : grep `transform:` hors engine.css vide ; GSAP n'anime que `--lv`, `--p`, `opacity`, `clipPath` et `yPercent` d'éléments sans transform CSS.
24. [x] Pilote avec repos et pointeur : `role.ts` (ticker, `pointerenter`/`pointerleave`). Pas de fonction nommée `startIdle` : le repos est la boucle du ticker elle-même.
25. [x] Loader : non (décision phase 1, urgence) ; aucun `#loader` dans le HTML.
26. [x] Transition du concept 0,6 s puis 0,75 s (`setup.ts`) ; mesure : libellé « Matières » visible à 450 ms, rideau caché à l'arrivée.
27. [x] Intro `data-intro` + intro du pilote ; capture 1440 à 1,6 s : titre complet, CTA à 596 px (900), 541 px (720), 493 px (844).
28. [x] Sans objet : aucun épinglage.
29. [x] Repli statique dessiné : `html:not(.motion)` dans `index.astro` ; mesure 390 réduit : un seul lieu, aucun texte caché hors rideau.
30. [x] Copies `aria-hidden` dans le titre avec `.sr-only` équivalent (« À vos côtés devant le Tribunal de la famille »), pas de titre dupliqué à la lecture.
31. [x] `ease.out` / `ease.inOut` / `ease.soft` de l'engine, 0,6 à 0,9 s, stagger 50 à 80 ms.
32. [x] Trois traitements (voir Mouvement). 33. [x] `@media (hover: hover)` + `:focus-visible` (`base.css`). 34. [x] `.link` souligné au repos (phase 1).
35. [x] `.shots/home/report.json` : `noHoverChange` vide ; un `colorOnly` sur un `.link` (soulignement qui passe de 1 à 3 px). 36. [x] `desktop.idleMotion` true ; le filet avance d'environ 650 px sur 1,5 s à 1440.
37. [x] Pas de suiveur, curseur natif ; rien ne dépend du survol (survol du titre = pause seulement).
38. [x] Aucun `filter: blur()`, `box-shadow` ni `will-change` ajouté. 39. [x] `report.json` `reduced.moving` false ; code : `prefersReducedMotion()` coupe intro, rotation, transitions (engine `reduced`).
40. [x] GL : sans objet, décision écrite (Concept Card). 41. [x] Sans objet.
44. [x] `keyboard.noVisibleFocus` vide. 45. [x] axe-core sur 7 pages x 2 largeurs : 0 violation. 46. [x] Texte réel partout, aucun canvas. 47. [x] Boutons 52 px, « Menu » et « Fermer » 44 px, liens `tap` 44 px ; pas de téléphone (voir ETAT).

## Phase 3 : QA (preuves)

- [x] 42, 43, 48 : un h1 par page, landmarks sans violation axe (7 pages, 1440 et 390) ; sitemap, OG et favicon présents dans `dist/`.
- [x] 49 à 52 : accueil LCP mobile 1856 ms, CLS 0, 60 fps, `settledMs` 2250 ; page la plus lourde 381 Ko, JS 60 Ko gz (`audit.txt`).
- [x] 53 à 56 : aucun tiret long, 0 FAIL à l'audit, aucun placeholder.
- [x] 57 à 60 : crédit photos en pied, grep déontologie conforme, meta robots partout, pied KYW, 0 requête en échec.
- [ ] 61 à 63 : pas d'outil Agent, aucun critique indépendant (voir RAPPORT.md).
