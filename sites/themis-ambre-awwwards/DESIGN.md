# Themisambre : « Au confluent »

## Brief
- Sujet : cabinet d'avocats à Namur, Avenue Reine Astrid 4 (SRL Themisambre). Deux avocats, une secrétaire juridique.
- Publics : particuliers (famille, pénal, civil), entreprises et indépendants, parties à un conflit ouvertes à la médiation, confrères qui orientent.
- Métier : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site (matières, médiation, honoraires complets, mentions), trois portraits, photos de salles d'audience. Pas d'horaires ni de déroulé du premier rendez-vous : sections absentes.
- Contraintes : statique, base `/themis-ambre/awwwards/`, déontologie avocats v1.

## Concepts
| Concept | Territoire | Phrase | Mise en page, verbe, typo, palette, signature, frame, ancre | Orig. | Adéq. | Fais. | Port. |
|---|---|---|---|---|---|---|---|
| Au confluent (retenu) | lieu et mot du cabinet | Deux courants du droit se rejoignent à une adresse | deux rives puis un lit ; confluer ; Gambetta et Switzer ; bleu pétrole et rouge de la charte ; tracé des courants (motion.md, dessin SVG au défilement) ; frame : les six brins qui se joignent ; ancre : « Au confluent du droit traditionnel » (cabinet.txt) | 4 | 5 | 5 | 1 |
| La pièce cotée | dossier et audience | Chaque matière est une pièce de la farde | pile d'intercalaires ; coter ; grotesque étroite ; papier et encre ; feuilles collantes ; frame : l'onglet ; ancre : conditions générales détaillées | 2 | 3 | 4 | 4 |
| Trois voisins | ville | Entre Palais, Parlement et Citadelle | plan typographique ; situer ; antique ; pierre bleue ; itinéraire tracé ; frame : quatre noms ; ancre : phrase d'adresse du cabinet | 3 | 3 | 4 | 3 |

Test de l'échange : « Au confluent » est le mot de la présentation de ce cabinet ; avec un autre nom et un autre texte, la phrase tombe. Choix : seul concept qui porte aussi la médiation (deux parties, un accord). « Trois voisins » donne la ligne d'adresse sous le confluent.

