# Jean Boudry Avocats, variante awwwards : « Le plan de situation »

## Brief
Cabinet généraliste à Bouge (Namur), un avocat (Me Jean Boudry), quatre matières de prédilection. Publics : particuliers, entreprises (urgences, immeuble en litige), personne convoquée au Tribunal de police, demandeur de séjour, confrère ou notaire. Actions : appeler, prendre rendez-vous, trouver sa matière, venir. Ressources : textes du site du cabinet, honoraires détaillés, logo basse définition (non repris) ; aucune photo réutilisable, donc composition typographique. Contraintes : statique, base `/avocat-boudry/awwwards/`, déontologie avocats.

## Trois concepts
| Concept | Territoire | Orig. | Adéq. | Fais. | Port. | Ancre et test de l'échange |
|---|---|---|---|---|---|---|
| Le plan de situation : les matières sont des parcelles bornées | métier et lieu (urbanisme) | 4 | 5 | 5 | 2 | D.E.S. en environnement, urbanisme, bornage, visite sur place : ne tient pas pour un cabinet sans droit immobilier |
| Le dossier suivi : une farde dont le client voit chaque pièce | métier | 3 | 4 | 4 | 4 | « le client suit son dossier » : presque tout cabinet peut le dire |
| Au 56 : la rue Georges Attout comme numéro structurant | lieu | 3 | 2 | 5 | 3 | l'adresse seule ne dit rien du travail |

Choisi : le plan, seul ancré dans la matière principale du cabinet. « Au 56 » donne le pied de page.

## Concept Card
Idée : un cabinet généraliste présenté comme un terrain dont chaque matière est une parcelle.
Métaphore : le plan de bornage.
Signature (et recette) : le plan de quatre parcelles dont les limites se tracent depuis les bornes (phase 2 : filets en scaleX/scaleY puis bornes, motion.md, tracé).
Émotion (3 premières secondes) : clarté, on sait où aller.
Verbe : borner (tracer une limite, poser un repère).
Capture : le nom en grand à côté du plan.
Ancre : droit immobilier et urbanisme, Me Boudry se rend sur l'immeuble en litige.
Théâtre : loader non (contenu léger, visiteur parfois pressé) ; GL non (aucune image, le trait suffit).

## Système
Palette par rôle : ground `#e9edea` (calque de géomètre), ink `#15211d` (encre de Chine), muted `#48564f`, line = ink (limite), accent `#a5380b` (peinture orange des bornes), curtain `#27333d` (pierre bleue). Ni crème et terracotta, ni marine et or.
Typo : Cabinet Grotesk 800 (display), Switzer 400 et 600 (corps, UI). Échelle unique `--t-mega` à `--t-xs`. Corps 17 à 19 px.
Grille : 12 colonnes, lignes fortes aux colonnes 5 et 7, gouttière fluide. Rayon 0. Un seul filet (la limite, 2 px) avec sa borne.
Mouvement (phase 2) : easing `ease` de l'engine. CTA : le fond passe à l'orange borne et le trait se trace ; parcelles : remplissage pierre bleue depuis la borne ; nav : limite soulignée qui se trace ; liens : couleur et soulignement. Repos : immobile, décision (site sobre, public en stress) ; la vie passe par survols et signature.

