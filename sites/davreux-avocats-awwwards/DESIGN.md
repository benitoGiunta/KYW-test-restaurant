# THALES Namur, variante awwwards

## Brief
Sujet : le bureau de Namur de THALES (SRL Davreux-Avocats-Associés), rue du Lombard 67, cinq avocats. Publics : particuliers (dommage corporel, famille, baux), entreprises (sociétés, commerce, recouvrement), acteurs de l'immobilier et du territoire (urbanisme, expropriation, marchés publics), confrères qui orientent. Métier du site : appeler, écrire, trouver la matière et l'avocat, venir. Ressources : fiches et portraits réels, deux photos d'intérieur, textes des matières du cabinet. Contraintes : statique sous base, déontologie, pas d'agenda, pas de formulaire, ni horaires, ni honoraires de Namur.

## Trois concepts
| Territoire | Phrase, mise en page, verbe, typo, palette, signature, frame, ancre | O | A | F | P |
|---|---|---|---|---|---|
| Nom (retenu) : les parallèles de Thalès | Le site est une figure : un sommet, des parallèles de largeurs proportionnelles. Verbe : reporter. Jost et Source Sans 3, couleurs du logo. Signature : la parallèle glisse et désigne le groupe (recette motion.md, scrub sur une variable). Frame : le triangle en trois bandes. Ancre : le nom THALES et le A en triangle de son logo | 4 | 5 | 5 | 1 |
| Lieu : rue du Lombard | La porte numérotée, une plaque de rue par matière. Verbe : entrer. Grotesque condensée, pierre bleue. Signature : la plaque se retourne. Ancre : le numéro 67 | 3 | 3 | 5 | 4 |
| Système : le tableau à double entrée | Matières en lignes, avocats en colonnes. Verbe : croiser. Mono et sans. Signature : survol ligne et colonne. Ancre : cinq avocats aux matières qui se recoupent | 3 | 4 | 4 | 4 |

