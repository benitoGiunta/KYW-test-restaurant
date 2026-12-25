# Huet-Duvivier, variante awwwards : « Le fil »

## Brief
- Sujet : Avocats Huet-Duvivier, cabinet familial à Namur (Me Nathalie Duvivier, Me Hélène Huet), fondé par Me JP Huet.
- Publics : particuliers et professionnels, personne pressée qui veut appeler pendant la permanence, confrère qui oriente.
- Métier : appeler, écrire, prendre rendez-vous, trouver sa matière, venir.
- Ressources : textes du site, deux portraits réels (celui de Me Huet en petit format), logo lilas, photo du palais de justice (lieu, jamais présenté comme le cabinet).
- Contraintes : statique, base `/huet-duvivier/awwwards/`, déontologie avocat v3, aucun fait inventé.

## Trois concepts
| Concept | Territoire | Phrase | Originalité | Adéquation | Faisabilité | Portabilité |
|---|---|---|---|---|---|---|
| Le fil (retenu) | métaphore du travail et lignée | Ce cabinet se transmet : Me JP Huet a formé Me Duvivier, qui forme Me Huet. | 4 | 5 | 5 | 1 |
| La farde | matière du métier | Chaque matière est une farde que l'on ouvre. | 2 | 3 | 5 | 5 |
| La permanence | calendrier | La semaine de permanence structure le site. | 3 | 3 | 5 | 4 |

Test de l'échange : « Le fil » ne tient que pour un cabinet dont la chaîne de formation est publiée (ancre : histoire du site, serments 1967, 1998, 2024). Détail repris de « La permanence » : la permanence en liste sur la page Rendez-vous.

## Concept Card
- Idée : la transmission d'un cabinet familial, maillon après maillon.
- Métaphore : le fil passé de main en main.
- Signature (et recette) : un trait lilas en trois marches, reliées par deux montants, qui relie les trois noms (tracé fini quand la liste est entièrement visible) ; en phase 2 il se trace au défilement (motion.md, trait dessiné), l'état statique est le trait complet.
- Émotion (3 premières secondes) : un visage, un nom, un numéro : on sait à qui l'on parle.
- Verbe : transmettre.
- Capture : les trois maillons en marches.
- Ancre : « Formée par Me JP Huet, Me Duvivier se charge désormais de la formation de Me H. Huet. »
- Théâtre : loader non (personne pressée), GL non (aucun besoin, le trait est du CSS/SVG).

Le concept tient au pied (fond robe), aux matières (registre), au rendez-vous (trois colonnes à filet lilas) et à la 404 (« Le fil s'arrête ici »).

## Système
- Palette : ground #f5f2f8 (papier teinté du lilas), ink #241a2e (noir aubergine de la robe), muted #52465f, line #cbbfd9, accent #5b3391 (lilas du logo foncé, texte), lilas #cc99ff (logo, surface seulement), curtain #241a2e. Références : logo du cabinet, robe et rabat.
- Polices : Erode 500 (titres), Synonym 400 et 600 (texte), Fontshare auto-hébergées, 2 préchargées.
- Échelle fluide `--t-mega` à `--t-body` (corps de 17 à 19 px, aucun texte sous 17 px, pied KYW compris).
- Grille : couples 7/5 et 5/7, registre pleine largeur, trois colonnes au rendez-vous. Rayon 0 (les points du fil seuls sont ronds).
- Mouvement (phase 2) : easing de l'engine (expo) ; trois traitements de survol dans le verbe « transmettre » (le fil passe sur les boutons, le trait se trace sur la navigation et les listes, le soulignement des liens s'épaissit en lilas) ; repos : un nœud parcourt le fil du hero puis s'arrête (moins de 5 s), le pointeur le déplace.