## Composition
```
accueil  [ NOM (1-6)        | PLAN 4 parcelles (7-12) ]   poster
         [ titre (1-5)      | suivi, convention (7-12) ]  paire
         [ titre (1-4)      | sur place + registre ]      données
         [ pierre bleue : téléphone géant, 2 actions ]    pied final
matières [ tête ] puis par matière [ mini-plan + nom | texte + registre ]
390 px   nom, texte, CTA, puis plan empilé (immobilier pleine largeur, 2 petites, 1 pleine)
```
404 : « Hors des limites » avec le plan. Pied : « Bouge, au 56. ».
Généricité : un modèle générique poserait une grille de quatre cartes à icônes ; remplacé par un plan à parcelles inégales, proportionnées à la place de l'immobilier.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés : ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md.
3. [x] Concept Card au format, verbe « borner ».
4. [x] Concept au pied (`components/Footer.astro`), matières (`pages/matieres.astro`, mini-plan), 404 (`pages/404.astro`) ; rendez-vous : limites seulement.
5. [x] Moment signature : le plan se trace avec l'intro (bornes, puis limites depuis chaque borne, puis cadre) : `motion/plan.ts` `tracerPlan`, `motion/setup.ts` (intro.add) ; contrôle Playwright du 23/12 : `est-trace` posé, `--cadre` = 1 à 3 s (accueil, 404, retour par navigation).
6. [x] Palette à 6 rôles (`styles/tokens.css`).
7. [x] Aucun des « defaults to avoid ».
8. [x] Test de généricité noté.
9. [x] Sélection et focus accent (`site.css` l. 2-3), favicon SVG du plan + `favicon-32.png` + `apple-touch-icon.png` (180 px) liés dans `layouts/Base.astro`, OG composée (`public/og.png`), pied, 404 ; vérification visuelle en phase 3.
10. [x] Polices par font.mjs, 3 fichiers, 2 préchargés (`layouts/Base.astro`).
11. [x] Échelle fluide unique (`tokens.css`).
12. [x] Display : interlettrage négatif, interligne 0,9 à 0,98, balance.
13. [x] Corps 17 px minimum, UI 14 à 15 px.
14. [x] Français : apostrophes ’, insécables par `.nw`.
15. [x] Grille 12 colonnes, lignes aux colonnes 5 et 7.
16. [x] Familles de section non répétées sur l'accueil.
17. [x] Hero : nom, matières, téléphone visibles sans défiler à 1440, 1280, 1024 ; à 390 le plan suit les CTA.
18. [x] Mobile 390 recomposé, aucun débordement à 320 et 390 (mesure du 23/12).

