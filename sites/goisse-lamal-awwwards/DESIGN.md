# Goisse-Lamal & Associés, variante awwwards : « Bornage »

## Brief
Sujet : cabinet d'avocats de Namur, axé sur le droit rural (bail à ferme d'abord). Publics : agriculteurs et propriétaires terriens, familles (succession, régime matrimonial), exploitants poursuivis, confrères et notaires. Métier : appeler, prendre rendez-vous, trouver sa matière, venir rue Pépin. Ressources : textes du site, quatre portraits réels, honoraires (méthode sans montant). Contraintes : statique, base `/goisse-lamal/awwwards/`, déontologie v2. Pile : Astro, GSAP, Lenis (site de contenu, mouvement à la phase 2), sans GL.

## Concepts (originalité, adéquation, faisabilité, portabilité ; portabilité basse = mieux)
1. **Bornage** (matière du métier) : le site est un plan de parcelles, chaque matière est un terrain borné. Ancre : « Bornage » figure dans les listes droit rural et droit réel immobilier ; le cabinet est axé sur les terres et les forêts. Verbe : borner. 4, 5, 5, 2. Échange : ne tient pas pour un cabinet urbain. **Retenu** : il relie la ruralité, le métier (fixer une limite avant le litige, comme la devise) et la navigation.
2. **La greffe** (métaphore du travail, transmission) : deux générations, rue Pépin, enseignement à Gembloux. 3, 3, 3, 3. Écarté : le jeu de mots porte sur la rue, pas sur le métier.
3. **Le registre des baux** (système formel) : liste typographique datée comme un livre de fermages. 3, 3, 5, 4. Écarté : interchangeable. Détail gardé : les listes en lignes filetées des matières.

