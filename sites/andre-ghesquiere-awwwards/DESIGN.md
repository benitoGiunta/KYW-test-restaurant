# Julie André et Blaise Ghesquiere, avocats : « Le seuil »

Stack : Astro 5 (ClientRouter), GSAP et Lenis via le moteur de la skill ; site statique, aucun GL.

## Brief
- Sujet : cabinet de deux avocats à Namur, chacun en personne physique, fondé en 2003.
- Publics : parents et jeunes, personne poursuivie ou proche d'une personne internée, usager de la route, confrère ou notaire qui oriente.
- Métier du site : appeler, prendre rendez-vous, savoir qui pratique sa matière, venir.
- Ressources : texte « À propos », deux biographies, horaires, numéros directs, deux photos (porte de pierre sur une rivière, portrait des deux avocats). Aucun texte par matière, aucun honoraire, aucun déroulé de rendez-vous.
- Contraintes : statique, base `/andre-ghesquiere/awwwards/`, déontologie avocat v2.

## Trois concepts
| Concept | Règle, verbe, ancre | Orig. | Adéq. | Fais. | Port. |
|---|---|---|---|---|---|
| A. Le seuil (système et lieu) : deux montants portent un linteau, chaque matière est une pierre appuyée sur les montants qui la portent | mise en page en baie ; franchir ; la photo de porte que le cabinet a choisie comme bannière et le recoupement exact des matières | 4 | 5 | 5 | 2 |
| B. La rivière (lieu) : deux rives, les matières partagées sont des ponts | plan horizontal ; traverser ; la rivière de la photo | 3 | 3 | 4 | 4 |
| C. La farde à deux noms (matière du métier) : intercalaires nominatifs | registre ; feuilleter ; deux numéros d'entreprise | 2 | 4 | 5 | 5 |

Choix : A, parce qu'il répond d'un regard à « qui s'occupe de quoi » et part d'une image propre au cabinet. Test de l'échange : avec un autre cabinet, ni la porte ni la répartition des pierres ne tiennent.

