# Englebert, variante awwwards : DESIGN.md

## Brief
- Sujet : ENGLEBERT (SRL ENGLEBERT VLF), cabinet d'avocat à Namur, Jacques Englebert. Liberté d'expression et droit de l'information, droit de la création, procédure civile et exécution.
- Publics : journalistes, éditeurs, auteurs et créateurs, particuliers et entreprises mis en cause ou visés par une publication, confrères qui orientent.
- Métier : appeler ou écrire, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site actuel, CV (juin 2020), conditions d'intervention, 9 photos retenues (© Alexis Haulot), tableau de Botticelli, logo à trois traits.
- Contraintes : statique, base /englebert-law/awwwards/, déontologie avocat v1.
- Hypothèses : l'entrée de la base « De Backer » n'apparaît nulle part ; Me Audrey Adam n'est pas présentée (statut douteux) ; « Mes causes » (clients, résultats) non repris ; « plus de 20 ans » d'enseignement, « faire gagner », montant au kilomètre, honoraire de résultat et intérêt de retard non repris.

## Concepts
| Concept | Territoire | Phrase, règle, verbe, voix, palette, signature, frame, ancre | Orig. | Adéq. | Fais. | Port. |
|---|---|---|---|---|---|---|
| A. Le trait qui se lève | métier (censure) et logo | Un des trois traits du logo couvre un mot puis se retire. Règle : tout commence sous un trait. Verbe : découvrir. Archivo lourd et Newsreader. Orange du logo, encre. Signature : bande orange qui glisse hors du mot (clip reveal, motion.md). Frame : « liberté d'expression » sur orange. Ancre : logo à trois traits, pratique de la censure et du délit de presse. | 4 | 5 | 5 | 2 |
| B. Sans papier | méthode du cabinet | Le site est un dossier numérisé ligne par ligne. Verbe : numériser. Mono et grotesque. Blanc et gris bleuté. Signature : balayage de scanner. Ancre : « virtuel mais aussi réel et rationnel ». | 3 | 3 | 4 | 3 |
| C. Rempart de la Vierge | lieu (Namur) | La mise en page monte par assises comme un rempart. Verbe : bâtir. Serif de pierre, pierre bleue. Signature : empilement au scroll. Ancre : l'adresse, et « la procédure est le rempart contre l'arbitraire ». | 3 | 2 | 4 | 4 |

Choix : A, parce qu'il réunit la matière principale, le logo et l'identité orange. Test de l'échange : la phrase ne tient pas pour un cabinet de droit de la famille ou des affaires, ni sans ce logo. B ne fournit qu'un détail (registre virtuel, réel, rationnel).

## Concept Card
Idée : trois traits, trois matières ; ce que l'on couvre finit par se lire.
Métaphore : le caviardage et sa levée.
Signature (et recette) : bande orange `.trait[data-trait]` qui couvre puis découvre le mot (reveal par scaleX/clip-path, motion.md), à coder en phase 2.
Émotion (3 premières secondes) : franchise, on lit « liberté d'expression » avant tout.
Verbe : découvrir.
Capture : le titre posé sur ses deux bandes orange, à côté de la carte gravée tenue par une pince.
Ancre : logo à trois barres, carte orange du cabinet, pratique de la censure et du délit de presse.
Théâtre : loader non (personne pressée, site court) ; GL non (la signature est typographique, le GL ne dirait rien de plus).

Tenue du concept : accueil (titre, index « trois traits », citation), matières (mots soulignés d'un trait), rendez-vous (mise en garde bordée d'un trait), pied (trait en tête puis nom en grand), 404 (« rien à lire sous ce trait »).

## Système
Palette (références : carte gravée et tasse orange du cabinet, robe noire, brochure De la liberté de la presse, gris bleuté du site actuel) : ground #F3F5F6, ink #121214, muted #474F56, line #C5CDD3, accent et curtain #FC4E15 ; #A93000 pour le focus sur fond clair. L'orange ne porte jamais de texte blanc : texte encre sur orange.
Typo : Archivo 400 à 900 (display, UI), Newsreader 400 à 600 (lecture). Échelle `--t-mega` à `--t-xs` (tokens.css). Corps de 17 à 19 px, interligne 1,55, mesure 62ch.
Grille : 12 colonnes ; lignes fortes colonne 1, colonne 7 (paires `.duo`), colonne 4 (registres). Espacements `pad-s`, `pad-m`, `pad-l`. Rayon 0.
Mouvement (phase 2) : easing engine ; levée du trait 0,9 s `ease.inOut` ; hovers en trois rôles : bouton (bande basse qui monte), navigation (soulignement qui se tire), ligne de matière (orange qui balaie). Repos : immobile, décision (public en situation de stress), seule la signature bouge à l'arrivée.
Phase 2 (réalisé) : une variable `--b` (0 : trait absent, 1 : mot couvert) portée par le pilote `src/motion/trait.ts` : mot du hero caviardé à l’encre puis découvert (0,4 s, tenue 0,15 s, levée 0,9 s, `ease.inOut`, joué dans l’intro), mêmes mots `data-trait` à l’entrée à l’écran (citation, 404), nom du pied couvert d’orange qui se découvre en fin de page (scrub), bande de la ligne de matière qui entre du côté du pointeur (`--o`). Transition : les trois traits du logo traversent la page (0,6 s puis 0,7 s, stagger 60 ms). `startIdle()` existe et ne fait rien : immobilité décidée ci-dessus.

