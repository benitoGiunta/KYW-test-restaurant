# Helius Avocats, variante awwwards : DESIGN

## Brief
Cabinet à Namur (SRL, deux avocats) : droit administratif et droit immobilier. Publics : entreprises, administrations, particuliers. Métier : appeler, prendre rendez-vous, trouver sa matière, venir Rue Henri Lemaître 86.
Ressources réelles : textes du site du cabinet (matières, modes d'intervention, honoraires, FAQ), deux portraits, salle de réunion, photo de contact, logo. Contraintes : statique, base /helius-avocats/awwwards/, déontologie avocat v3 (rien d'inventé).
Retiré faute de source : horaires, accès, publications, dates d'inscription, déroulé chiffré du premier rendez-vous, assureur.

## Trois concepts (originalité, adéquation, faisabilité, portabilité : bas = mieux)
| Concept | Territoire | Phrase | Ancre | O | A | F | P |
|---|---|---|---|---|---|---|---|
| A. L'ombre portée | nom (Helius, le soleil) et métier (urbanisme, construction) | Chaque mot et chaque image projettent une ombre dont la direction dépend de la matière regardée. | Helius + droit de l'urbanisme et de la construction | 4 | 4 | 5 | 2 |
| B. La carte des zones | lieu et matière (aménagement du territoire) | Le site est une carte à zones légendées, chaque matière une zone. | urbanisme | 3 | 3 | 3 | 3 |
| C. La porte entrouverte | lieu du cabinet (photo) | Chaque page s'ouvre comme la double porte de la salle de réunion. | salle de réunion | 3 | 3 | 4 | 4 |

Choix : A (le nom du cabinet le porte ; test de l'échange : sans « Helius », l'idée perd son sens). C fournit le détail de la photo d'ouverture. Aucun exemple travaillé de concepts.md repris.

## Concept Card
```
Idée       : le cabinet Helius est éclairé par un seul soleil ; il déplace les ombres selon la matière regardée.
Métaphore  : l'étude d'ombre d'un projet, le cadran.
Signature  : le Cadran, six matières sur l'arc d'une journée ; viser l'une d'elles déplace le soleil et toutes les ombres (variables --sx, --sy enregistrées, tween GSAP ; phase 2).
Émotion    : clarté calme, un nom net et son ombre.
Verbe      : tourner, comme une ombre autour de son objet (rotation lente, jamais de rebond).
Capture    : « Helius » en très grand avec son ombre, la porte entrouverte à droite.
Ancre      : Helius (soleil) ; droit de l'urbanisme, de l'environnement et de la construction.
Théâtre    : loader non (public pressé, rien à charger) ; GL non (les ombres sont du CSS, net et accessible).
```

## Palette (rôle, hex, référence réelle)
- ground #EDF0EF : mur de briques peintes des portraits
- ink #1C2127 et curtain #292929 : anthracite du logo
- accent #3D5C75 (ombres et focus) : bleu ardoise du logo, assombri pour l'AA
- sun #E5A63A (surface seulement : soleil, soulignement) : laiton du miroir et bois du meuble
- muted #47525C, line #BCC6C9
Aucun des défauts interdits (ni crème + terracotta, ni marine + or, ni serif capitales).

## Typographie
Cabinet Grotesk 800 (titres), Switzer 400/600 (texte), Fontshare, 3 woff2, 2 préchargés. Corps 17 px partout (pied KYW surchargé), interligne 1,55. Titres : interlettrage -0,02 à -0,04 em, interligne 0,95 à 1,05, text-wrap balance.

## Grille et composition
Gouttière clamp(1,25rem, 4vw, 4rem), largeur 90rem, rayon 0 (seuls les soleils sont ronds).
```
Accueil   [ Helius+ombre / sous-titre / CTA   |  porte (photo) ]   paire asymétrique
          [ titre ]  [ arc de 6 soleils sur une ligne d'horizon ]  cadran
          [ anthracite : registre des 4 modes d'intervention ]     index
          [ portrait A      |      portrait B (décalé) ]           paire décalée
          [ phrase du premier entretien + CTA ]                    statement
          [ devise | contacts | nav ] [ Helius géant + ombre ]     pied final
Matières  titre, sommaire, puis [ soleil + nom collant | texte, situations, avocats ]
Cabinet   titre, puis fiches alternées photo / texte
RDV       titre + CTA, [ adresse + photo | formulaire ], voies de règlement
Honoraires registre + aide juridique ; Mentions prose ; 404 « À l'ombre »
```
Mobile 390 : en-tête sur trois rangs (marque/Menu, téléphone, adresse), cadran en liste dont le retrait suit l'arc.