## Concept Card
- Idée : deux avocats, une même porte ; on voit d'emblée qui porte quelle matière.
- Métaphore : la porte en pierre (deux montants, un linteau, un seuil).
- Signature (et recette) : la baie des matières (composant `Seuil.astro`). Phase 2 : les pierres se posent rang par rang au défilement (motion.md, stagger d'entrée) ; survoler ou focaliser un nom du linteau éclaire ses pierres (patterns.md, module pilote unique).
- Émotion (3 premières secondes) : calme et solide, on sait chez qui on est et comment appeler.
- Verbe : poser, pierre sur pierre ; puis franchir (transition de page : deux montants s'écartent).
- Capture : la baie avec ses pierres traversantes et ses demi-pierres.
- Ancre : la photo de porte du site actuel ; les matières communes et propres de chacun.
- Théâtre : loader non (site d'urgence possible, rien à charger) ; GL non (la pierre est une affaire de mise en page).

## Système
- Palette (références : la photo de bannière) : `ground` #e6e7e2 calcaire, `ink` #1c2225 pierre bleue mouillée, `muted` #434c50, `line` = ink, `accent` #d5b540 feuillage de saule (surfaces), `accent-ink` #7a2c20 brique du tableau de la porte, `curtain` #272e31.
- Typo : Faculty Glyphic (titres, caractère incisé comme une inscription de linteau) ; Atkinson Hyperlegible Next (corps, lisibilité pour un public sous stress). Deux woff2 auto-hébergés, préchargés.
- Échelle : `--t-mega` à `--t-xs` dans tokens.css ; aucun texte sous 17 px dans les jetons. Display : interlettrage -0,025 em, interligne 0,95.
- Grille 12 colonnes ; montants latéraux de 10 à 34 px répétés (baie, fiches, pied) ; joint de 4 px ; rayon 0.
- Mouvement prévu (phase 2) : easing de l'engine, 0,45 à 0,8 s. Hovers : CTA rempli depuis le montant gauche ; pierre remplie depuis le montant qui la porte ; nav et liens soulignés. Repos : immobile, décidé (la maçonnerie ne bouge pas, et le public lit).
- Généricité : la grille de cartes de matières et le hero centré ont été écartés au profit de la baie ; le bleu marine et or n'est pas utilisé.

## Plan de composition
    Accueil : [ nom / matières / CTA / adresse | porte plein cadre ]   poster
              [ titre ; linteau à deux noms ; pierres ; seuil ]        signature, fond pierre bleue
              [ phrase du cabinet en grand ]                            statement
              [ portrait 7 col | deux parcours 5 col ]                  paire asymétrique
              [ Venir | horaires, adresse, carte ]                      données
              [ linteau : téléphone géant, trois colonnes ]             pied final
    Matières : titre ; une assise par matière [ nom | texte + portée (deux demi-pierres, pleine ou vide) ]
    Cabinet : titre ; portrait plein cadre ; deux fiches entre deux montants
    Rendez-vous : titre ; téléphone géant ; horaires ; honoraires et aide juridique ; formulaire mailto
    404 : « Cette porte ne mène nulle part » ; baie vide
    Mobile 390 : nom et CTA d'abord, porte dessous ; la baie garde ses deux colonnes.

## Sur-utilisation de la skill
1. [x] Trois concepts, notés, ancre, échange : § Trois concepts.
2. [x] Aucun exemple travaillé de concepts.md : la porte à montants n'y figure pas (§ Trois concepts).
3. [x] Concept Card avec verbe : ci-dessus.
4. [x] Concept au pied (`Footer.astro`, `.pied`), matières (`.portee`), rendez-vous (téléphone, montants), 404 (`404.astro`).
5. [x] Moment signature : `components/Seuil.astro` (animation en phase 2).
6. [x] Palette par rôles : `styles/tokens.css`.
7. [x] Aucun des défauts à éviter : ni crème et terracotta, ni marine et or, ni eyebrow, ni 01/02/03.
8. [x] Généricité : § Système.
9. [x] Sélection (`site.css` l. 4), focus dans l'accent (l. 5-6, linteau en encre), favicon SVG + `favicon-32.png` + `apple-touch-icon.png` (`public/`, `Base.astro`), OG composée, pied en linteau, 404 dessinée ; survols mesurés (test Playwright de phase 2, voir ETAT.md).
10. [x] Polices : `public/fonts/`. 11. [x] Échelle : tokens.css. 12. [x] Display : site.css `h1, h2`. 13. [x] Corps 17 px et plus. 14. [x] Apostrophes courbes, unités insécables par `.nw` et `.num`.
15. [x] Grille et montants : site.css. 16. [x] Familles de section distinctes sur l'accueil (§ Plan). 17. [x] Hero : CTA visibles à 1440x900 (bas 815), 1280x720 (642), 1024x700 (624), 320x568 (473). 18. [x] Mobile recomposé : bloc `max-width: 40rem`.

## Mouvement (phase 2)
- Module pilote `src/motion/seuil.ts`, appelé une fois par `motion/setup.ts`. Variable unique : qui porte (`andre`, `ghesquiere`, personne), écrite sur `.porte[data-choix]` par l'appui sur un nom du linteau (boutons `aria-pressed`) ; le survol et le focus d'un nom ou d'une pierre posent le même état par CSS `:has()` (pierres de la personne remplies d'accent, montant qui porte allumé, nom du linteau rempli). Le pointeur est l'entrée du pilote ; au toucher, l'appui suffit (rien ne dépend du survol).
- Signature « poser » : la baie se maçonne du bas vers le haut, rang par rang (rangs calculés par `offsetTop`, 0,6 s, `ease.out`, stagger 60 ms), le linteau se pose en dernier ; les demi-pierres de chaque matière se posent sur leur portée (page Matières).
- Intro : la porte du hero s'ouvre depuis son milieu (`clip-path` 30 % → 0, 1,3 s, état de départ en CSS sous `html.motion`, pas de saut), titre en lignes SplitText (`data-intro`), chapô et actions en `data-reveal="up"` décalés de 0,25 et 0,4 s. Pages intérieures : titre et chapô en intro.
- Transition « franchir » : deux montants de pierre bleue viennent des côtés et se joignent sur un joint de mortier (0,45 s), puis s’écartent sur la page suivante (0,55 s, raccourci en révision 1), `ease.inOut` ; repli en fondu de 0,2 s en mouvement réduit.
- Loader : aucun (décision de phase 1 maintenue). GL : aucun, lignes `// GL` sans objet.
- Repos : **immobile, décidé** (`idleMotion: false`) : la maçonnerie ne bouge pas, le public lit sous stress ; aucun mouvement sans fin (WCAG 2.2.2).
- Menu mobile : **sans overlay, décidé** : trois liens et le téléphone tiennent sur l'en-tête de 320 à 1440 px sans débordement (mesuré), toujours visibles, cibles 44 px ; un bouton « Menu » cacherait la navigation sans gain.
- Micro-interactions (2 traitements dans le verbe « poser ») : remplissage depuis le montant (CTA, pierres, noms du linteau) et filet tiré sous la nav ; liens de texte soulignés au repos, filet épaissi au survol. `:hover` sous `@media (hover: hover)`, même état au `:focus-visible`, `:active` = la pierre se pose de 2 px.

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : sans objet, décision écrite ci-dessus (navigation toujours visible, aucun débordement à 320, 390, 1024).
20. [x] Engine de la skill, `engine/astro.ts`, `transition:persist` sur `#curtain` (`Base.astro`), `transition:animate="none"` sur `<html>` ; seules retouches : ancres (`scroll.ts` sans `anchors`, `jumpTo`, `index.ts` `enter()`, `astro.ts` retour arrière).
21. [x] Une horloge : aucun `requestAnimationFrame` ni listener `scroll` hors de l'engine (grep).
22. [x] Code de page dans `onPage()` avec nettoyage (`seuil.ts` `linteau()` rend son nettoyage ; formulaire de `rendez-vous.astro`).
23. [x] Aucune CSS `transform` sur un élément GSAP (`.pierre`, `.porte__linteau`, `.hero__porte`, `.curtain__montant` : grep `transform` de `site.css`, seul le lien d'évitement).
24. [x] Module pilote : pointeur et appui ; `startIdle` sans objet (repos immobile décidé).
25. [x] Loader : aucun, décidé (phase 1).
26. [x] Transition du concept ≤ 1 s par sens (`seuil.ts` `franchir()` : 0,45 / 0,55 s).
27. [x] Intro `data-intro` sur chaque page, porte du hero ouverte en 1,3 s.
28. [x] Épinglages : aucun (la baie tient dans l'écran, rien à épingler).
29. [x] Repli statique : sans `.motion`, rien n'est caché, la porte est entière, la baie est la même composition (mesure réduite : 0 texte caché sur 6 pages).
30. [x] Copies décoratives : aucune ; le linteau n'est plus `aria-hidden` mais un groupe de deux boutons nommés (« Matières de Julie André »).
31. [x] Une famille d'easing (`ease.out`, `ease.inOut` de l'engine ; CSS `cubic-bezier(0.7, 0, 0.2, 1)` pour les survols), stagger 60 à 80 ms.
32. [x] Un traitement par rôle, 2 au total (remplissage depuis le montant, filet tiré).
33. [x] Survol sous `(hover: hover)`, même état au focus, visible en réduit (transitions coupées, états gardés).
34. [x] Liens de texte soulignés au repos (`a` sans `text-decoration: none` hors nav et boutons).
36. [x] Immobilité écrite (ci-dessus).
37. [x] Curseur natif, aucun follower ; appui au toucher testé (tap sur un nom à 390 px : `data-choix` posé).
38. [x] Ni blur animé, ni `box-shadow`, ni `will-change` permanent.
39. [x] Réduit : ni Lenis, ni loader, ni intro ; `html.motion` absent, 0 texte caché (test Playwright, 6 pages).
40. [x] GL sans objet, décision écrite (Concept Card).
44. [x] Lien d'évitement premier arrêt, masqué hors focus (bas à -16 px), visible au focus (haut 44 px), cible `#main` focalisée.
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : boutons du linteau 54 px de haut à 390 px, CTA 52 px, nav 44 px.

## Sur-utilisation de la skill (phase 3, QA)

Coché = prouvé. Non coché = non prouvé ou non fait.

- [x] 42. Sémantique : `lang="fr"`, un h1 par page (grep dist), audit 0 FAIL, axe 0 violation (report.json du build).
- [x] 43. Canonical, OG, twitter:card, favicon, JSON-LD LegalService (grep dist/index.html), `sitemap-index.xml` présent.
- [x] 48. Hero `fetchpriority="high"`, images avec dimensions (astro:assets), page la plus lourde 503 Ko.
- [x] 49. LCP mobile 2032 ms (img) sur l'accueil, 884 ms sur les matières (report.json).
- [x] 50. CLS mobile 0,005 au plus.
- [x] 51. JS 6 Ko gz, page 503 Ko, woff2 seulement (audit).
- [x] 52. settledMs 2,2 à 2,7 s, défilement 60 i/s bureau et mobile (headless).
- [x] 53. 0 tiret cadratin ou demi-cadratin dans le HTML.
- [x] 54. Audit : aucun WARN de remplissage, cliché ou phrase répétée.
- [x] 55. « Appeler » et « Rendez-vous » dans l'en-tête de chaque page.
- [x] 56. Aucun placeholder ni valeur fictive (contrôle métier sans ALERTE).
- [ ] 57. Crédit photo et colophon : non affichés (la source ne nomme pas d'auteur, déontologie § 1).
- [x] 58. Meta robots sur toutes les pages, grep déontologie sans occurrence de texte (les « 3% » sont l'encodage de l'URL de carte), mise en garde sur le formulaire, page Mentions.
- [x] 59. KywFooter et mention sur chaque page (build-site.mjs).
- [x] 60. 0 requête en échec sous la base.
- [ ] 61 et 62. Pas de critique indépendant (aucun outil Agent) : auto-notation.
- [ ] 63. Scores sous 8 justifiés dans RAPPORT.md ; aucun accessoire retiré (la porte d'intro, les demi-pierres et le rideau portent tous le concept).