## Plan de composition
```
Accueil : [H1 col 1-8 | carte col 9-12]  poster
          [===== matière 1 =====]        index aux trois traits
          [ citation sur encre ]          statement
          [portrait | faits]              paire asymétrique
          [mot | texte] x3                registre
          [ Parlons-en | CTA ] orange     appel
          [ adresse | nav / ENGLEBERT ]   pied final
Matières : en-tête, puis texte | Botticelli ; bande encre ; photo | texte ; média plein cadre
Cabinet : registre, média large, portrait | CV, lignes datées, doctrine sur encre
390 px : une colonne, carte en 3/2 sous les actions, titre réglé à 12vw
```
Test de généricité : un modèle générique mettrait du marine et or, une balance et trois cartes à icônes ; ici trois barres pleines largeur, orange du cabinet, ses photos.

## Sur-utilisation de la skill
1. [x] Trois concepts, territoires, notes, ancre, échange : § Concepts.
2. [x] Aucun exemple travaillé (braise, pavage, gril, cadre, solde, phrase unique) : § Concepts.
3. [x] Concept Card exacte avec verbe : § Concept Card.
4. [x] Concept au pied, matières, rendez-vous, 404 : base.css `footer.pied`, `.mots li`, `.garde`, 404.astro.
5. [x] Moment signature : le mot couvert d’encre puis découvert sur sa bande orange (motion/trait.ts:18 `lever`, base.css:114), mesuré : `--b` 0, 0,21, 0,99, 1, 0,87, 0,09 sur 1,4 s (accueil 1440).
6. [x] Palette par rôles et références : tokens.css, § Système.
7. [x] Aucun défaut à éviter : fond froid, ni serif contrasté, ni terracotta, ni marine et or, ni numéros décoratifs, ni eyebrow.
8. [x] Test de généricité : § Plan.
9. [ ] Détails 7 vers 8 : sélection et focus (base.css:4 à 6), favicon SVG des trois traits (public/favicon.svg, apple-touch-icon.png 180 px, PNG 32 px gardé), pied et 404 faits ; image OG provisoire, à composer en phase 3.
10. [x] Polices : public/fonts (2 fichiers, 2 préchargés).
11. [x] Échelle fluide : tokens.css.
12. [x] Display réglé : base.css h1 à h3.
13. [x] Corps et UI : base.css body, `.ui`.
14. [x] Typographie française : apostrophes courbes, « », insécables des numéros (site.ts).
15. [x] Grille et cadre : § Système.
16. [x] Une famille de section par page : § Plan.
17. [x] Hero en 3 s : mesuré 1440, 1024, 390 (CTA visibles).
18. [x] Mobile 390 recomposé : index.astro `@media`, débordement nul mesuré.

