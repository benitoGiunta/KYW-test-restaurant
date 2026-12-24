# Cabinet Humblet, variante awwwards

## Brief
- Sujet : cabinet d'avocats à Saint-Servais (Namur), bureau secondaire à Bois-de-Villers ; deux avocats, une juriste.
- Publics : particuliers (famille, dettes, pénal, accident), entreprises, personne pressée par une audience, confrère ou notaire qui oriente.
- Métier : appeler, prendre rendez-vous (secrétariat ou agenda Meetlaw par lieu), trouver sa matière, venir (parking derrière le Hall Octave Henry).
- Ressources : photos originales noir et blanc (Olivier Gilgean, Sophie Lex), logo BH noir et or, honoraires et frais publiés, sous-matières. Aucun texte de matière.
- Contraintes : statique, `base`, déontologie avocat v1, aucun contenu inventé.

## Concepts (originalité, adéquation, faisabilité de 1 à 5 ; portabilité : bas = mieux)
| Concept | Territoire | Orig. | Adéq. | Faisa. | Port. |
|---|---|---|---|---|---|
| A. La quatrième chaise : la photo d'équipe montre trois personnes sur trois chaises blanches, la suivante est pour vous. Ancre : cette photo. | métaphore du travail (écouter) | 5 | 5 | 5 | 1 |
| B. Deux portes : tout se lit entre la rue de Gembloux et la rue Fernand Louis. Ancre : les deux adresses et agendas. | lieu | 3 | 3 | 4 | 2 |
| C. La double serrure : la ferrure de porte en deux moitiés, parler puis négocier. Ancre : photo de porte (lieu non précisé). | système formel | 3 | 2 | 3 | 3 |

Choix : A, la seule phrase qui tombe si on change de cabinet (test de l'échange). De B reste le choix « Choisissez votre chaise » par lieu. Exemples travaillés de la skill écartés. Territoires des frères avocats (plan de bornage, rôle d'audience, fil matière vers avocat) évités.

## Concept Card
Idée : le cabinet montre trois chaises occupées, la quatrième attend le visiteur.
Métaphore : s'asseoir en face, à la même table.
Signature (et recette) : les trois chaises de la photo, nommées une à une, puis la chaise au trait d'or qui se dessine (motion.md, line draw sur `[data-trait]`, `pathLength=1`) ; au survol d'un nom, les deux autres places s'assombrissent.
Émotion (3 premières secondes) : des personnes, pas une institution ; on peut s'asseoir.
Verbe : prendre place (les éléments descendent et se posent, `ease.spring` bref).
Capture : « Prenez place. » au-dessus des trois chaises.
Ancre : la photo d'équipe aux chaises du cabinet.
Théâtre : loader non (personne pressée, photo = LCP) ; GL non (photographie nette, rien à déformer).

## Système
- Palette : `ground` #e9e9e6 (mur mouluré des photos), `ink` #0d121a (noir du logo), `muted` #4a4d52, `line` #b9b9b4, `accent` #735610 (or du logo assombri pour AA sur clair), `or` #d3af53 (or du logo, sur noir), `curtain` = ink. Noir et or justifiés : couleurs du logo ; ni serif ni capitales espacées, ni bleu marine.
- Typo : Hanken Grotesk variable seule (1 fichier, préchargé) ; 800 pour le display, 400 corps (17 à 19 px), 700 titres ; `tabular-nums` pour heures et montants.
- Grille 12 colonnes, lignes fortes aux colonnes 1 et 7 ; rayon 0 ; cadre à double filet « moulure » réservé aux lieux et au taux.
- Humeurs d'espacement : héros serré, sections amples (`.section`), sections serrées (`.section--serre`), bloc noir final.