## Plan de composition
```
Accueil   [titre + appel | portrait]  [fil 1 / 2 / 3 en marches]  [registre]  [texte | petit portrait]  [pied robe]
Matières  [titre + sommaire] [fiche 5/7] x5
Cabinet   [titre] [histoire | fil vertical] [portrait | parcours] [parcours | portrait]
Rdv       [titre] [téléphone | e-mail | venir] [palais]
```
Mobile 390 : une colonne, fil vertical, téléphone et adresse dans l'en-tête non collant.

Test de généricité : un modèle générique mettrait un fond crème, un serif contrasté et une grille d'icônes. Ici : lilas du logo, noir de robe, registre de texte, fil nominatif.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md : voir tableau.
3. [x] Concept Card avec verbe.
4. [x] Pied, matières, rendez-vous, 404 : site.css `.talon`, `.registre`, `.rdv`, 404.astro.
5. [x] Signature et recette : `--fil` scrubé sur `.relais` (src/motion/fil.ts, initFil), segments `li::after` en `scale` calculé (site.css `.relais li`), état statique = fil complet ; mesure `--fil` = 1 après défilement à 1440 et 1280.
6. [x] Palette par rôle : tokens.css.
7. [x] Aucun « default to avoid » : ni crème, ni marine et or, ni Inter.
8. [x] Test de généricité ci-dessus.
9. [x] Détails : favicon.svg avec fil en marches, favicon-32.png et apple-touch-icon.png (Base.astro), `::selection` lilas (site.css fin), anneau de focus accent 3 px (lilas sur fond robe et dans le menu).
10. [x] Polices : public/fonts, 3 fichiers.
11. [x] Échelle fluide : tokens.css.
12. [x] Display : interligne 0,98, interlettrage -0,025em (site.css h1).
13. [x] Corps et UI ≥ 17 px : tokens.css, surcharge du pied KYW.
14. [x] Typographie française : insécables, guillemets (site.ts).
15. [x] Grille et lignes fortes : site.css.
16. [x] Une famille de section par page.
17. [x] Hero 3 s : nom, portrait, appel (mesure 1440x900 : boutons à 686 px).
18. [x] Mobile 390 : aucune page plus large que l'écran (mesure à 390 et 320).

