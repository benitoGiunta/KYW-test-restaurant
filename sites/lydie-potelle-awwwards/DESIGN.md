# Lydie Potelle, variante awwwards : « Le trait »

## Brief
Sujet : Me Lydie Potelle, avocate (SRL), Namur et Chimay. Publics : particuliers après un accident ou un sinistre, personne convoquée au tribunal de police, entreprise assurée, confrère qui oriente. Métier : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet. Ressources : textes des quatre pages de domaines, FAQ, parcours, photos réelles, deux vues de Namur, logo monogramme. Contraintes : statique, base `/lydie-potelle/awwwards/`, déontologie avocat v3, aucun contenu inventé.

## Concepts
Notes de 1 à 5 : originalité / adéquation / faisabilité / portabilité (bas = mieux).

| Concept | Territoire | Phrase | Signature | Ancre | Notes | Échange |
|---|---|---|---|---|---|---|
| Le trait | système formel (monogramme) | Les deux verticales et la panse du monogramme LP organisent chaque page | tracé au défilement (SVG, motion.md) | logo LP du cabinet | 4/4/5/2 | ne tient pas sans ce monogramme : retenu |
| La passerelle | lieu (Namur, Meuse) | On traverse de la question à la réponse | traversée horizontale au scroll | photos sur la passerelle | 3/3/4/3 | tient pour tout cabinet namurois |
| Le marquage | métier (route) | Quatre voies, une par matière | lignes de marquage qui changent de voie | circulation routière | 3/2/4/3 | réduit le cabinet à une matière |

Retenu : « Le trait », seul tiré d'un signe propre au cabinet et lisible sur les quatre matières. Détail gardé de « La passerelle » : le portrait sur la passerelle en ouverture.

## Concept Card
- Idée : le monogramme du cabinet devient la mise en page : deux traits décalés tiennent le texte, la panse du P cadre l'image.
- Métaphore : le trait qui relie, d'un fait à sa réparation.
- Signature (et recette) : les deux verticales se dessinent (scaleY, puis la panse se découpe par clip-path), recettes reveal et clip de motion.md ; phase 2.
- Émotion (3 premières secondes) : calme et net.
- Verbe : tracer.
- Capture : nom en grand entre les traits, portrait dans la panse.
- Ancre : le monogramme LP (logo du site du cabinet).
- Théâtre : loader non (personne pressée, rien à attendre) ; GL non (aucune image à déformer, le trait suffit).

## Système
- Palette : ground #f3f6f5 (ciel sur la Meuse), ink #0f2430 (ardoise), muted #3d525c, line #8fb0ac (vert d'eau du logo), accent #0a55ad (bleu de la veste), curtain #0a3f80. Aucun défaut à éviter (ni crème et terracotta, ni marine et or).
- Typo : Jost 300 (display, géométrique fin comme le logo), Source Sans 3 (texte). Deux fichiers woff2 auto-hébergés, préchargés. Échelle `--t-mega` à `--t-xs`, corps et secondaires à 17 px au moins.
- Grille 12 colonnes, lignes fortes aux colonnes 1 et 7 ou 8. Rayon : zéro, sauf la panse (bord droit arrondi des portraits).
- Espacements : serré (2 à 4 rem), ample (3 à 7 rem), bandes photo sans marge.
- Mouvement (phase 2) : easing `inOut` de l'engine, 0,45 s pour les survols. Survols : boutons (remplissage d'encre depuis la gauche), navigation (trait qui se tire), matières (trait qui s'épaissit, titre qui avance), liens (soulignement qui s'épaissit). Repos (phase 2) : presque immobile, décision (public en situation de stress) : après 6 s sans interaction, la seconde verticale visible se retrace une seule fois (1,6 s), puis plus rien jusqu'à l'interaction suivante (WCAG 2.2.2).
- Généricité : le hero centré avec grille de cartes est écarté ; matières en index réglé, portrait dans la panse, pied au nom en capitales espacées comme le logo.

## Composition
```
Accueil  [ || Nom / lead / adresse / CTA      | portrait D ]  poster asymétrique
         [ Matières : index à 4 lignes                     ]  index
         [ Titre        | consultation                     ]  statement teinté
         [ bande bleue : appeler                           ]
Matières [ || titre + sommaire ] puis [ texte 1-5 | listes 7-12 ] x4
Cabinet  [ || identité | portrait D ] [ parcours ] [ Écoute | Justice ] [ bande Meuse ]
RDV      [ || contact | deux adresses ] [ photo D | consultation, honoraires, aide ] [ formulaire ] [ citadelle ]
Mentions [ prose ]        404 [ || « Page introuvable » + matières ]
```
Mobile : une colonne, traits conservés, portrait après les CTA, en-tête non collant (nom et téléphone sur la première ligne, navigation dessous).