Choix : la figure de Thalès, seule phrase qui ne tient avec aucun autre cabinet (test de l'échange). Le tableau fournit un détail : sur la page matières, chaque ligne nomme ses avocats. Aucun exemple travaillé de concepts.md. Le site n'affirme pas l'origine du nom du cabinet : la géométrie est une forme, pas un fait.

## Concept Card
Idée : un cabinet nommé THALES se lit comme la figure de Thalès, trois parallèles proportionnelles qui classent les demandes.
Métaphore : la géométrie apprise à l'école, mesurer une chose par une autre.
Signature (et recette) : la parallèle qui glisse le long de la figure et éclaire le groupe visé (motion.md : scrub piloté par une variable CSS, phase 2).
Émotion (3 premières secondes) : clarté, ordre, « je sais où aller ».
Verbe : reporter (tracer la parallèle, faire glisser à proportion).
Capture : le nom en grand face au triangle or et bleu nuit en trois bandes.
Ancre : le nom THALES et le triangle qui forme le A de son logo.
Théâtre (loader non : un visiteur pressé doit voir le numéro tout de suite ; GL non : des aplats géométriques suffisent).

## Système
- Palette : ground #eceef1 (pierre froide), surface #ffffff, ink et curtain #1c1f45 (bleu du logo), muted #474b68, line #c2c5d3, or #b79644 (or du logo, aplats), accent texte #6b5314. Dégradés de la figure : #2d3163, #41467c. Écart au défaut du métier (bleu et or) justifié : ce sont les couleurs d'identité du cabinet ; pas de serif, pas de capitales espacées, or en aplat seulement.
- Typo : Jost 300 à 700 (géométrique, A pointu proche du logo) pour les titres ; Source Sans 3 pour le corps. Échelle --t-mega à --t-s, rien sous 17 px. 2 fichiers woff2 préchargés.
- Grille : gouttière fluide, deux colonnes 5/7 au hero, parallèles à 50 %, 75 %, 100 %. Rayon 0. Espacements : 1, 2.5, 4, 6 rem.
- Mouvement (phase 2, fait) : ease.out et ease.inOut ; reveals sobres (titres de page et de section en `data-split="lines"`, énoncé, photos en clip) ; rideau = bande bleu nuit bordée d'or qui monte (0,7 s) puis se retire (0,75 s). Survols, trois traitements : bande qui monte dans les boutons ; filet or reporté de gauche à droite (nav, noms des avocats, numéro, bandes de la figure par la parallèle) ; filet épaissi des liens de texte (soulignés au repos). Repos : un balayage unique de la parallèle (sommet, base, retour ; 3,6 s) après 4 s sans interaction, puis immobile jusqu'à l'interaction suivante (WCAG 2.2.2).
- Images : portraits à leur taille native (jamais agrandis), salle avec logo et luminaires sans légende « Namur ».

## Plan de composition
```
Accueil   | THALES / Namur        | /\ or                    |  hero poster asymétrique
          | phrase, CTA, adresse  | Personnes / Entr. / Terr.|
          | parallèles 50 / 75 / 100 % (index)               |
          | mur des cinq portraits (fond blanc)              |
          | énoncé du cabinet                                |
          | Rue du Lombard 67 en géant + appeler / écrire    |
          | pied : la base de la figure                      |
Matières  | titre, ancres | registre par groupe (filet or qui épaissit) | accordéons cabinet THALES
Cabinet   | titre, énoncé | photo 8/12 + faits | fiches 3/5/4
Rdv       | numéro géant | adresse + photo | liste des e-mails | honoraires (général)
404       | trois parallèles décalées, « Hors de la figure »
```
Mobile 390 : CTA et adresse au premier écran, figure sous eux en pleine largeur (résumés masqués sous 600 px), nav sur sa ligne.

## Test de généricité
Un modèle générique mettrait une photo de salle en hero et une grille d'icônes : remplacé par la figure et le registre. Il mettrait un serif en capitales sur marine et or : remplacé par Jost en bas de casse.

## Hypothèses
Nom public « THALES Namur ». Classement en trois groupes : orientation éditoriale. François Davreux : « Avocat » sans barreau. Coquilles des textes source corrigées (« personnes physiques », « Contrôles sociaux »).

## Sur-utilisation
1. [x] Trois concepts notés, ancre, test : § Trois concepts.
2. [x] Aucun exemple travaillé : § Trois concepts.
3. [x] Concept Card et verbe : § Concept Card.
4. [x] Concept au pied (base), matières (parallèles), rendez-vous (filet sous le numéro), 404 : site.css « .pied », « .registre__titre », « .numero », « .perdu__figure ». Le rendez-vous reste le plus faible : à renforcer en phase 2.
5. [x] Signature animée : la parallèle or (`.theoreme__regle`) se reporte le long de la figure (src/motion/thales.ts) ; statique en réduit (src/components/Theoreme.astro).
6. [x] Palette : src/styles/tokens.css.
7. [x] Defaults écartés ou justifiés : § Système.
8. [x] Généricité : § Test.
9. [ ] Partiel : sélection (site.css ::selection), focus accent, favicon.svg, og.png, pied, 404 faits ; vérification QA en phase 3.
10. [x] public/fonts, tokens.css.
11. [x] tokens.css --t-*.
12. [x] site.css « .display » (0.95, -0.02em).
13. [x] Corps 18 px, mesure ≤ 68ch ; 0 texte sous 17 px (mesure Playwright, 5 largeurs).
14. [x] Apostrophes typographiques dans site.ts et les pages ; insécables à vérifier en phase 3.
15. [x] Lignes fortes : marge du hero, filets 50/75/100.
16. [x] Familles de section uniques par page : § Plan.
17. [x] Hero : nom, matières, téléphone, « Prendre rendez-vous » sous 650 px de haut à 1440 (mesure).
18. [x] Mobile : aucun débordement à 390 et 320 (mesure).

### Phase 2 (construction-2)
Pilote : `src/motion/thales.ts`, une variable `pos` (hauteur de la parallèle, px) distribuée à la règle (`--ry`, `--rw` = largeur proportionnelle lue sur la table sommet/bandes) et à la bande traversée (`is-lit`). Sources : défilement (ScrollTrigger scrub du hero, la parallèle descend vers la base par crans, sur les bords des bandes, pour ne jamais barrer un titre ; révision 1), pointeur et focus (elle se pose sur le côté haut de la bande visée), repos (`startIdle`, un balayage). Entrée : les bandes se tracent (`--draw` 0 → 1 dans leur `clip-path`, stagger 80 ms) et la règle descend du sommet. Tracés `[data-trace]` (`--trace` 0 → 1 sur un pseudo-élément en `scale`) : index des parallèles, adresse géante, titres du registre, filet du numéro de rendez-vous (concept renforcé sur cette page).
19. [x] Menu mobile : sans objet, décision écrite. Trois liens seulement, toujours visibles sur leur ligne au téléphone (en-tête 133 px à 320, 360 et 390, aucun débordement : mesure Playwright), « Appeler » à droite du logo. Un menu plein écran cacherait la navigation pour un gain nul.
20. [x] Engine de la skill avec deux écarts v2 : `anchors: true` retiré et liens `#…` interceptés en capture (src/engine/scroll.ts `onAnchorClick`), `enter()` ne remet à zéro que sans ancre puis `scrollToHash()` (src/engine/index.ts:100-102). `transition:persist` sur `#curtain` (Base.astro:54), `transition:animate="none"` sur `<html>` (Base.astro:28) ; pas de `#gl` ni `#cursor` (aucun GL, curseur natif seul).
21. [x] Une horloge : `gsap.ticker` (thales.ts `tick`) ; grep hors engine : aucun listener scroll ni rAF.
22. [x] Code de page dans `onPage()` avec nettoyage (thales.ts : ticker, ScrollTrigger, observateur, écouteurs, délais).
23. [x] Aucune CSS `transform` sur élément GSAP : GSAP n'écrit que des variables (`--draw`, `--trace`, `--ry`, `--rw`) ; panneau du rideau sans transform CSS.
24. [x] Module pilote avec `startIdle` et influence du pointeur (thales.ts).
25. [x] Loader : non, décidé (Concept Card § Théâtre) ; aucun composant ni `role="status"`.
26. [x] Transition du concept : 0,7 s aller, 0,75 s retour (setup.ts).
27. [x] Intro `data-intro` du titre + tracé des bandes et descente de la règle ; accroche du hero hors reveal (LCP).
28. [x] Aucun épinglage (scrub simple sur le hero, `invalidateOnRefresh: true`).
29. [x] Repli statique : sans `.motion`, `--draw` et `--trace` valent 1 (figure et filets entiers), règle masquée, survol de bande en couleur (site.css fin). Mesure réduit : règle `none`, 0 texte caché.
30. [x] Aucune copie décorative de texte ; règle et sommet `aria-hidden`.
31. [x] `ease.out` / `ease.inOut` seulement ; durées 0,7 à 1,2 s pour les grands objets, 0,3 à 0,45 s pour les survols ; stagger 60 à 80 ms.
32. [x] Trois traitements dans le verbe « reporter » (voir § Système, Mouvement).
33. [x] Survols sous `@media (hover: hover)`, mêmes états sur `:focus-visible` hors media query (site.css fin), visibles en réduit (transitions CSS seulement) ; `:active` posé.
34. [x] Liens texte soulignés au repos (`.lien`, `.ancres a`) ; liens du pied soulignés au survol et au focus.
35. [ ] `report.json` en phase 3.
36. [x] Repos décidé : un balayage borné (3,6 s) puis arrêt ; mesure : la règle revient à 103,3 px à t = 6 s et n'écrit plus rien jusqu'à 9 s. `idleMotion` à lire en phase 3 (le balayage part à 2,6 s puis 4 s après chaque interaction).
37. [x] Curseur natif seul ; au toucher, la figure se lit sans survol (titres et résumés en clair, parallèle pilotée par le défilement).
38. [x] Pas de blur, pas de `box-shadow`, pas de `will-change`.
39. [x] Réduit : ni Lenis (engine), ni GL, ni scrub (pilote inactif), ni loader ; mesure Playwright `hidden` = 0.
40. [x] GL : sans objet, décision écrite (Concept Card § Théâtre).
41. Sans objet (pas de GL).
44. [x] Lien d'évitement premier, masqué hors focus par `translateY(calc(-100% - var(--gutter) - 1rem))` (bas à -16 px mesuré) ; focus accent partout, or sur fond bleu nuit.
45. [ ] Contraste : phase 3 (or #b79644 sous texte #1c1f45 au survol du bouton plein).
46. [x] Texte réel, aucun canvas.
47. [x] Cibles : liens isolés à 44 px, boutons 48 px, « Appeler » 48 px.
9 (complément). Favicon SVG du concept + `favicon-32.png` et `apple-touch-icon.png` 180 px (public/, Base.astro:44-46).

### Phase 3 (construction-3), preuves
35. [x] report.json : noHoverChange limité au logo (corrigé, `.marque::after` en fin de site.css, capture) ; colorOnly lus : « Personnes » (la parallèle accompagne) et le numéro.
45. [x] Or #b79644 sous #1c1f45 environ 5,7:1 ; #f0d78f sur #41467c environ 6:1 (calcul) ; bouton survolé vu en capture.
39 et 36 : reduced.hiddenText 0, moving false ; idleMotion false assumé (balayage unique).
42, 43, 49 à 60 : voir RAPPORT.md § Mesures (LCP < 1 s, CLS 0, 0 FAIL, 427 Ko au plus, meta robots partout, 0 tiret long).
61 à 63. [ ] Non faits : pas de critique indépendant (RAPPORT.md § Scores).
