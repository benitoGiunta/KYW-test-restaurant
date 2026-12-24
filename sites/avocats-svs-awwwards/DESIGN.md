# SVS Avocats, variante awwwards : « Le trait »

## Brief
- Sujet : cabinet de trois avocats, Rue Saint-Jacques 32, Namur, à 500 m du Palais de Justice. Site actuel : page d'attente.
- Publics : particuliers (famille, bail, séjour, travail), employeurs, personne pressée par une audience, confrère ou notaire qui oriente.
- Métier : appeler ou écrire, prendre rendez-vous, trouver sa matière et son avocat, venir au cabinet.
- Ressources réelles : logo (141 x 99), coordonnées, BCE, trois noms, matières et titre de spécialiste (annuaire AVOCATS.BE), aide juridique. Ni photos, ni textes, ni horaires, ni honoraires.
- Contraintes : statique, `base`, déontologie (aucun contenu inventé).

## Concepts

| Concept | Territoire | Phrase | Règle de page, verbe, typo, palette, signature, frame | Ancre | Orig. / Adéq. / Faisab. / Portab. |
|---|---|---|---|---|---|
| Le trait (retenu) | identité (logo) | Le trait framboise qui part du V mène de votre question à l'avocat. | Un fil par relation ; relier ; une grotesque nette ; gris et framboise du logo ; tracé SVG des fils (motion.md, line draw) ; hero barré du grand trait | le trait du logo, trois avocats, matières déclarées | 4 / 5 / 5 / 2 |
| Les 500 mètres | lieu | Le site se lit comme le chemin vers le Palais de Justice. | Règle graduée verticale ; marcher ; chiffres tabulaires ; pierre bleue ; règle qui avance au défilement | « à 500 m du Palais de Justice » | 3 / 3 / 4 / 2 |
| La farde | métier | Chaque matière est une farde qu'on ouvre. | Onglets empilés ; ouvrir ; condensée ; papiers de couleur ; fardes collantes | sept matières | 2 / 4 / 4 / 5 |