## Sur-utilisation de la skill
1. [x] Trois concepts, territoires, notes, ancre, échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md : tableau ci-dessus.
3. [x] Concept Card au format, verbe compris : section ci-dessus.
4. [x] Concept au pied, matières, rendez-vous, 404 : `Footer.astro` (nom espacé), `.index a::before` (site.css), `.trait` (rendez-vous.astro, 404.astro).
5. [x] Moment signature : les deux verticales se tracent (`--t1`, `--t2`, `src/motion/trait.ts`), la panse s'ouvre depuis un trait (clip-path) ; transition de page en trait qui s'élargit (`src/motion/setup.ts`).
6. [x] Palette 6 rôles, références réelles : `tokens.css`.
7. [x] Aucun défaut à éviter : `tokens.css`.
8. [x] Test de généricité : § Système.
9. [x] Détails : favicon monogramme (`public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`), OG, 404, `::selection` en accent (site.css, Finitions), anneau de focus accent (engine.css:33).
10. [x] Polices : `public/fonts/` (2 fichiers).
11. [x] Échelle fluide unique : `tokens.css`.
12. [x] Display réglé : `.display`, `.h1` (site.css).
13. [x] Corps et UI à 17 px au moins : `tokens.css`, pied KYW surchargé (mesuré 17px).
14. [x] Typographie française : apostrophes et guillemets dans `site.ts` et les pages.
15. [x] Grille et lignes fortes : `.grid`, `.cinq`, `.sept` (site.css) ; cadre quatre coins remplacé par la paire de traits.
16. [x] Une famille de section au plus une fois par page (la bande d'appel et le pied sont des composants communs).
17. [x] Hero en 3 s : nom, matières, CTA et téléphone visibles à 1440x900, 1280x720, 1024x768, 390x844, 320x640.
18. [x] Mobile 390 recomposé : captures de phase 1, aucun débordement de 320 à 1440.

Phase 2 (mouvement et interactions), preuves dans le code ; les champs de `report.json` viendront en phase 3.

19. [x] Menu mobile : sans objet, décision. Trois liens seulement, toujours visibles sous le nom et le téléphone (Header.astro) : aucun menu caché pour un public pressé ou peu à l'aise ; pas de piège de focus à gérer.
20. [x] Engine de la skill, `astro.ts` (retour arrière sans remise à zéro, `traverse`), `transition:persist` sur `#curtain` et `.fil`, `transition:animate="none"` sur `<html>` (Base.astro). Pas de `#gl` ni de `#cursor` (aucun suiveur).
21. [x] Une horloge : Lenis sur `gsap.ticker` (scroll.ts) ; le seul `addEventListener('scroll')` est le repli natif de l'engine en mouvement réduit ; aucun rAF maison hors engine.
22. [x] Code de page dans `onPage()` avec nettoyage (`trait.ts`, retour qui tue le repos) ; écouteurs globaux posés une fois au boot.
23. [x] Aucune CSS `transform` sur un élément animé par GSAP : traits par variables `--t1`/`--t2` sur des pseudo-éléments, panse par `clip-path`, pointeur par `translate` sur `picture` (GSAP n'anime que `img`).
24. [x] Module pilote `src/motion/trait.ts` : variable de lecture `--lire` (fil), pointeur (`--mx`, `--my`), `startIdle()`.
25. [x] Loader : non, décision (personne pressée) ; aucun `#loader` ni `role="status"`.
26. [x] Transition du concept : trait vertical qui s'élargit (0,3 + 0,5 s), retrait vers la droite (0,6 s), `setup.ts`.
27. [x] Intro : h1 de l'accueil peint d'emblée (LCP), traits et panse en `intro` ; h1 des autres pages `data-split="lines" data-intro`.
28. [x] Épinglages : aucun (rien d'épinglé ni de scrubbé).
29. [x] Repli statique : sans `.motion`, traits pleins (`--t1`/`--t2` à 1 par défaut), panse ouverte, fil masqué ; minuterie de secours dans Base.astro (`.motion` retirée si l'engine n'a pas démarré à 2,5 s).
30. [x] Aucune copie décorative de texte ; `.fil` et `#curtain` en `aria-hidden`.
31. [x] Une famille d'easing (`ease.inOut`, `ease.out`, `ease.soft` de l'engine), durées 0,3 à 1,4 s, stagger de l'engine (35 à 80 ms).
32. [x] Trois traitements dans le verbe « tracer » : remplissage d'encre depuis la gauche (boutons), trait qui se tire ou s'épaissit (navigation, liens, index, sigle de la marque).
33. [x] `:hover` sous `@media (hover: hover)`, même état sur `:focus-visible`, `:active` présent (site.css) ; transitions instantanées mais états visibles en mouvement réduit.
34. [x] Liens de texte soulignés au repos (`.prose a`, `.lien`).
36. [x] Repos décidé et borné (retracé unique, ci-dessus) ; `idleMotion` à lire en phase 3.
37. [x] Curseur natif seul ; le pointeur n'ajoute qu'un décalage de 0,8 % du portrait, rien ne dépend du survol au toucher.
38. [x] Aucun blur animé, aucun `box-shadow`, aucun `will-change`.
39. [x] Mouvement réduit : ni Lenis, ni scrub, ni loader ; mesure Playwright 390 réduit : 0 élément caché sur 6 pages, classe `motion` absente.
40. [x] GL : sans objet, décision écrite (Concept Card) ; lignes `// GL` absentes de l'engine.
44. [x] Lien d'évitement premier arrêt (mesuré : « Aller au contenu », focus sur `#main` après Entrée, 390 et 1440).
46. [x] Texte réel partout, SplitText sur du vrai texte, aucun canvas.
47. [x] Cibles : boutons 48 px, liens seuls 44 px (`.lien`), téléphone de l'en-tête 44 px.

Mesures phase 2 (Playwright, 1440, 390, 390 réduit) : 0 erreur console ; 0 élément caché après défilement ; `scrollWidth` = largeur ; ancre depuis l'accueil défilé (`el.click()`) : cible à 88 px (= `scroll-padding-top`) en 1440, à 0 en 390 ; retour arrière : position rendue (700) ; avance et rechargement : cible en place ; sommaire de Matières : cible en haut et focus sur la section.