### Phase 2 (mouvement et interactions)
19. [x] Menu mobile accessible : Base.astro:68 (bouton « Menu », `aria-expanded`, `aria-controls`), Base.astro:71 (`<dialog>` modal plein écran, focus piégé par le navigateur), motion/menu.ts (Échap ferme, focus rendu au bouton). Mesuré à 390 : ouvert `true/true`, focus sur « Fermer », après Échap `false/false`, focus sur `.menu-btn` ; clic sur un lien du menu : navigation, menu fermé.
20. [x] Engine non modifié en phase 2 (`git diff` vide sur src/engine), astro.ts ; `transition:persist` sur `#curtain` (Base.astro:62), `transition:animate="none"` sur `<html>` (Base.astro:31). Ni `#gl` ni `#cursor` : sans GL et sans curseur suiveur (décision).
21. [x] Une horloge : `grep "addEventListener('scroll'|requestAnimationFrame"` vide dans src/motion, pages, layouts ; le pied est scrubbé par ScrollTrigger.
22. [x] Code de page dans `onPage()` avec nettoyage : trait.ts:33 et :69, menu.ts:7 et :33.
23. [x] Aucune CSS `transform` sur un élément GSAP : base.css ne contient que `text-transform` ; barres du rideau sans transform (base.css:122).
24. [x] Module pilote avec `startIdle` (trait.ts:28) et influence du pointeur (trait.ts, `.traits a`, `--o`).
25. [x] Loader décidé : aucun (Concept Card, Théâtre), ni composant ni `role="status"`.
26. [x] Transition du concept : setup.ts, sortie 0,6 s + 2 x 60 ms, entrée 0,7 s + 2 x 60 ms, chaque sens < 1 s.
27. [x] Intro : le mot du hero se lève dans `intro` (trait.ts, `intro.add(lever(el), 0.25)`) ; premier frame = titre posé sur ses bandes orange (rien de caché avant le script, LCP intact).
28. [x] Épinglages : aucun (rien d’épinglé), scrub du pied avec `invalidateOnRefresh`.
29. [x] Repli statique : `.motion` absent = mots sur bande orange, pied net (base.css:114 à 120 sous `.motion`) ; mesuré en mouvement réduit : 0 bloc caché sur /, matières, cabinet, 404.
30. [x] Copies décoratives : seul `footer .fin` (aria-hidden, Base.astro) ; aucun titre dupliqué.
31. [x] Une famille d’easing (`ease.*` de l’engine), durées 0,4 à 0,9 s, staggers 50 et 60 ms (menu.ts, setup.ts).
32. [x] Trois traitements dans le verbe « découvrir » : bande basse qui monte (bouton), soulignement qui se tire (nav, menu), bande orange qui balaie la ligne de matière (base.css:99 à 108).
33. [x] Survols sous `@media (hover: hover)` (base.css:99), mêmes états sur `:focus-visible` (règles d’origine réécrites), `:active` (base.css:109 et 110), rien ne dépend du mouvement.
34. [x] Liens texte soulignés au repos (`a` par défaut, base.css:8).
36. [x] Immobilité écrite (§ Système, Mouvement) : `idleMotion` attendu false, décision motivée.
37. [x] Curseur natif seul ; au toucher, pas d’écoute de pointeur (`isTouch()` dans trait.ts).
38. [x] Ni blur animé, ni `box-shadow` au scroll, ni `will-change`.
39. [x] Réduit : `.motion` absent (Base.astro script inline), pilote arrêté (`prefersReducedMotion()` en tête), transition de l’engine en fondu 0,2 s ; mesuré : `motion=false`, 0 texte caché.
40. [x] GL sans objet (décision écrite, Concept Card) : aucun canvas ni code GL.
41. [x] Sans objet (pas de GL).
44. [x] Skip link en premier (Base.astro), focus `#A93000` sur clair, orange sur encre (base.css:5 et 6).
47. [x] Cibles : bouton Menu 44 px mesuré, liens du menu `min-height: 44px`, téléphone en pleine largeur sous le logo à 390 (bas à 119 px).

### Phase 3 (preuves : RAPPORT.md)
42-43. [x] Un h1 par page, canonical, OG, twitter:card, favicon, JSON-LD LegalService (Base.astro), og.jpg composée.
48-52. [x] LCP téléphone 932 ms, CLS 0, JS 60 Ko gz, 503 Ko max, settled 2351 ms, 60 FPS (report.json, audit).
53-57. [x] 0 tiret long, 0 lorem ni TODO dans dist, crédit « Photo : © Alexis Haulot ».
58-60. [x] Grep déontologie lu, robots partout, pied KYW exigé par le build, audit 0 FAIL.
61-62. [ ] Deux passes à critique neuf : non faites (auto-notation).
63. [ ] Scores sous 8 en Design et Creativity (auto-notation) ; accessoire retiré : scrub du nom du pied (les mentions antérieures de ce scrub sont caduques).

## Révision 1 (24/12/2026)

Remplace les valeurs de mouvement ci-dessus : mot du h1 barre fermée dès le premier rendu puis levée en CSS (0,15 s + 0,6 s), une fois par session ; transition des barres 0,28 s + 0,32 s (stagger 30 ms) ; moteur modifié (ancres et retour arrière). En-tête mobile sur une rangée avec « Appeler ».

## Révision 2 (24/12/2026)

Ancres « # » interceptées avant le routeur (`engine/scroll.ts`, sans `anchors: true` de Lenis) ; en-tête réduit sous 340 px.