## Concept Card
- Idée : deux rives de matières qui se rejoignent en un seul lit, le cabinet.
- Métaphore : le confluent.
- Signature (et recette) : faisceaux SVG (`components/Lit.astro`, `data-lit`) dévoilés de haut en bas par `clip-path` (`--trace`) au défilement (phase 2, motion.md) ; repris inversés vers le téléphone au pied.
- Émotion (3 premières secondes) : calme, on sait où aller.
- Verbe : confluer.
- Capture : « Au confluent. », les deux rives, les six brins.
- Ancre : « Au confluent du droit traditionnel [...] et des disciplines comme le droit intellectuel » (site du cabinet).
- Théâtre : loader non (retarderait l'appel) ; GL non (le SVG suffit, public pressé, mobile).

## Système
- Palette : ground #edf1ee (brume, photo du cabinet), ink #0d2628 (eau de nuit), muted #415a5c (pierre bleue), line #bccbc6, accent #9c3022 (rouge sombre de la charte actuelle), curtain #10393f (bleu pétrole de la charte actuelle), paper blanc pour les champs.
- Typo : Gambetta 400 (titres, chapeaux, matières), Switzer 400 et 600 (corps, actions). Échelle `--t-mega` à `--t-xs` (tokens.css).
- Grille : 12 colonnes, lignes fortes aux colonnes 1 et 6. Espacements serre, courant, large. Rayon : galet pour les actions, droit partout ailleurs.
- Mouvement (phase 2) : `ease.inOut` (expo) pour les courants et le rideau, `ease.out` pour les titres (`data-split`) ; en CSS les mêmes courbes (`--e-out`, `--e-io`, motion.css). Rideau bleu pétrole en deux nappes qui partent des rives et se joignent, fil vif rouge à la jonction, puis l'eau jointe s'écoule vers le bas (0,8 s par sens). Survols, trois traitements dans le verbe « confluer » : galets remplis depuis les deux bords vers le centre ; trait qui se joint au milieu (nav, marque, téléphones, menu) ; matières des deux rives qui avancent l'une vers l'autre. Liens texte soulignés au repos (trait épaissi et accent au survol). Repos : le courant coule lentement (tirets rouges le long des brins une fois tracés) ; le défilement et le pointeur gonflent le débit, qui retombe.

### Plan de composition
```
Accueil : [H1 pleine largeur] / [     chapeau + CTA col 6] / [rive G | rive D] \ / [adresse]
          bandeau sombre médiation (paire) / média plein cadre / liste des avocats / argent (paire serrée) / pied confluent
Matières : titre + chapeau / registre / médiation sombre / index en deux colonnes
Cabinet : titre / portraits en paires alternées / secrétariat
Mobile 390 : une colonne ; les deux rives restent côte à côte, les brins se resserrent.
```
- Généricité : « héros centré + trois cartes » remplacé par les deux rives ; « grille d'icônes » par le registre ; bloc de contact final par le confluent vers le numéro.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, trois territoires, notés, ancre, échange : § Concepts.
2. [x] Aucun exemple travaillé de concepts.md : § Concepts.
3. [x] Concept Card au format, verbe compris : § Concept Card.
4. [x] Concept au pied (Base.astro, `<Lit />`), matières (rives de index.astro), rendez-vous (pied commun), 404 (404.astro).
5. [ ] Signature posée en statique (Lit.astro) ; le tracé animé reste à faire.
6. [x] Palette 6 rôles, références : tokens.css l.5-11.
7. [x] Aucun défaut : fond vert-gris froid, ni marine/or ni bordeaux, pas d'eyebrow ni de 01/02/03, pas de fontes réflexes.
8. [x] Généricité : § Plan de composition.
9. [x] partiel : sélection et focus accent (base.css), favicon et OG composée (public/), pied et 404 dans le concept.
10. [x] Polices : public/fonts (3 fichiers, 2 préchargés).
11. [x] Échelle fluide : tokens.css. 12. [x] Display réglé : base.css `.display`, `.mega`. 13. [x] Corps 17 px et plus : `--t-body`. 14. [x] Insécables et apostrophes : data/site.ts.
15. [x] Grille `.g`. 16. [x] Familles de section non répétées dans une page. 17. [x] Héros : CTA à y=557 sur 720 (mesure Playwright). 18. [x] Mobile 390 : scrollWidth 390, rives côte à côte.

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : `<dialog>` plein écran, `aria-expanded`, Tab bouclé, Échap natif, focus rendu au bouton (motion/menu.ts ; mesure Playwright 390 : ouvert `true`, focus « Fermer », après Échap `false`, focus « Menu »).
20. [x] Engine copié tel quel (`src/engine/*`), `astro.ts`, `transition:persist="curtain"` sur `#curtain` (Base.astro l.59 ; ni `#gl` ni `#cursor` : pas de GL ni de suiveur), `transition:animate="none"` sur `<html>` (l.28).
21. [x] Une horloge : `gsap.ticker` (motion/confluent.ts `tick`) ; aucun listener scroll ni rAF dans `src/motion/` (grep).
22. [x] Code de page dans `onPage()` avec nettoyage (confluent.ts : `io.disconnect`, porteurs vidés ; menu.ts : listeners retirés).
23. [x] Aucune CSS `transform` sur élément GSAP : rideau (motion.css, panneaux positionnés par `left`/`right`), `.plein img` (position), `.lit` piloté par variables.
24. [x] Module pilote `src/motion/confluent.ts` : une variable (débit), pointeur (`pointermove`) et vitesse Lenis, `startIdle()` ; appelé une fois depuis setup.ts.
25. [x] Loader : non (Concept Card : il retarderait l'appel) ; aucun `#loader` ni `role="status"`.
26. [x] Transition du concept 0,8 s par sens (setup.ts `transition()`), réduit : fondu 0,2 s de l'engine (rideau `hidden` après navigation, mesure).
27. [x] Titres h1 en `data-split="lines" data-intro` ; premier frame : titre, chapeau, deux CTA, filet du courant (capture .shots/p2/1-haut.png).
28. [x] Épinglages : aucun (sans objet) ; tracé du pied en scrub `start: top 95%`, `end: clamp(bottom 62%)`.
29. [x] Repli statique : `--trace: 1` par défaut (faisceaux tracés), `.flux` et filet masqués sous `html:not(.motion)` (motion.css).
30. [x] Copies décoratives : brins du `.flux` dans un SVG `aria-hidden` ; aucun titre dupliqué.
31. [x] Une famille d'easing (expo), durées 0,35 à 1,8 s, staggers 0,03 (rideau), 0,05 (menu), 0,08 (lignes).
32. [x] Trois traitements de survol dans le verbe (motion.css § 1 à 3).
33. [x] Survols sous `@media (hover: hover)`, mêmes états sur `:focus-visible`, durées réduites mais états visibles en réduit ; `:active` sur galets, liens et matières.
34. [x] Liens texte `.link` soulignés au repos (base.css).
36. [x] Repos : filet de courant mesuré `--courant` 291,6 px puis 440,4 px en 1,5 s (Playwright 1440 × 900) ; `idleMotion` à confirmer par report.json en phase 3.
37. [x] Curseur natif, aucun suiveur ; rien ne dépend du survol au toucher.
38. [x] Ni blur animé, ni `box-shadow`, ni `will-change` permanent.
39. [x] Réduit (Playwright) : pas de `.motion` ni de `.lenis`, 0 texte caché, `--trace` 1, `.flux` `display: none`.
40. [x] GL : sans objet, décision écrite (Concept Card).
44. [x] Lien d'évitement en premier, caché par `translateY(calc(-100% - var(--gutter) - 1rem))` (motion.css), focus accent (blanc sur sombre).
46. [x] Texte réel, rien dans un canvas.
47. [x] Cibles : liens 44 px, galets 52 px.
Restent à prouver en phase 3 par report.json : 35, 36 (`idleMotion`), 39 (`reduced.*`), 45, 47.

## Sur-utilisation de la skill (phase 3)
35, 45. [x] Survol et clavier : report.json (`noHoverChange` = lien courant ; focus visible, lien d'évitement en premier).
36. [x] Repos : environ 2000 pixels changés en 1,5 s (Playwright 1440), même si `idleMotion` = false.
42. [x] Un h1 par page, `lang="fr"`, axe sans sérieux. 43. [x] canonical, OG, twitter:card, favicon, sitemap, JSON-LD LegalService (Base.astro). 48. [x] images avif/webp via Picture, 208 Ko sur l'accueil.
49 à 52. [x] LCP 844 ms, CLS 0, JS 60 Ko gz, page 332 Ko, 60 FPS. 53 à 55. [x] 0 tiret long dans dist ; accroches courtes ; appel et rendez-vous au pied de chaque page. 56. [x] aucun placeholder.
57. [x] « Photos : Themisambre » au pied. 58. [x] grep déontologique (RAPPORT.md), mise en garde sur le formulaire, page Mentions. 59, 60. [x] robots et KywFooter sur 7 pages, 0 requête en échec.
61 à 63. [ ] Une seule passe, auto-notation (pas d'outil Agent) ; scores sous 8 expliqués dans RAPPORT.md ; accessoire retiré : parallaxe de la photo.

## Révision 1 (24/12/2026)

Tracé des brins par `clip-path` (le dasharray ne les joignait pas sur grand écran). Filet de courant de l'en-tête supprimé (pris pour un onglet actif). Photo de salle d'audience retirée de l'accueil (confusion avec la salle de médiation). Lien « Appeler » dans l'en-tête mobile. Taux horaire laissé dans le texte, sans chiffre géant.