## Concept Card
- Idée : les matières d'un cabinet rural forment un plan de parcelles que l'on borne une à une.
- Métaphore : le plan de bornage (parcelles, limites, bornes aux angles).
- Signature (et recette) : quatre bornes rouges se plantent aux angles de la parcelle visée (phase 2 : elles voyagent d'une parcelle à l'autre, GSAP Flip ou quatre `quickTo`, traits des limites qui se tendent à l'entrée par `scaleX/scaleY`, jamais de SVG étiré).
- Émotion (3 premières secondes) : terre ferme, clair, on voit d'un coup où aller.
- Verbe : borner (tendre un trait, planter).
- Capture : le hero, nom du cabinet à gauche et plan des sept parcelles à droite.
- Ancre : le bornage et la ruralité (bail à ferme, terres, forêts), publiés par le cabinet.
- Théâtre : loader non (site d'appel, rien à charger) ; GL non (le concept est fait d'aplats et de traits).

## Système
- Palette : `ground #e8ebe1` (papier de plan), `ink/curtain #17261d` (encre de forêt), `muted #43544a`, `line` encre à 28 %, `accent #a02f0a` (rouge de jalon de géomètre). Aplats de parcelles, comme sur un plan d'affectation : colza `#e3c24c`, pré `#b7c69c`, terre `#d9b79a`, bois `#94ab93`, blanc `#f7f8f2`.
- Typo : Bricolage Grotesque variable (titres, parcelles) ; Atkinson Hyperlegible Next variable (texte, UI : lisibilité pour un public âgé ou stressé). Deux woff2 auto-hébergés et préchargés. Corps 17 à 19 px, aucun texte sous 17 px.
- Échelle : `--t-mega`, `--t-xl`, `--t-l`, `--t-m`, `--t-body` (tokens.css). Display : interlettrage -0,035em, interligne 0,92, `text-wrap: balance`.
- Grille : 12 colonnes ; lignes fortes au tiers et à la moitié ; trait de 2 px ; rayon 0. Espacements `--s-s/m/l`.
- Mouvement prévu : `ease.out`, 0,35 à 0,9 s. Hovers, trois traitements : parcelles (bornes), boutons (le contour se resserre), liens et nav (trait rouge). Portraits : léger zoom. Repos (phase 2) : après 4 s sans geste, les jalons font un seul tour du plan (3 parcelles, 4,05 s, sous la limite de 5 s de WCAG 2.2.2) puis s'arrêtent ; le tour ne repart qu'après une nouvelle interaction suivie de 4 s de calme, en pause hors écran, absent en mouvement réduit.

## Composition
```
Accueil                         Matières                    Cabinet
[h1 + CTA   | plan 7 parcelles] [h1 ; sommaire-bande]       [h1 ; 3 étapes en bande]
[titre      | texte           ] [parcelle | texte + liste]  [photo | fiche] alternées
[   phrase sur encre          ] x7                          [pied]
[4 portraits décalés          ]
[pied : 3 parcelles           ]
```
Rendez-vous : numéro géant, deux bureaux en parcelles, formulaire, registres. Honoraires et mentions : registre (titre à gauche, texte à droite). 404 « Hors limites » : trois parcelles de retour.
Mobile 390 : parcelles en pile pleine largeur (bande de plan), nav en menu, ligne téléphone + adresse sous le nom, paires d'avocats en 2 colonnes.

## Test de généricité
Grille de trois cartes, héros centré, crème + serif, bleu et or : tous remplacés (plan asymétrique, papier vert-gris, grotesques, aplats d'affectation). Numérotation 01/02 et eyebrows : aucun.

## Sur-utilisation de la skill (phase 1, preuves)
1. [x] Trois concepts, trois territoires : § Concepts.
2. [x] Aucun exemple travaillé de concepts.md : § Concepts.
3. [x] Concept Card avec verbe : § Concept Card.
4. [x] Concept au pied (`Base.astro` .talon__bornes), matières (`matieres.astro` .matiere__titre), rendez-vous (`rendez-vous.astro` .bureaux), 404 (`404.astro`).
5. [x] Signature : bornes (`site.css` .borne, `Bornes.astro`) ; mouvement complet en phase 2.
6. [x] Palette par rôles : `tokens.css`.
7. [x] Aucun « default to avoid » : § Test de généricité.
8. [x] Test de généricité : ci-dessus.
9. [x] Sélection (`engine.css` ::selection, `site.css` .encre), focus accent, favicon borne (`public/favicon.svg`), OG composée (`public/og.jpg`), pied composé, 404 du concept.
10. [x] Polices : `public/fonts/`, `tokens.css`.
11. [x] Échelle fluide unique : `tokens.css`.
12. [x] Display réglé : `site.css` .display.
13. [x] Corps et UI ≥ 17 px : `--t-s` et `--t-xs` à 1.0625rem.
14. [x] Typographie française : insécables dans `site.ts`, apostrophes courbes.
15. [x] Grille et traits : `site.css` .grille, `--trait`.
16. [x] Familles de section non répétées dans l'accueil : poster-plan, paire, statement, mur de portraits, pied.
17. [x] Hero en 3 s : mesure 1280×720, CTA à y=491 à 546, plan jusqu'à 688.
18. [x] Mobile 390 : h1 y=175, CTA y=413 à 534, adresse dans l'en-tête ; aucun débordement réel (les seuls signalés à 320 et 1440 sont les bornes, hors cadre par dessin, sous `overflow-x: clip`).

## Mouvement (phase 2)
- Pilote `src/motion/bornage.ts` (une variable : la parcelle bornée). Accueil : quatre jalons partagés (`.bornage .jalon`, posés par le script, `aria-hidden`) voyagent par `gsap.quickTo` vers les angles de la parcelle visée (pointeur, focus clavier, toucher), durées 0,55 à 0,79 s (écart 80 ms : le cordeau se tend) ; retour sur le bail à ferme quand le pointeur quitte le plan. Entrée : les parcelles se déroulent de gauche à droite (`clip-path`, stagger 60 ms) puis les jalons se plantent (`ease.spring`). Matières : les bornes de chaque parcelle se plantent à son entrée (`est-plantee`), le sommaire borne la matière lue (`est-ici`).
- Transition `src/motion/rideau.ts` : un cordeau rouge traverse l'écran et tire l'encre (0,7 s), puis découvre la page (0,8 s). Mouvement réduit : fondu de 0,2 s du moteur.
- Ancres `src/motion/ancres.ts` : liens `#…` de la page interceptés en capture, `scrollToTarget` (Lenis), focus sur la cible ; Lenis sans `anchors`.
- Reveals : titres de section `data-split="lines"`, devise `words`, blocs `data-reveal="up"`, parcelles du pied, étapes, bureaux et portraits du cabinet `data-reveal="clip"`. Aucun `data-intro` sur h1 ni chapô (LCP).
- Menu mobile : se déroule depuis la gauche comme une parcelle relevée.

## Sur-utilisation de la skill (phase 2, preuves)
19. [x] Menu mobile : `menu.ts` (aria-expanded, plein écran, Tab piégé, Échap, focus rendu) ; test 390 : `aria-expanded=true`, focus « Fermer », Échap rend le focus à `.menu-btn` (`.logs/goisse-lamal-awwwards-test.log`).
20. [x] Engine copié (rive-avocats), `astro.ts`, `transition:persist` sur `#curtain` (`Base.astro`), `transition:animate="none"` sur `<html>` ; pas de `#gl` ni `#cursor` (sans GL, sans suiveur). Écart voulu : `scroll.ts` sans `anchors` (règle v2).
21. [x] Une horloge : aucun listener scroll ni rAF dans `src/motion/` (grep) ; les seuls du moteur sont le repli natif en mouvement réduit et un rAF ponctuel de `refresh`.
22. [x] Code de page dans `onPage()` avec nettoyage (`bornage.ts`, `menu.ts`).
23. [x] Aucune transform CSS sur élément GSAP : `.jalon`, `.curtain__panel`, `.curtain__trait` sans transform ; les `.borne` (CSS seul) ne sont pas animées par GSAP.
24. [x] Pilote avec `startIdle` et pointeur : `bornage.ts` (`startIdle`, `pointerover`, `focusin`).
25. [x] Loader décidé : aucun (Concept Card), pas de `#loader` ni de `role="status"`.
26. [x] Transition du concept : 0,7 s et 0,8 s (`rideau.ts`) ; aller-retour mesuré 1538 ms avec le chargement.
27. [x] Intro : relevé des parcelles puis plantation (timeline `intro`), h1 peint d'emblée ; test : jalons à 0 px des angles de la 1re parcelle à 2,5 s.
28. [x] Épinglages : aucun (le concept n'en demande pas).
29. [x] Repli statique dessiné : sans `.motion`, bornes des matières plantées, parcelles pleines, bornes par parcelle au survol et au focus ; test réduit : 0 élément caché, pas de Lenis, pas de jalons.
30. [x] Décor `aria-hidden` (jalons, bornes, rideau), aucun titre dupliqué.
31. [x] `ease.out`, `ease.inOut`, `ease.spring` du moteur seulement ; stagger 50 à 80 ms.
32. [x] Trois traitements dans le verbe : parcelles (bornes et limite rouge), boutons (le contour se resserre), liens et nav (trait rouge qui s'épaissit ou se tend).
33. [x] `:hover` sous `@media (hover: hover)`, même état sur `:focus-visible`, `:active` présent (`site.css`).
34. [x] Liens texte soulignés au repos (`.prose a`, `.lien`, `.lien-texte`).
36. [x] Repos : tour borné à 4,05 s, mesuré (x du jalon : immobile, tour, retour, immobile ensuite sur 10 s).
37. [x] Curseur natif, aucun suiveur ; au toucher, le tap borne la parcelle (focus) puis navigue.
38. [x] Ni blur animé ni `box-shadow` au scroll (le `box-shadow` inset du sommaire change par classe, pas par image) ; aucun `will-change`.
40. [x] GL : sans objet, décision écrite (Concept Card).
44. [x] Lien d'évitement premier arrêt (« Aller au contenu »), focus sur `#main` vérifié.
46. [x] Texte réel partout, aucun canvas.
47. [x] Cibles : boutons 52 px, liens seuls 44 px.
Finitions : `::selection` (encre et colza sur fond d'encre), favicon SVG, `favicon-32.png`, `apple-touch-icon.png` (180 px), retour de survol du lien du pied KYW.

## Phase 3 (preuves)
42, 43. [x] lang, h1, titres, métadonnées : `audit.mjs` 0 FAIL ; sitemap présent dans dist.
48 à 52. [x] LCP mobile 928 à 940 ms, CLS 0, page la plus lourde 298 Ko, FPS 60 (GPU logiciel) : QA-build.md, journal d'audit.
53 à 60. [x] Contrôle métier sans ALERTE, meta robots sur chaque page (grep vide), pied KYW et mention rendus, 0 requête en échec.
61, 62. [ ] Critique neuf non fait : auto-notation seule (RAPPORT.md).
63. [x] Accessoire retiré : cascade des bornes des titres de matières. Creativity sous 8, voir RAPPORT.md.

## Révision 1
- Accueil : la bande sur encre porte « La part du conseil apportée par le cabinet est aussi grande que celle de la défense en justice. ». « Être conseillé avant évite le procès après. » affirme un effet sans réserve : elle n'est plus affichée en grand, seulement en chapô de la page Cabinet (à vérifier avec le cabinet).
- En-tête au-dessus de 900 px : adresse sous le numéro. Au téléphone : « Menu » reste sur la ligne de la marque, qui passe sur deux lignes.
- Plan : les cases pas encore relevées sont en papier (`.plan li`), seuls les traits sont en encre.
- Crédit « Photos » retiré (aucun auteur publié).