## Mouvement (phase 2)
- Famille `ease.out|inOut|soft|spring` de l'engine ; durées du tableau Timing.
- Rôles de hover (3) : CTA `.bouton` se soulève puis se pose ; matières et noms en inversion ou or ; liens texte et nav en filet épaissi.
- Repos : immobilité décidée (site sobre, public sous stress) ; la vie vient des chaises au survol. `startIdle()` du pilote est l'entrée de repos, volontairement vide.
- Réalisé (phase 2) : pilote `src/motion/chaises.ts` (variable : la place choisie 0 à 3, par pointeur sur la photo ou survol / focus d'un nom ; voiles des deux autres places, nom souligné en or, clic sur la photo ouvre la fiche) ; `data-pose` (titres mot à mot et blocs descendent et se posent) ; chaises au trait dessinées puis posées (`ease.spring`) ; rideau noir qui descend avec la chaise d'or qui s'y dessine (`setup.ts`) ; menu téléphone plein écran avec la chaise.

## Composition
```
Accueil   [PRENEZ PLACE. (1-7)][texte + CTA (8-12)]
          [ photo pleine largeur : 3 chaises ]
          [   nom      nom      nom        ]
          [ registre des matières (index 6/6) ]
          [ texte (1-5) | photo de réunion (7-12) ]
          [ deux cadres : Saint-Servais | Bois-de-Villers ]
          [ NOIR : chaise au trait (2-4) | La quatrième chaise (6-12) ]
          [ pied : adresses, puis « Prenez place. » en or ]
Matières  titre + ancres ; paires titre (1-5) | situations (7-12)
Cabinet   portraits alternés gauche / droite + CV ; photo de bureau
RDV       titre + CTA ; 2 lieux ; horaires | formulaire mailto
Honoraires cadre du taux | trois méthodes ; barème en tableau
404       « Cette chaise est vide. » + chaise au trait
```
Mobile 390 : bande `scroll-snap` d'une chaise par écran, la quatrième carte (noire, chaise au trait, « Votre place ») au bout ; type re-réglé.

Test de généricité : un modèle générique poserait un héros plein écran sombre et trois cartes de matières ; ici titre court, photo réelle découpée par personne, registre de matières.

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé : § Concepts.
3. [x] Concept Card au format, verbe compris.
4. [x] Concept au pied (`layouts/Base.astro` `.pied__mot`, `.appel`), matières (`pages/matieres.astro`, h1), rendez-vous (`pages/rendez-vous.astro`, « Choisissez votre chaise »), 404 (`pages/404.astro`).
5. [x] Signature et recette : `components/Chaise.astro` (`data-trait`), `pages/index.astro` `.chaises` (état statique ; animation en phase 2).
6. [x] Palette 4 à 7 rôles : `styles/tokens.css`.
7. [x] Aucun « default to avoid » : pas de héros centré, pas de trois cartes, pas de crème et terracotta, pas d'eyebrow.
8. [x] Test de généricité : ci-dessus.
9. [x] Sélection or (`site.css` `::selection`), focus accent, favicon à l'identité, OG composée (`public/og.jpg`), pied composé, 404 dans le concept.
10. [x] Police : `public/fonts/hanken-100_900-normal.woff2`.
11. [x] Échelle fluide `--t-mega`…`--t-xs` : `tokens.css`.
12. [x] Display : 800, -0,035em, interligne 0,95, `balance` ; gouttière mesurée (aucun `left` < 15 px).
13. [x] Corps ≥ 17 px, mesure ≤ 62ch ; UI ≥ 13 px.
14. [x] Typographie française : apostrophes ’, « », insécables sur les montants du cadre, aucun tiret long (grep sur `dist/`).
15. [x] Grille 12 colonnes : `site.css`.
16. [x] Une famille de section au plus une fois par page : wireframe.
17. [x] Héros en 3 s à 1440×900 : h1 108-399, CTA 347-399, photo dès 439 ; 1280×720 et 1024×768 : CTA à 339 px.
18. [x] Mobile 390 recomposé : bande `.chaises__bande`, CTA à 436-488 px, aucun débordement sur les 7 pages.
19. [x] Menu mobile accessible : `src/motion/menu.ts` (aria-expanded, panneau 390×844, focus sur « Matières », Tab ×6 sans sortie, Échap ferme et rend le focus au bouton ; contrôle Playwright du 24/12).
20. [x] Engine verbatim (`src/engine/`), adaptateur `astro.ts`, `transition:persist` sur `#curtain` (`Base.astro`), `transition:animate="none"` sur `<html>` ; pas de `#gl` ni `#cursor` (ni GL ni suiveur).
21. [x] Une horloge : aucun `addEventListener('scroll')` ni `requestAnimationFrame` dans `src/motion/` (grep) ; ScrollTrigger et IntersectionObserver seulement.
22. [x] Code de page dans `onPage()` avec nettoyage : `chaises.ts` (écouteurs, observateur), `menu.ts` (écouteurs, fermeture).
23. [x] Aucune CSS `transform` sur un élément animé par GSAP : noms (`a`, pas le `li` qui porte `translate`), mots de SplitText, chaises (`svg` sans transform CSS), panneau du rideau, panneau du menu.
24. [x] Module pilote avec `startIdle` (immobilité écrite) et pointeur : `chaises.ts` `pilotePlaces`.
25. [x] Loader : aucun (décision de la Concept Card, personne pressée, photo = LCP) ; pas de composant ni de `role="status"`.
26. [x] Transition du concept : sortie 0,8 s (panneau 0,6 s + tracé), entrée 0,75 s ; mesuré : rideau retiré 1,58 s après le clic, permutation à 0,87 s.
27. [x] Intro `data-intro` : h1 de chaque page mot à mot, noms de l'accueil posés un à un (0,35 s, stagger 80 ms), chaise de la 404 ; photo peinte au premier rendu (`fetchpriority="high"`, sans reveal).
28. [x] Épinglages : aucun (sans objet).
29. [x] Repli statique : en mouvement réduit, aucun `.motion`, 0 texte caché sur 7 pages, chaises entières (aucun pointillé), voiles du survol toujours actifs.
30. [x] Copies décoratives : `pied__mot` `aria-hidden` ; aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.out|inOut|spring` ; en CSS `--ease-out`, `--ease-pose`), staggers 50 à 80 ms.
32. [x] Traitements par rôle (3) : CTA se soulève et se pose au clic ; registre et noms en inversion / or ; liens texte et nav en filet épaissi.
33. [x] Hover sous `@media (hover: hover)`, même état sur `:focus-visible` (`site.css`), visible en réduit (transitions à 0,01 ms).
34. [x] Liens texte soulignés au repos (`a { text-decoration }` par défaut).
35. [x] Survols : en-tête corrigé ; accueil `report.json` : 0 « none » (3 « color » : noms soulignés, marque soulignée, numéro inversé en aplat).
36. [x] Immobilité écrite (§ Mouvement) ; `idleMotion` attendu false.
37. [x] Curseur natif visible ; survol de la photo réservé au pointeur fin (`isTouch`), au téléphone la bande ne dépend d'aucun survol.
38. [x] Pas de blur animé ni de `box-shadow` au défilement ; aucun `will-change`.
39. [x] Réduit : ni Lenis (`lenis=false`), ni scrub, ni loader ; texte caché 0 (contrôle du 24/12) ; `reduced.*` à relire en phase 3.
40. [x] GL : sans objet, décision écrite (Concept Card).
41. [x] Sans objet (pas de GL).
44. [x] Lien d'évitement en premier (`Base.astro`), focus `--c-accent` (or `--c-or` sur noir, menu compris).
45. [x] Contraste AA : axe 0 violation sur l'accueil ; note du pied KYW assombrie (`site.css`, 404).
46. [x] Texte réel, aucun canvas.
47. [x] Cibles : « Menu », « Fermer » 44 px, liens du menu 64 px, numéro en pleine largeur 44 px, boutons 52 px.

## QA phase 3 (preuves)
42. [x] `lang="fr"`, un h1, `main`/`header`/`nav`/`footer`, listes et boutons (`Base.astro`, pages).
43. [x] Titres et descriptions par page, canonical, OG (`og.jpg` vérifiée à l'oeil), twitter:card, favicon, sitemap lié, JSON-LD LegalService (`Base.astro`).
48. [x] Images `astro:assets` (width/height, webp), hero `fetchpriority="high"`, alt.
49-50. [x] LCP mobile 1280 ms, CLS 0 (`.shots/home/report.json`).
51-52. [x] Page la plus lourde 282 Ko, JS 61 Ko gz (`audit.txt`) ; settledMs 2343, 60 FPS bureau et mobile.
53-56. [x] Aucun tiret long dans le HTML (grep vide) ; `audit.txt` 0 FAIL ; aucun placeholder.
57. [x] Crédit photos au pied.
58. [x] Grep déontologie : seules occurrences publiées par le cabinet (« expert » judiciaire des débours, « prime de réussite », TVA 21 %) et encodages d'URL ; mise en garde sur le formulaire ; page Mentions.
59-60. [x] Meta robots partout, pied KYW, 0 requête échouée.
61-63. [ ] Critique indépendant indisponible (pas d'outil Agent) : auto-notation, voir RAPPORT.md.
Accessoire retiré : le second « Prenez place. » géant du pied (répétait le titre du héros).