## Mouvement (phase 2, 23/12/2026)
- Pilote `src/motion/plan.ts` : une variable de tracé par objet (`--b` borne, `--k` limite, `--cadre` cadre), valeur 1 par défaut (sans JS, mouvement réduit), 0 sous `html.motion` jusqu'à la classe `est-trace`. Toujours la borne d'abord, puis la limite qui part d'elle.
- Signature : plan du hero tracé dans l'intro (accueil, 404) ; plans réduits de la page matières tracés à leur entrée ; chaque `.limite` de section se trace au défilement depuis sa borne. Pointeur : la borne la plus proche grandit (jusqu'à 1,8) ; aucun effet au toucher.
- Transition « borner » (`setup.ts`) : borne posée à gauche, limite orange qui traverse l'écran, pierre bleue qui s'ouvre depuis la limite (0,85 s) ; à l'arrivée, repli vers le haut (0,7 s).
- Survols, trois traitements : (1) remplissage pierre bleue ou orange depuis la borne (parcelles depuis le coin bas droit, boutons depuis la gauche) ; (2) limite tracée sous le lien (navigation, marque, téléphone d'en-tête, téléphone géant) ; (3) liens texte soulignés au repos, trait épaissi à 3 px en orange. Courbe unique `--ease` = expo.out de l'engine.
- Repos : immobile (décision de la phase 1 maintenue : public sous stress, site sobre) ; `startIdle()` existe comme point d'entrée, vide.
- Menu mobile : sans objet, décision maintenue. Les quatre liens restent visibles à 390 px (une ligne sous la marque, cibles de 48 px, `scrollWidth` = 390 sur les 6 pages) : un bouton « Menu » ajouterait une étape pour un public pressé.

Points 19 à 47 (phase 2) :
19. [x] Sans objet, décision écrite ci-dessus (navigation visible à 390, aucun menu repliable, pas d'overlay à piéger).
20. [x] Engine verbatim (`src/engine/`), `astro.ts` via `start(setupMotion)` (`layouts/Base.astro`), `transition:persist="curtain"` sur `#curtain`, `transition:animate="none"` sur `<html>` ; ni `#gl` ni `#cursor` (pas de GL, pas de suiveur).
21. [x] Une horloge : `grep -rn "addEventListener('scroll'\|requestAnimationFrame" src/motion src/components src/pages src/layouts` ne rend rien.
22. [x] Code de page dans `onPage()` (`setup.ts`), ScrollTriggers et tweens dans le contexte de l'engine, nettoyage du pointeur rendu.
23. [x] Aucune CSS `transform` sur un élément animé par GSAP : GSAP n'anime que des variables (`--b`, `--k`, `--cadre`) et les enfants de `#curtain` ; les pseudo-éléments lisent `scale: var(--k)`.
24. [x] Module pilote `motion/plan.ts` avec `pointeur()` et `startIdle()` (immobilité décidée).
25. [x] Loader : non (décision de la Concept Card) ; aucun composant ni `role="status"`.
26. [x] Transition du concept : sortie 0,85 s, entrée 0,7 s (`setup.ts`).
27. [x] Intro : le tracé du plan est l'intro ; titre et accroche peints au premier rendu (LCP), sans `data-intro`. Capture à 450 ms : nom, texte et parcelles lisibles, bornes posées.
28. [x] Aucun épinglage.
29. [x] Repli statique : variables à 1 par défaut, plan et limites dessinés complets sans JS et en mouvement réduit (contrôle : `--cadre` = 1, `--k` = 1, 0 texte caché).
30. [x] Copies décoratives : aucune ; rideau `aria-hidden`.
31. [x] Une famille d'easing (`ease.*` en JS, `--ease` = expo.out en CSS), stagger 70 et 80 ms.
32. [x] Trois traitements, dans le verbe (remplir depuis la borne, tracer la limite, épaissir le trait).
33. [x] Survols sous `@media (hover: hover)`, mêmes états sur `:focus-visible` et `:active` ; en mouvement réduit, états instantanés (transitions à `none`).
34. [x] Liens texte soulignés au repos (`.lien`, `.pied a`).
35. [x] `report.json` de l’accueil (phase 3) : 0 violation axe sérieuse, CLS 0.001 bureau et 0 mobile, 60 i/s, aucun débordement.
36. [x] Immobilité écrite (ci-dessus).
37. [x] Curseur natif, aucun suiveur ; rien ne dépend du survol au toucher (pointeur ignoré si `isTouch()`).
38. [x] Ni blur, ni `box-shadow`, ni `will-change`.
39. [x] Réduit : ni Lenis (classe `lenis` absente), ni GL, ni scrub, ni loader ; 0 texte caché (contrôle Playwright).
40. [x] GL sans objet (Concept Card) ; `#gl` absent.
41. [x] Sans objet.
44. [x] Lien d'évitement premier arrêt de tabulation, anneau orange 3 px partout ; parcelles au clavier : remplissage pierre bleue et texte blanc (contrôle Playwright).
45. [x] 0 violation axe sérieuse ou critique sur les 7 pages (axe, bureau et mobile) ; 20 « contrastNeedsReview » relus sur planche (encre sur pierre pâle, blanc sur ardoise) ; boutons sur fond sombre au survol : blanc sur orange.
46. [x] Texte réel partout, aucun canvas.
47. [x] Boutons 52 px (« Appeler », « Prendre rendez-vous »), liens de navigation 48 px.

## QA (phase 3, 23/12/2026)
42. [x] `lang="fr"`, un h1 par page (contrôle sur 7 pages), landmarks ; pied du cabinet placé dans une section nommée pour ne garder qu’un `contentinfo` (celui de KYW).
43. [x] Canonical, OG, `twitter:card`, sitemap lié (`sitemap-index.xml`), JSON-LD `LegalService` (grep sur `dist/`).
48-52. [x] Aucune image de contenu ; LCP mobile bridé 920 ms (accueil) et 852 ms (matières), texte (QA-build.md) ; CLS 0 ; page la plus lourde 135 Ko, JS 60 Ko gz (`audit.mjs`) ; 60 i/s.
53-55. [x] Aucun tiret cadratin (grep) ; audit : 0 phrase répétée ; « Appeler » ou numéro et « Prendre rendez-vous » sur les pages.
56-57. [x] Aucun placeholder ; aucune photo, donc aucun crédit photo.
58. [x] Grep du § 9 : « garanti » (garantie locative, garantie décennale), « gagn » (phrase du cabinet, « peuvent faire gagner du temps et de l’argent »), « expert » (expertise), « succès » (honoraire complémentaire publié, base due) : aucun manquement retenu ; tarif de première session accompagné de ce qu’il couvre et d’un lien vers la méthode ; formulaire `mailto:` avec mise en garde ; page Mentions.
58bis-60. [x] Meta robots sur chaque page (grep vide) ; `KywFooter` partout ; 0 requête en échec sur les 7 pages.
61-63. [ ] Pas d’outil Agent : auto-notation, non indépendante (RAPPORT.md). Aucun accessoire retiré de plus : le repos est déjà immobile et il n’y a ni loader, ni GL, ni curseur.

## Révision 1
Texte fonctionnel au corps (17 px minimum) : parcelles, en-têtes de tableau, libellés, navigation (2 × 2 sous 600 px). Le barème reprend les totaux cumulés publiés. Le tableau des juridictions reste sur la seule page Le cabinet.
