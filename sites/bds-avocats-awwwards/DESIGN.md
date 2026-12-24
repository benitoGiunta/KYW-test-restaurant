# BDS Avocats, variante awwwards : DESIGN

## Brief
- Sujet : association d'avocats, 776 chaussée de Dinant à Namur, cabinet secondaire à Embourg ; huit avocats.
- Publics : particuliers (famille, responsabilité, roulage), entreprises et indépendants (insolvabilité, contrats), personne pressée, confrère ou notaire.
- Métier : appeler, prendre rendez-vous, trouver qui suit sa matière, venir au cabinet.
- Ressources : 8 portraits au même endroit (eau et paroi rocheuse), 1 photo d'équipe, dessin de façade au lavis, logo, noms de matières, priorités, honoraires complets, une publication.
- Contraintes : statique, base `/bds-avocats/awwwards/`, déontologie avocat v1. Aucun texte de matière, horaire, langue ni accès publié : sections absentes.

## Concepts
| | A. La même rive | B. Façade au lavis | C. Le registre de la chaussée |
|---|---|---|---|
| Territoire | lieu (les portraits partagent le même bord de l'eau) | identité visuelle du cabinet (dessin) | système formel (liste) |
| Phrase | Huit avocats, une même rive : on choisit sa question, les bonnes personnes restent en couleur | Le trait de la façade se colore matière par matière | Le site est un registre numéroté par l'adresse |
| Mise en page | ligne d'eau horizontale, portraits bord à bord | dessin en fond, lavis par section | tableau |
| Verbe | réunir | colorer | inscrire |
| Typo / palette | Erode + Switzer, brume et eau profonde | idem, bleus | grotesque seule |
| Signature | sélecteur de matière sur la bande de portraits | lavis révélé | ligne surlignée |
| Ancre | les neuf photos du client, même décor | dessin 15-contact | adresse 776 |
| Originalité, adéquation, faisabilité, portabilité | 4, 5, 5, 1 | 3, 3, 3, 2 | 2, 4, 5, 4 |

Choix : A, seul concept qui sert le parcours « trouver sa matière » avec la matière du cabinet. Test de l'échange : un autre cabinet n'a ni ces portraits ni ce décor. Détail gardé de B : le dessin dans « Venir au cabinet ».

## Concept Card
Idée : une équipe au bord de la même eau.
Métaphore : la rive, on se tient du même côté que le client.
Signature (et recette) : bande des 8 portraits ; une matière choisie laisse en couleur les avocats concernés (radios + `:has`, phase 2 : transition FLIP et ligne d'eau qui se déplace).
Émotion (3 premières secondes) : des personnes réelles, calmes, joignables.
Verbe : réunir.
Capture : le titre posé au-dessus de la photo d'équipe en pleine largeur.
Ancre : les photos du cabinet, prises dans le même décor.
Théâtre : loader non (personne pressée) ; GL non (les photos se suffisent).

## Système
- Palette : ground #EDF0EE (ciel de brume des photos), ink #122126 (logo noir), muted #43565B, line #B7C4C2, accent #A8341F (rouge du lavis de la façade), curtain #17343A (eau profonde des portraits).
- Typo : Erode 400/500 (titres, fontshare), Switzer 400/600 (texte). Échelle `--t-mega` à `--t-xs`, corps 17 à 19 px.
- Grille 12 colonnes, deux lignes fortes (colonne 1 et colonne 7), rayon 0, filet double « rive » (`.rive`) sous chaque titre de page.
- Mouvement prévu (phase 2) : ease.inOut, verbe « réunir » (les éléments se rejoignent sur une ligne) ; hover : CTA remplissage, nav soulignement qui monte, portraits retour à la couleur ; repos : immobile (public en situation de stress).
- Composition : accueil = poster, média plein cadre, filmstrip-sélecteur, statement + liste, paire, pied ; matières = index puis registre ; cabinet = paires alternées ; honoraires = données ; rendez-vous = numéro géant + formulaire.
- Généricité : la grille d'icônes et le portrait en carte sont écartés au profit de la bande continue et du sélecteur.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts notés : § Concepts. 2. [x] Aucun exemple travaillé de concepts.md. 3. [x] Concept Card. 4. [x] Pied (`layouts/Base.astro` « de ce côté de l'eau »), matières (vignettes), rendez-vous, 404 (`pages/404.astro` « autre rive »). 5. [x] `components/QuiSurLaRive.astro`. 6. [x] `styles/tokens.css`. 7. [x] Ni crème et terracotta, ni marine et or, ni capitales espacées, ni 01/02/03. 8. [x] § Système. 9. [~] sélection, focus accent, favicon, OG (`public/og.jpg`), pied, 404 faits ; à vérifier en navigateur.
10. [x] 4 woff2, 2 préchargés. 11. [x] tokens.css. 12. [x] site.css h1 à h3. 13. [x] corps ≥ 17 px. 14. [~] insécables à contrôler en phase 3 pour les montants (`white-space` tabulaire).
15. [x] `.grid`, `.col-a/.col-b`. 16. [x] plan ci-dessus. 17. [x] h1, CTA et téléphone au premier écran (mesure 1440, 1280, 1024, 390). 18. [x] bande en `scroll-snap` sous 900 px, lignes empilées, sans débordement à 390.

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : `src/motion/setup.ts:31-79` (`aria-expanded`, panneau plein écran `site.css` `html.js.menu-ouvert`, Tab piégé, Échap, focus rendu). Mesure 390 : ouvert `aria-expanded=true`, focus sur « Matières », hauteur 844 ; Échap : `false`, focus sur `.menu-btn`.
20. [x] Engine copié, `src/engine/astro.ts`, `transition:persist="curtain"` (`layouts/Base.astro:56`), `transition:animate="none"` (`Base.astro:25`). Pas de `#gl` ni de `#cursor` (ni GL ni curseur suiveur : décision).
21. [x] Une horloge : `rive.ts` écrit par `gsap.ticker` ; grep `addEventListener('scroll')|requestAnimationFrame|setInterval` hors engine : 0.
22. [x] Code de page dans `onPage()` avec nettoyage : `rive.ts:37` et `:124`, `setup.ts:21`, `:32` et `:72`.
23. [x] Aucune CSS `transform` sur élément GSAP (`.curtain__panel`, `.rive`, `.panorama img`, `.bande li`, `.bande li > a`).
24. [x] Module pilote `src/motion/rive.ts` : variable = matière choisie ou survolée (`data-vue`), `startIdle()`, influence du pointeur (la ligne penche vers la personne survolée), appelé une fois par `setup.ts`.
25. [x] Loader : non (personne pressée), aucun composant ni `role="status"` de loader.
26. [x] Transition du concept (eau profonde qui monte avec sa ligne de rive) : 0,75 s puis 0,85 s (`setup.ts:8-17`).
27. [x] Intro `data-intro` sur chaque h1 (lignes SplitText) et chapo ; photo d'équipe qui se pose (`scale` 1,06 vers 1, `.panorama { overflow: clip }`) ; ligne de rive tracée sous l'en-tête des pages intérieures.
28. [x] Aucun épinglage ni scrub (sans objet).
29. [x] Repli statique : sans JS, sélecteur en CSS seul (`:has`) ; en réduit, ni lift ni aperçu, contenu visible (mesure : 0 élément texte caché, ni `.motion` ni Lenis).
30. [x] Aucune copie décorative de texte.
31. [x] Une famille d'easing (`ease.inOut` pour la rive, `ease.out` entrées, `ease.soft` pointeur) ; stagger 45 ms (lift, filtres) et 60 ms (entrée des portraits).
32. [x] Trois traitements dans le verbe : l'eau monte dans les boutons, la ligne rejoint le mot (nav, liens texte, matières : filet rouge sous l'étiquette), la couleur revient (portraits, vignettes).
33. [x] `:hover` sous `@media (hover: hover)` et même état sur `:focus-visible` (`site.css` § Phase 2) ; `:active` sur boutons, nav, étiquettes de matière.
34. [x] Liens texte soulignés au repos (`:where(main, .pied) a:not([class])`).
35. [x] `hover.noHoverChange` vide, `colorOnly` sur le téléphone d’en-tête lu : filet de 2 px au survol (`.shots/home/report.json`, `site.css` § survol).
36. [x] Immobilité décidée et écrite (§ Système : public en situation de stress) ; `startIdle()` pose l'état de repos.
37. [x] Curseur natif ; au toucher, choisir une matière fait défiler la bande jusqu'à la première personne concernée (mesure 390 : `scrollLeft` 147 pour « Droit pénal »), aucun aperçu au survol.
38. [x] Pas de blur animé, pas de `box-shadow` au scroll (seulement au survol d'une étiquette), pas de `will-change`.
39. [x] Réduit : pas de Lenis, pas de loader ni de scrub, transitions CSS ramenées à 0,01 ms (`engine.css:104`).
40. [x] GL : sans objet, décision écrite (Concept Card « GL non »).
41. [x] Sans objet.
44. [x] Lien d'évitement en premier (`Base.astro:55`), anneau de focus accent (`site.css:13`), clair sur l'eau (`.eau :focus-visible`).
45. [x] axe 0 violation sérieuse ; mention du pied passée à #56656a (`site.css`, fin de fichier).
46. [x] Tout le texte est du HTML.
47. [x] Étiquettes 44 px, « Prendre rendez-vous » et « Appeler » 44 px (`.btn`, `.head-tel`).

Signature (phase 2) : choisir une matière fait remonter sur la rive les avocats qui la citent (les autres s'écartent de 12 px et passent en gris, 45 ms de décalage), la ligne d'eau se resserre de la première à la dernière personne concernée ; au survol d'une étiquette (pointeur fin), la rive montre l'aperçu, rendu au choix courant en sortie.

## Sur-utilisation de la skill (phase 3)
42. [x] `lang="fr"`, un h1, landmarks, listes (`Base.astro`, audit 0 FAIL). 43. [x] Titres, descriptions, canonical, OG, favicon, sitemap, JSON-LD `LegalService` (`Base.astro`).
48. [x] Images Astro dimensionnées, webp (audit : images 562 Ko sur la page la plus lourde). 49. [x] LCP mobile 1756 ms, élément `img`. 50. [x] CLS mobile 0 (était 0,256 : en-tête sur deux lignes avant chargement des polices). 51. [x] JS 61 Ko gz, page 703 Ko max, woff2 seulement. 52. [x] `settledMs` 2341, 60 i/s.
53. [x] Aucun tiret long (grep sur dist, vide). 54. [x] Audit : seules répétitions = matières et mandats identiques de plusieurs avocats (données). 55. [x] « Prendre rendez-vous » et « Appeler » sur l'accueil et le pied. 56. [x] Aucun placeholder. 57. [x] « Photos : BDS Avocats. » au pied.
58. [x] Grep déontologie § 9 : seuls « % » d'URL encodées et la TVA de 21 % publiée ; robots présent partout (`grep -L` vide) ; mise en garde au-dessus du bouton du formulaire ; page Mentions.
59. [x] `KywFooter` sur les 7 pages. 60. [x] 0 requête échouée.
61. [ ] Deux passes de critique neuf : pas d'outil Agent, auto-notation (RAPPORT.md). 62. [ ] Sans critique indépendant. 63. [x] Écarts dits dans RAPPORT.md ; accessoire : aucun retiré, le site n'a ni loader, ni GL, ni curseur.

## Hypothèses et écarts
- Nom écrit « BDS Avocats » (le site du cabinet sépare les deux mots par un tiret demi-cadratin, interdit ici).
- « Huit avocats » : huit fiches ; la photo d'équipe montre neuf personnes, aucune n'est nommée sur cette photo.
- Base KYN (Damien Philippot, rue Henri Lecocq) différente du site : le site fait foi ; seul le BCE de la base figure aux mentions.
- Non repris : « consultation gratuite » (non confirmée), « expertise », comptes bancaires, renvoi à l'article 459 (référence douteuse).
- Barreau de J.-L. David et V. Thirion non précisé : non affiché.

## Révision 1 (avocat, 2026-12-24)

Remplace ce qui précède sur quatre points : titre d'accueil factuel « Huit avocats à Namur. » et pied « Parlons-en. » (la métaphore de la rive ne reste que sur la 404, aucune page ne l'expliquait) ; le filet d'eau est segmenté, un segment par avocat retenu ; une ligne `role="status"` nomme les avocats retenus ; `--t-s` passe à 17 px, `--t-xs` à 15 px, et les titres en demi-colonne suivent la largeur de la colonne.

Révision 2 : sur écrans bas (dès 901 px de large, jusqu’à 920 px de haut), le héros se resserre et le h1 suit la hauteur, pour que l’équipe tienne visages entiers au premier écran ; cadrage de la photo à 50% 45%.
