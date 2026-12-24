# Rive Avocats, variante awwwards : DESIGN

## Brief
Sujet : cabinet d'avocates à Namur (rue Patenier 52), famille, jeunesse, étrangers, pénal. Publics : particuliers, familles, jeunes, personnes étrangères, personne pressée, assistant social ou tuteur qui oriente. Métier : appeler, écrire, trouver sa situation, comprendre le premier rendez-vous et son coût, venir. Ressources : textes du site, processus en 3 temps, portraits (Richir, Velle, Gribomont, Gilloteaux), duo, vue de Namur. Contraintes : statique, base `/rive-avocats/awwwards/`, déontologie avocat v1.

## Concepts (trois territoires ; originalité, adéquation, faisabilité sur 5 ; portabilité : bas = mieux)
| Concept | Phrase | Règle / verbe / typo / palette / signature | O | A | F | P |
|---|---|---|---|---|---|---|
| A. D'une rive à l'autre (nom et lieu) | Le cabinet fait passer de la situation à la réponse | ligne d'eau entre deux fonds ; traverser ; Gambetta + Switzer ; bleu et turquoise du logo ; ligne d'eau qui dérive (motion.md, boucle de tracé SVG) | 4 | 5 | 4 | 2 |
| B. La parole d'abord (métier : écouter) | La page commence par ce que vous dites | colonne en deux voix ; répondre ; serif romain et italique ; encre et blanc ; lignes qui se répondent | 3 | 3 | 4 | 4 |
| C. Le pli (forme : diagonale du logo) | Chaque matière se déplie | volets à 45 degrés ; déplier ; grotesque ; turquoise ; masques diagonaux | 3 | 2 | 3 | 3 |

Choix : A, seul concept qui échoue au test de l'échange (le nom, la rue à Namur, les deux cofondatrices et le premier contact en trois temps lui sont propres). C fournit le symbole du logo (favicon, en-tête). Ancre commune : A nom Rive ; B « l'écoute est la première étape » ; C logo.