Test de l'échange : « Le trait » vient du logo et de la répartition réelle des matières, il ne tient pas pour un autre cabinet. Les 500 mètres ne fournissent qu'un détail (la règle cabinet, Palais sur l'accueil). La farde est écartée (style interchangeable). Aucun exemple travaillé de concepts.md n'est repris.

## Concept Card
- Idée : on part de sa question, un trait mène à l'avocat du cabinet qui la déclare.
- Métaphore : le trait qui souligne et qui désigne.
- Signature (et recette) : plan « matière, fil, avocat » ; fils SVG, fil actif en framboise ; phase 2 : tracé par `stroke-dashoffset` (motion.md, line draw), ressort vers le haut comme dans le logo.
- Émotion (3 premières secondes) : clarté, on sait où aller.
- Verbe : relier.
- Capture : « Quel avocat pour votre question ? » et le grand trait framboise.
- Ancre : le trait rouge du logo SVS et la répartition réelle des sept matières entre les avocats.
- Théâtre : loader non (personne pressée, rien à charger) ; GL non (le trait est vectoriel).

## Système
- Palette : `ground` #FFFFFF (fond du logo), `ink` #1E262B (gris du logo assombri), `muted` #4C565C (gris exact du logo), `line` #C5CCD0, `tint` #EEF0F1, `accent` #B20042 (framboise exacte du logo), `curtain` = ink. Références : logo du cabinet, encre et correction au feutre rouge sur une pièce. Ni marine et or, ni crème et terracotta.
- Typo : Switzer (Fontshare) 400 et 600, deux fichiers préchargés. Échelle fluide `--t-mega` à `--t-xs`, corps 17 à 19 px, display interligne 0,93 à 1,08, interlettrage de -0,045em à -0,012em. Téléphone en `tabular-nums` et `nowrap`, insécables avant « ? : » et dans « 500 m », apostrophes courbes.
- Grille : 12 colonnes, lignes fortes à la gouttière, à la colonne 5 (index et contenu) et à la colonne 7 ou 9. Espacements `serre`, `normal`, `aere`, `entracte`. Rayon 0.
- Mouvement (phase 2) : eases de l'engine seulement. Traduction de « relier » : le trait se tire de gauche à droite.
  - Hover, rôle CTA : le tiret du bouton s'allonge. Rôle nav et liens : soulignement framboise. Rôle matières : décalage du nom et fil actif.
  - Repos (révisé en phase 2) : un reflet clair parcourt lentement le grand trait du hero et l'encre coule le long du fil actif, de la matière vers l'avocat ; rien d'autre ne bouge (public en stress), pause hors écran, arrêt complet en mouvement réduit.
  - Pilote : `src/motion/trait.ts`, variable unique `phase` sur `gsap.ticker`, ralentie pendant les gestes, relancée par `startIdle()` après 1,8 s de calme ; le pointeur penche le grand trait (± 3°) et choisit le fil actif.
  - Transition : un panneau d'encre mené par un trait framboise se tire de gauche à droite (0,6 s), puis poursuit vers la droite (0,65 s).
- Composition :
```
Accueil     [ H1 mega.........][ grand trait ]   affiche
            [ accroche + 2 CTA ]
            [ matières ]~~fils~~[ avocats ]      index relié (signature)
            [ H2 500 m ........]
            [ cabinet ______________ Palais ]    donnée
            [ pied : téléphone souligné ]        pied final
Matières    [ H1 ] / [ index collant ][ sections ]
Cabinet     [ H1 ] / [ PV ][ identité ][ matières ] x3 / bande source
Rendez-vous [ H1 ] / [ téléphone ] [ liste ][ aide ] / honoraires / formulaire
404         trait interrompu, H1, deux retours
```
- Mobile 390 : le trait passe au-dessus du titre, les fils SVG deviennent un tiret framboise suivi du nom de l'avocat sous chaque matière, navigation visible sur sa propre ligne, boutons pleine largeur.
- Test de généricité : grille d'icônes de matières (remplacée par le plan relié), hero « votre partenaire » (remplacé par la question), portraits (initiales, aucune photo de banque).

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, test de l'échange : § Concepts.
2. [x] Aucun exemple travaillé : § Concepts.
3. [x] Concept Card au format, verbe « relier » : § Concept Card.
4. [x] Concept au pied (`layouts/Base.astro`, `.pied__tel`), matières (`pages/matieres.astro`, `.qui::before`), rendez-vous (`.coord aside`), 404 (`pages/404.astro`).
5. [x] Un moment signature : `pages/index.astro` `.relier__plan` (tracé animé en phase 2).
6. [x] Palette par rôles et références : `styles/tokens.css`, § Système.
7. [x] Aucun défaut à éviter : une famille sans serif, pas de crème, pas d'eyebrow, pas de 01/02/03, pas de verre dépoli.
8. [x] Test de généricité : § Système.
9. [x] Sélection et focus dans l'accent (`site.css`, `engine.css`), favicon et OG de l'identité (`public/`), pied composé, 404 dans le concept.
10. [x] Polices : `public/fonts/switzer-{400,600}-normal.woff2`.
11. [x] Échelle fluide unique : `tokens.css`.
12. [x] Display réglé : `site.css` `.display`, `.mega`, `.l`, `.m`.
13. [x] Corps et UI : `--t-body` 17 px minimum, `--t-xs` 14 px.
14. [x] Typographie française : pages.
15. [x] Grille et lignes fortes ; cadre quatre coins écarté (site sobre, en-tête et pied suffisent).
16. [x] Familles de section uniques par page : § Composition.
17. [x] Hero en 3 s : mesuré, CTA à y=675 (1440x900), 635 (1280x720), 662 (390x844).
18. [x] Mobile 390 recomposé, sans débordement à 320 et 390 (mesure Playwright).

### Phase 2 (mouvement et interactions)
19. [x] Menu mobile accessible : `<dialog id="menu">` modal plein écran sous 40 rem (`layouts/Base.astro`, `motion/menu.ts`) ; mesure Playwright 390 : `aria-expanded` true puis false, focus sur « Fermer » à l'ouverture, 8 tabulations restent dans le menu, Échap ferme, focus rendu à `.menu-btn` ; un lien ferme le dialog avant la navigation.
20. [x] Engine verbatim (`src/engine/`), adaptateur `astro.ts` avec `start(setup)` ; `transition:animate="none"` sur `<html>` (Base.astro:27), `transition:persist` sur `#curtain` (Base.astro:61) ; ni `#gl` (pas de GL) ni `#cursor` (pas de suiveur, décision) dans le DOM.
21. [x] Une horloge : `grep "addEventListener('scroll'|requestAnimationFrame" src/motion` = 0 ; tout passe par `gsap.ticker` (trait.ts).
22. [x] Code de page dans `onPage()` avec nettoyage (ticker retiré, IntersectionObserver et ResizeObserver déconnectés, écouteurs retirés) : `motion/trait.ts`, `motion/menu.ts`.
23. [x] Aucune CSS `transform` sur un élément GSAP : `.affiche__trait` (rotation, clip-path), `.curtain__panel` (xPercent), fils (dashoffset) n'ont pas de `transform` en CSS.
24. [x] Module pilote `motion/trait.ts` : `phase`, `startIdle()`, influence du pointeur (penche le trait, choisit le fil actif), appelé une fois depuis `motion/setup.ts`.
25. [x] Loader : non (décision de phase 1, personne pressée) ; aucun composant `#loader` ni `role="status"`.
26. [x] Transition du concept : sortie 0,6 s, entrée 0,65 s (`motion/setup.ts`) ; mesure clic → rideau levé 1,29 s au total, aucune erreur.
27. [x] Intro : `data-split="lines" data-intro` sur chaque h1, tracé du grand trait par `clip-path` de gauche à droite (1,1 s, `trait.ts`) ; h1 visible à 2,5 s (mesure).
28. [x] Épinglage : aucun (sans objet ; le plan tient dans l'écran).
29. [x] Repli statique : sans `.motion`, fils dessinés, fil par défaut en framboise, pouls masqué (`html:not(.motion) .relier__pouls`), aucun texte caché (mesure réduite : 0 élément caché sur 6 pages). Sans JS, `--L` vaut 2000 px par défaut et le survol tire quand même le fil.
30. [x] Copies décoratives : aucune ; SVG décoratifs `aria-hidden="true"`.
31. [x] Une famille d'easing (`ease.inOut`, `ease.soft` de l'engine ; CSS `--tire` = expo.out approché), durées 0,45 à 1,1 s, stagger 60 ms (fils).
32. [x] Trois traitements dans le verbe « relier » : le trait se prolonge (boutons, téléphones), soulignement framboise tiré de gauche à droite (navigation, liens utilitaires, menu), nom décalé vers son fil (matières, avocats) ; `site.css` § Phase 2.
33. [x] `:hover` sous `@media (hover: hover)`, même état sur `:focus-visible`, `:active` présent ; en réduit, transitions à 0,01 ms mais états visibles.
34. [x] Liens texte soulignés au repos (`a.lien`, `.prose a`), soulignement épaissi au survol et au focus.
37. [x] Curseur natif jamais masqué ; au toucher, rien ne dépend du survol (fils masqués sous 60 rem, avocat écrit sous chaque matière).
38. [x] Aucun `filter: blur()`, aucune `box-shadow`, pas de `will-change`.
39. [x] Réduit (code et mesure) : Lenis absent (`html.lenis` false), pilote non lancé, aucun loader ; captures à 1,5 s d'écart identiques ; 0 texte caché.
40. [x] GL : sans objet, décision écrite (Concept Card : le trait est vectoriel).
44. [x] Lien d'évitement en premier (`Base.astro`), anneau de focus framboise, blanc sur le pied et le menu.
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : liens et boutons d'en-tête 44 px (`.appel` 44 px de haut à 390, mesure), boutons d'action 52 px, lignes du menu 72 px.
Points 35, 36, 41, 45 : à prouver par `report.json` en phase 3 (35 : `hover.noHoverChange` ; 36 : `desktop.idleMotion` attendu true, reflet du trait ; 41 : sans objet ; 45 : contraste par état).

## QA phase 3 (preuves)

- 42, 43, 56, 58, 59, 60 : script de contrôle sur les 6 pages à 1440, 390 et 320 px (un h1, 0 erreur ou requête échouée, 0 débordement, 0 violation axe après correction) ; grep déontologie sur le dist (RAPPORT.md).
- 49, 50, 52 : `.shots/cabinet/report.json` et `.shots/rendez-vous/report.json` (LCP mobile 872 et 892 ms sur `p.lead`, CLS 0, 60 images/s).
- 51, 54 : audit.mjs (116 Ko au plus, JS 61 Ko gz, 0 FAIL).
- Immobilité au repos : le reflet du grand trait et le pouls du fil actif restent sous le seuil `idleMotion` de shoot.mjs ; choix assumé, aucune amplitude ajoutée.
- 61 à 63 : non faits (pas d'outil Agent, pas de critique indépendant).

## Révision 1 (REVUE-1)
Voix du cabinet (plus de mention de l'annuaire hors Mentions) ; rideau 0,25 s + 0,3 s (0 s en motion réduite) ; trait du hero réduit sous 60 rem et adresse dans le hero ; fils au repos #5f6a71 à 1,5 px ; survol d'une matière : nom de l'avocat en framboise ; og.png composée à part (Switzer, trait à droite du texte). Ces points priment sur les sections précédentes.