### Phase 2 (mouvement et interactions)
19. [x] Menu mobile : `<dialog id="menu">` modal (Base.astro), bouton « Menu » `aria-expanded` (src/motion/menu.ts) ; mesure 320 et 390 : ouvert, focus sur « Fermer », 14 Tab restent dans le dialogue (un passage par la barre du navigateur, natif), Échap ferme, focus rendu au bouton, `aria-expanded` revenu à false ; lien du menu ferme le dialogue avant la navigation (rideau visible).
20. [x] Engine de stubla (corrigé v3 : `scrollTop: false` au retour, `jumpTo` après `initPage`, `anchors: false`), `astro.ts`, `transition:persist` sur `#curtain` (pas de `#gl` ni `#cursor` : non utilisés), `transition:animate="none"` sur `<html>`.
21. [x] Une horloge : fil.ts sur `gsap.ticker`, aucun `addEventListener('scroll')` ni rAF maison (repos réveillé par `onScroll` de l'engine).
22. [x] Code de page dans `onPage()` avec nettoyage (fil.ts `repos()` rend ticker, observateurs et écouteurs ; menu.ts rend ses écouteurs et ferme le dialogue).
23. [x] Aucune CSS `transform` sur élément GSAP : GSAP anime `--h`, `--fil`, `x` du nœud, `xPercent` du panneau et `x` de `.curtain__fil` (sans transform CSS).
24. [x] Module pilote `src/motion/fil.ts` : variables `--h` et `--fil`, pointeur (le nœud suit le pointeur au-dessus du hero), repos `repos()`, appelé une fois par setup.ts.
25. [x] Loader décidé : aucun (personne pressée, Concept Card).
26. [x] Transition du concept : le panneau robe passe de gauche à droite mené par un fil lilas (setup.ts), 0,5 s puis 0,55 s.
27. [x] Intro `data-intro` : fil du hero tendu (1,2 s), chapô, matières, boutons et portrait ; h1 de l'accueil peint d'emblée (LCP) ; titres des pages intérieures en `data-split="lines"`.
28. [x] Épinglage : aucun (scrub simple, `invalidateOnRefresh`).
29. [x] Repli statique : sans `.motion`, `--fil` et `--h` valent 1, nœud masqué, révélations visibles ; minuterie de secours de 4 s (Base.astro) retire `.motion` si l'engine ne démarre pas.
30. [x] Copies décoratives : `.hero__fil` et `#curtain` en `aria-hidden`, aucun titre dupliqué.
31. [x] Easing expo de l'engine, transitions CSS en `cubic-bezier(0.16, 1, 0.3, 1)` (même courbe) ; stagger 35 à 80 ms (engine), 50 ms au menu.
32. [x] Trois traitements dans le verbe (site.css « Micro-interactions »).
33. [x] `:hover` sous `@media (hover: hover)`, mêmes états sur `:focus-visible`, visibles en mouvement réduit (seule la durée tombe) ; `:active` sur boutons et listes.
34. [x] Liens de texte soulignés au repos (`.lien`, `.prose a`, `.mentions a`, `.talon__liens a`).
35. [x] `report.json` accueil : `noHoverChange` vide ; nom du cabinet (`colorOnly`) doté d'un soulignement lilas en phase 3.
36. [x] Repos : nœud mesuré à 1440 x = 226, 553 puis -17, -17 (arrêt avant 5 s), idem à 1280 ; `idleAt` en phase 3.
37. [x] Curseur natif, aucun suiveur ; rien ne dépend du survol au toucher.
38. [x] Pas de blur, pas de `box-shadow`, pas de `will-change`.
39. [x] Réduit (mesure 1440) : pas de `.motion`, pas de Lenis, nœud masqué, 0 texte caché ; transition en fondu court de l'engine.
40. [x] GL : sans objet, décision écrite (Concept Card) ; aucun code GL.
41. [x] Sans objet.
44. [x] Lien d'évitement premier, anneau accent.
45. [x] Contraste : axe 0 violation sur les 7 pages (390 et 1440).
46. [x] Texte réel, aucun canvas.
47. [x] Cibles : « Menu », « Fermer », appel, liens de navigation 44 px ; en-tête mobile 160 px à 320, 120 px à 390 (contre 260 et 200), téléphone et adresse au premier écran.

### Phase 3 (QA)
42. [x] `lang="fr"`, un h1 par page (grep sur les 7 HTML de dist), axe 0 violation.
43. [x] Canonical (hors 404), OG, `twitter:card`, JSON-LD `LegalService` (même grep) ; sitemap-index.xml dans dist.
48. [x] Toutes les `<img>` ont `width` ; hero `fetchpriority="high"` (index.astro).
49. [x] LCP mobile 1872 à 1876 ms (QA-build.md). 50. [x] CLS 0.
51. [x] audit : JS 61 Ko gz, page la plus lourde 267 Ko, polices woff2. 52. [x] `settledMs` 2771, 60 images par seconde.
53. [x] 0 tiret cadratin ou demi-cadratin (script sur dist, DESIGN.md, RAPPORT.md). 54. [x] audit : 0 FAIL, plus de phrase répétée. 55. [x] « Appeler » et « Prendre rendez-vous » au hero et au pied.
56. [x] grep lorem, example.com, TODO, placeholder : 0. 57. [x] Aucun crédit photo : la source ne nomme pas d'auteur (déontologie § 1).
58. [x] grep déontologie (RAPPORT.md) et meta robots partout. 59. [x] `kyw-footer` sur les 7 pages. 60. [x] 0 requête échouée.
61. [ ] 62. [ ] 63. [ ] Jury non exécuté (RAPPORT.md).