## Concept Card
Idée : la page est une rivière à traverser, de votre situation à la réponse.
Métaphore : deux rives et un pont à trois arches.
Signature (et recette) : la ligne d'eau turquoise (`components/Eau.astro`, dérive horizontale en boucle, phase 2).
Émotion (3 premières secondes) : calme, on sait où appeler.
Verbe : traverser.
Capture : « Rive Avocats » en très grand, le duo, l'eau qui coupe la page.
Ancre : le nom du cabinet, Namur, deux cofondatrices, trois temps publiés du premier contact.
Théâtre : loader non (personne pressée) ; GL non (la ligne d'eau est un tracé SVG, rien ne justifie un shader).

## Système
Palette par rôle : ground #f2f7f6 (eau claire), ink #0c335a (bleu du logo), muted #3f5a72, line bleu à 20 %, accent #0a6b5d (turquoise foncé, liens et focus), eau/curtain #14b299 (turquoise du logo) et #0c335a. Références réelles : logo du cabinet, la Meuse sur la photo de Namur. Le bleu marine vient du logo, sans or ni serif en capitales.
Typo : Gambetta 500 (titres), Switzer 400 et 600 (texte, UI). Échelle `--t-mega` à `--t-xs` (tokens.css).
Grille 12 colonnes ; lignes fortes aux colonnes 1, 6/7 et 9 ; espacements `--s-s|m|l` ; rayon 0, seule exception les arches.
Mouvement (phase 2) : `ease.inOut` pour la traversée, `ease.out` pour les révélations ; hover : boutons remplis par l'eau, liens et nav soulignés turquoise ; repos : la ligne d'eau dérive lentement, arrêtée en motion réduite.

## Composition
```
Accueil   [ RIVE AVOCATS plein cadre ] [texte+appels | duo] ~~eau~~ [fond eau : écoute, 2 colonnes]
          [traversée : matière | situations] [3 arches] [histoire + lien équipe (engagements sur Cabinet seul, révision 1)] [vue Namur] ~~eau~~ [pied : Parlons-en]
Matières  [titre] [traversée détaillée + avocates] [appel]
Cabinet   [titre] [portrait A ........ / ........ portrait B] [autour d'elles : vignettes en arche] [fond eau]
RDV       [titre] [2 lignes appeler/écrire] [arches] [coût, adresse, heures] [vue]
```
Mobile 390 : une colonne, duo pleine largeur, h1 sur deux lignes à 27vw, arches empilées, nav sous la marque.
Généricité : grille d'icônes écartée (traversée situation/matière) ; hero centré écarté (nom plein cadre et duo) ; frise 01/02/03 écartée (arches, vraie séquence publiée).

## Sur-utilisation de la skill
1. [x] Trois concepts notés : § Concepts. 2. [x] Aucun exemple travaillé de concepts.md. 3. [x] Concept Card ci-dessus.
4. [x] Concept tenu au pied (`layouts/Base.astro` Eau + talon), matières (`pages/matieres.astro`), rendez-vous (Arches), 404 (« Entre deux rives »).
5. [x] Signature : `components/Eau.astro` (dérive à animer en phase 2). 6. [x] Palette : `styles/tokens.css`. 7. [x] Aucun défaut « to avoid » (§ Système). 8. [x] § Généricité.
9. [ ] Partiel : sélection et focus (`site.css`), favicon, pied et 404 faits ; OG `public/og.jpg` non vérifiée à l'œil.
10. [x] `public/fonts` 3 woff2, 2 préchargées. 11. [x] tokens.css. 12. [ ] à vérifier en capture. 13. [x] corps ≥ 17 px (`--t-body`). 14. [x] insécables « Me », apostrophes typographiques (`data/site.ts`).
15. [x] site.css `.grille`. 16. [x] familles : poster, statement, index, arches, paire, média. 17. [ ] à mesurer. 18. [ ] règles écrites (site.css @media), à vérifier en capture.

### Phase 2 (construction-2, 24/12/2026)
Preuves de contrôle : script Playwright ciblé (journal `.logs/rive-aw2-check.log`), build `.logs/rive-aw2-build.log`.
19. [x] Menu mobile : `layouts/Base.astro` (`.menu-btn` `aria-expanded`, `#menu` `role="dialog"` plein écran), `motion/menu.ts` (piège Tab, Échap, focus rendu). Mesure 390 : panneau 844 px de haut, 12 Tab sans sortie, après Échap `aria-expanded="false"` et focus sur `.menu-btn`.
20. [x] Engine verbatim (phase 1), `engine/astro.ts` ; `transition:persist` sur `#curtain` (Base.astro:55), `transition:animate="none"` sur `<html>` (Base.astro:27). Ni `#gl` ni `#cursor` (aucun GL, pas de suiveur : décision).
21. [x] Une horloge : `gsap.ticker.add(tick)` (motion/rive.ts) ; grep `addEventListener('scroll'|requestAnimationFrame` dans `src/motion/` : 0.
22. [x] Code de page dans `onPage()` avec nettoyage : rive.ts (IntersectionObserver, `gsap.matchMedia` du pont), menu.ts (écouteurs retirés).
23. [x] Aucune CSS `transform` sur un élément GSAP : `.eau svg`, `.tablier`, `.arches li`, `.curtain__panel`, `#menu` n'en portent pas (les `transform` CSS restants sont sur `.nav a::after` et `.skip-link`, non animés par GSAP).
24. [x] Module pilote `motion/rive.ts` : variable « courant » (repos + vitesse Lenis + pointeur horizontal), `startIdle()`, distribuée aux lignes d'eau (dérive et houle), au pont (scrub) et au rideau.
25. [x] Loader : non (personne pressée, Concept Card) ; aucun `#loader` dans le HTML.
26. [x] Transition du concept : la rivière monte (0,75 s) puis poursuit sa course (0,85 s), vague en tête (`.curtain__vague`) ; mesure clic nav vers /cabinet/ : 1641 ms aller-retour, rideau caché à l'arrivée.
27. [x] Intro `data-intro` : h1 « Rive Avocats » en caractères, photo du duo en clip (0,25 s), texte et appels (0,45 s) ; titres de pages et chapô ; portrait de Me Richir.
28. [x] Épinglages : aucun pin (le pont se scrube sans épingler, `invalidateOnRefresh`).
29. [x] Repli statique : sans `.motion`, pont complet (tablier plein, arches entières), lignes d'eau immobiles à leur tracé ; contrôle réduit : 0 élément caché sur 7 pages, aucune transform sur l'eau.
30. [x] Aucune copie décorative de texte ; SVG d'eau et vague du rideau `aria-hidden`.
31. [x] Easing de l'engine seulement (`ease.out`, `ease.inOut`) ; CSS en `cubic-bezier(0.16, 1, 0.3, 1)` (expo.out) ; staggers 40 à 80 ms (situations, engagements, menu).
32. [x] Trois traitements dans le verbe « traverser » : boutons remplis par l'eau qui monte (`.btn::before` clip-path), filet turquoise qui traverse la nav, situations qui s'étirent vers l'autre rive au survol d'une matière.
33. [x] Survols sous `@media (hover: hover)` (site.css:145, 178), mêmes états sur `:focus-visible` (site.css:130 à 144, 184), visibles en réduit (durée nulle, site.css:195). `:active` : boutons `translate: 0 2px`, liens filet 4 px.
34. [x] Liens texte soulignés au repos (`a` de base, `.traversee__nom a` 2 px).
37. [x] Curseur natif intact, aucun suiveur ; rien ne dépend du survol au toucher (menu au clic).
38. [x] Ni blur, ni `box-shadow` au scroll, ni `will-change`.
40. [x] GL : sans objet, décision écrite (Concept Card) ; aucun canvas.
44. [x] Lien d'évitement en premier (Base.astro), anneau de focus 3 px turquoise foncé, turquoise dans le menu, encre sur fond d'eau.
46. [x] Texte réel partout (SplitText sur vrai texte), aucun canvas.
47. [x] Cibles : nav et menu 44 px, boutons d'appel 52 px ; 390 px : premier bouton « Appeler » visible à 396 à 456 px du haut.
Finitions : `::selection` eau et encre (site.css:2), favicon SVG + `favicon-32.png` + `apple-touch-icon.png` (180 px, sharp), lien du pied KYW souligné au survol et au focus.
À prouver en phase 3 par `report.json` : 35, 36 (repos mesuré ici : la dérive avance d'environ 26 px/s à 1440, ligne d'eau à 739 px du haut, donc dans le premier écran 1440x900), 39, 41, 45.
### Phase 3 (construction-3, 24/12/2026)
Preuves : `.shots/home/report.json`, `.shots/audit.txt`, RAPPORT.md. Audit 0 FAIL ; LCP 2156, CLS 0, 60 FPS ; meta robots et tirets : grep vide. Jury : auto-notation seulement (points 61 à 63 non cochés). Accessoire retiré : influence du pointeur sur le courant.