## Mouvement (phase 2, fait)
Pilote unique `src/motion/ombre.ts` : une variable, l'heure du soleil `a` (0 lever à gauche, 1 coucher à droite), convertie en direction d'ombre (`--sx`, `--sy`) et en position d'astre (`--a`), écrite par `gsap.ticker` sur les seuls porteurs visibles (IntersectionObserver : `.ombre`, `.hero__media`, `.cadre`, `.cadran-zone`, `.matiere__soleil`, `.pied__mot`). Variables enregistrées (`@property`, tokens.css).
- Intro de chaque page : le soleil tourne d'une heure plus basse jusqu'à sa place (1,6 s, ease.out) ; les ombres pivotent, le texte reste peint (h1 jamais caché : LCP).
- Signature, le Cadran : viser une matière (survol ou focus clavier) envoie le soleil à son heure ((i + 0,5) / 6) ; l'astre jaune glisse sur l'arc et se pose dans l'anneau de la matière, toutes les ombres du site tournent. L'astre ignore le pointeur et la dérive de repos, et l'heure de repos (0,25) est un centre de colonne : au repos il est toujours calé dans un anneau (révision 1). Page Matières : chaque section qui passe au milieu de l'écran donne son heure au soleil.
- Pointeur fin : le soleil suit un peu la main (± 0,04 heure), nul sur le Cadran.
- Repos : après 1,2 s sans interaction, l'heure dérive puis ralentit jusqu'à 0 en 2 s (anti-slop : intro + attente + dérive sous 5 s) ; immobile ensuite, reprise à l'interaction suivante (WCAG 2.2.2). Mesure : --sx 0,4999 → 0,3929, identique à 8 et 9,5 s.
- Transition de page : une bande anthracite inclinée balaie la page de gauche à droite (l'ombre qui tombe, 0,7 s), puis se retire vers la droite (0,75 s) ; clip-path, ease.inOut. Menu mobile : la nuit s'ouvre depuis le bouton (cercle, 0,6 s).
- Révélations : titres h2 en lignes (SplitText, masque élargi pour les accents), listes sans lien en montée ; opacité seule, jouées au focus clavier, secours à 3 s si le moteur ne démarre pas (`sans-moteur`).
- Hover (2 traitements + 1 de rôle) : CTA qui se soulève sur son ombre dans la direction de la lumière ; filet soleil sous la navigation, le sommaire, les noms ; portraits dont l'ombre passe de l'autre côté (`--k` transitionné). Tous sous `(hover: hover)`, mêmes états sur `:focus-visible`, `:active` présent.
- Sans mouvement : ni Lenis, ni intro, ni pilote ; ombres fixes à l'heure 0,25, tout visible (mesure : 0 bloc caché sur 4 pages).
- Loader : aucun (décision phase 1). GL : aucun, lignes `// GL` sans objet (aucun canvas).

## Test de généricité
Un modèle générique ferait : hero centré, trois cartes, marine et serif. Changé : nom-ombre, arc de matières à la place de cartes, registre à la place d'icônes, palette tirée des photos.

## Sur-utilisation de la skill
- [x] 1. Trois concepts, territoires distincts, notés, ancre, échange : § Trois concepts
- [x] 2. Aucun exemple travaillé : § Trois concepts
- [x] 3. Concept Card au format : § Concept Card
- [x] 4. Concept au pied, matières, rendez-vous, 404 : site.css .pied__mot, .matiere__soleil, h1.ombre (rendez-vous.astro, 404.astro)
- [x] 5. Moment signature animé : src/motion/ombre.ts (heure du soleil, viserHeure), Cadran.astro (.cadran__astre), site.css .cadran__astre ; mesure : survol de la 5e matière, --a = 0,75 sur .cadran-zone (.logs/helius-avocats-awwwards-mesure-a.log)
- [x] 6. Palette par rôles et références : tokens.css
- [x] 7. Aucun défaut à éviter : § Palette
- [x] 8. Test de généricité : § Test
- [x] 9. Sélection, focus dans l'accent, favicon, OG, pied final, 404 : site.css ::selection et :focus-visible, public/favicon.svg, public/og.png, .pied, 404.astro
- [x] 10. Polices : public/fonts (3 woff2)
- [x] 11. Échelle fluide unique : tokens.css --t-*
- [x] 12. Display réglé : site.css h1,h2,h3 et .hero__mot
- [x] 13. Corps et UI à 17 px : tokens.css --t-body/--t-s/--t-xs
- [x] 14. Typographie française : site.ts (apostrophes courbes, insécables téléphone et « 21 % »)
- [x] 15. Grille et lignes fortes : .wrap, .cadran (horizon), .pied
- [x] 16. Une famille de section par page : § Grille
- [x] 17. Hero en 3 s : mesure 1440x900 CTA bas 848, 1280x720 680, 1024x768 756, 390x844 537
- [x] 18. Mobile 390 recomposé : capture 390, scrollWidth = 390 et 320 = 320
- [x] 19. Menu mobile : `<dialog>` modal plein écran (390x844 mesuré), `aria-expanded` (setup.ts:57, 62), Tab bouclé (setup.ts:67), Échap natif, focus rendu au bouton ; mesure : 0 focus hors du menu sur 18 Tab/Maj+Tab
- [x] 20. Engine de la skill, adaptateur `engine/astro.ts` ; `transition:persist` sur `#curtain` (Base.astro:56), `transition:animate="none"` sur `<html>` (Base.astro:24) ; pas de `#gl` ni de `#cursor` (sans objet)
- [x] 21. Une horloge : grep sans listener scroll ni rAF maison (seuls ceux du moteur : rafraîchissement unique, défilement natif en mouvement réduit) ; pilote sur `gsap.ticker` (ombre.ts:80)
- [x] 22. Code de page dans `onPage()` avec nettoyage : setup.ts (menu, formulaire), ombre.ts (observateur, écouteurs du Cadran, ScrollTriggers dans le contexte)
- [x] 23. Aucune CSS `transform` sur élément GSAP : rideau et menu en clip-path, révélations y/opacité sur des blocs sans transform, ombres en `translate` piloté par variables (jamais tweené par GSAP)
- [x] 24. Module pilote avec `startIdle` (ombre.ts:62) et pointeur (ombre.ts:92)
- [x] 25. Loader : aucun, décision écrite (Concept Card, Théâtre)
- [x] 26. Transition du concept ≤ 1 s par sens : 0,7 s et 0,75 s (setup.ts:15, 17)
- [x] 27. Intro : rotation du soleil sur chaque page, premier frame = nom peint avec son ombre longue ; h1 à opacité 1 dès le chargement (mesure)
- [x] 28. Épinglages : aucun pin ; seule l'en-tête des matières est `sticky` CSS
- [x] 29. Repli statique dessiné : ombres des jetons (heure 0,25), `.sans-moteur`, `html:not(.motion)` sans opacité 0
- [x] 30. Copies décoratives : `::before { content: attr(data-t) / '' }` (aucun texte dupliqué dans le DOM), `.pied__mot` `aria-hidden`, astre `aria-hidden`
- [x] 31. Une famille d'easing (`ease.out`, `ease.inOut`, `ease.soft` ; CSS `--ease-ui`), durées 0,6 à 1,6 s, stagger 80 ms des lignes (reveal.ts)
- [x] 32. Un traitement par rôle, 3 au total : soulèvement sur l'ombre (CTA), filet soleil (nav, sommaire, noms, Cadran), ombre qui change de côté (portraits)
- [x] 33. Hover sous `(hover: hover)` (11 blocs dans site.css), mêmes états sur `:focus-visible`, visibles en mouvement réduit (transitions raccourcies seulement)
- [x] 34. Liens texte soulignés au repos (`.lien`, `.prose a`, sommaire)
- [x] 35. `hover.noHoverChange` vide (QA-build.md, « Survol sans changement » : 0)
- [x] 36. Repos : dérive 5 s au plus puis immobile (mesure ci-dessus) ; `idleAt` à lire en phase 3
- [x] 37. Curseur natif visible (aucun follower) ; rien ne dépend du survol au toucher (Cadran = liens directs, matières pilotées au défilement)
- [x] 38. Aucun blur animé ; ombres d'images en `translate` de calque, pas de `box-shadow` au défilement ; aucun `will-change` permanent
- [x] 39. Réduit : ni Lenis (mesure `lenis false`), ni GL, ni scrub, ni loader, 0 bloc caché ; `reduced.moving` à lire en phase 3
- [x] 40. GL sans objet, décision écrite (Concept Card) ; aucun canvas
- [x] 41. Sans objet (pas de GL)
- [x] 44. Lien d'évitement en premier (mesure : 1er Tab = « Aller au contenu »), focus 3 px dans l'accent, soleil sur fond anthracite
- [x] 45. Contraste AA : 0 violation axe sérieuse (QA-build.md), planches lues
- [x] 46. Texte réel, aucun canvas
- [x] 47. Cibles : liens isolés ≥ 44 px (nav, pied, faits, sommaire, Menu), boutons 48 px

## Phase 3 : QA
- [x] 49 à 52. LCP, CLS, poids, FPS : RAPPORT.md § Mesures
- [x] 53, 54, 56, 58. 0 tiret, 0 FAIL d'audit, meta robots partout, contrôle métier 0 ALERTE (.logs/helius-avocats-awwwards-{audit,metier}.log)
- [ ] 61 à 63. Passes jury non lancées (RAPPORT.md § Scores jury)
