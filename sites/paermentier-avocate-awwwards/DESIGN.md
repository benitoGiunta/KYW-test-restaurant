# DESIGN : Paermentier & Comps (variante awwwards)

## Brief
- Sujet : deux avocates, place du Malpas 21 à Malonne (Namur). Six matières, réparties 5 et 1. Source : site Wix du cabinet et BCE.
- Publics : particuliers (famille, dettes, civil), personne convoquée ou entendue en matière pénale, proches d'une personne à protéger, confrère ou notaire qui oriente.
- Métier : appeler, savoir à qui l'on s'adresse, trouver sa matière, venir au cabinet.
- Ressources réelles : deux noms, années (1999, 2014), six intitulés de matières, téléphone, fax, adresse, BCE. Aucun texte de présentation, aucune photo exploitable.
- Contraintes : statique sous `base`, déontologie (aucun contenu inventé ; les textes de matières sont des informations générales de droit belge, annoncées comme telles).

## Trois concepts
| Concept | Territoire | Phrase | Règle | Verbe | Ancre | Orig. / Adéq. / Faisab. / Portab. |
|---|---|---|---|---|---|---|
| L'esperluette | nom du cabinet | Deux noms, six matières : le signe qui les joint dit à qui parler | page partagée en deux territoires, & sur la couture | relier | « Christine Paermentier & Aline Comps », fiches turquoise et prune | 4 / 5 / 5 / 2 |
| Le rôle | métier | La liste des matières est la seule structure, comme un rôle d'audience | un registre, une ligne par matière | appeler (au sens du rôle) | six intitulés | 2 / 4 / 5 / 4 |
| La place | lieu | On vient place du Malpas : la page s'organise autour d'une place | quatre bords, un centre vide | entrer | adresse | 3 / 2 / 3 / 3 |

Choisi : l'esperluette (test de l'échange : la phrase suppose deux noms, la répartition 5 et 1 et ces deux couleurs). Du « rôle » on garde un détail : le registre nominatif.

## Concept Card
- Idée : deux avocates, six matières, une seule question : à qui est-ce que je parle ?
- Métaphore : l'esperluette comme charnière entre deux territoires.
- Signature (et recette) : l'esperluette posée sur la couture du duo ; en phase 2, les deux pans s'ouvrent depuis la couture (clip-path) et le & se trace/pivote au défilement (motion.md : Scroll-scrubbed timeline, Button fill from the pointer's side pour les lignes du registre).
- Émotion (3 premières secondes) : clarté, « je sais qui appeler ».
- Verbe : relier.
- Capture : le duo turquoise 7 colonnes et prune 5 colonnes, & à cheval.
- Ancre : les deux fiches turquoise et prune du site actuel et leur esperluette.
- Théâtre : loader non (personne pressée, rien à charger) ; GL non (la signature est typographique).

## Système
- Palette : `ground` #eaefee (gris de pierre), `ink` #2a2030 (prune assombrie), `muted` #574d5f, `line` rgb(42 32 48 / 0.24), `accent` #41bbbf (turquoise du site, en aplat seulement, texte encre dessus), `curtain` #544a59 (prune du site). Références : les deux fiches du site actuel.
- Typo : Boska (400, italique pour le &) en titres ; Switzer (400, 600) en texte et interface. Échelle fluide `--t-mega` à `--t-xs`, corps 17 à 19 px.
- Grille 12 colonnes (6 au téléphone), lignes fortes : gouttière gauche, couture 7/12. Rayon 0.
- Mouvement (phase 2, fait) : easing `out`, `inOut`, `soft` de l'engine (une famille expo/power3), 0,3 à 1,3 s. Hovers : boutons et lignes du registre (remplissage depuis le côté du pointeur, prune ou teinte de l'avocate), navigation et grand numéro (trait tiré), liens dans le texte (soulignés au repos, bande au survol). Repos : l'esperluette seule respire une fois à l'arrivée (± 1,5 degré, moins de 5 s), puis ne suit plus que le pointeur (± 5 degrés) et le défilement ; décision révisée en phase 2 (le signe de liaison vit, le texte reste immobile pour un public sous tension).
- Composition (familles) :
```
Accueil : [titre / CTA] [duo 7|5 avec &] [registre] [numéro en affiche] [pied : les deux noms]
Matières : [titre] [paires : intitulé | texte + nom] [numéro]
Avocates : [titre] [fiche turquoise, noms à gauche] [fiche prune, inversée] [numéro]
Rendez-vous : [titre] [numéro] [venir] [honoraires]
390 px : titre, CTA pleine largeur, pan turquoise, &, pan prune, registre en deux lignes.
```
- Généricité : hero « grand titre + photo » remplacé par le duo nominatif ; cartes de matières remplacées par le registre nominatif.

## Sur-utilisation de la skill (phase 1)
- [x] 1. Trois concepts, trois territoires, notés, ancre, test : § Trois concepts.
- [x] 2. Aucun exemple travaillé de concepts.md : § Trois concepts.
- [x] 3. Concept Card au format, verbe compris : § Concept Card.
- [x] 4. Concept au pied (`layouts/Base.astro` .pied__noms), matières (`pages/matieres.astro`), rendez-vous (`components/Appel.astro`), 404 (`pages/404.astro`, registre).
- [x] 5. Un moment signature : `pages/index.astro` .duo__amp ; recette prévue en phase 2.
- [x] 6. Palette 6 rôles : `styles/tokens.css`.
- [x] 7. Aucun défaut à éviter (ni crème/terracotta, ni marine/or, pas d'eyebrow, pas de 01/02) : `styles/tokens.css`, planche de contrôle.
- [x] 8. Test de généricité : § Système.
- [x] 9. Détails : sélection et focus (`base.css`), favicon, OG refaite en phase 3 (`public/og.png`, esperluette entière), pied, 404.
- [x] 10. Polices : 4 fichiers, 2 préchargées (`Base.astro`).
- [x] 11. Échelle fluide unique : `tokens.css`.
- [x] 12. Display réglé : `base.css` (.display, text-wrap balance).
- [x] 13. Corps et UI : `tokens.css` --t-body, boutons 52 px.
- [x] 14. Typographie française : apostrophes courbes, « : » ; insécables à contrôler en phase 3.
- [x] 15. Grille et lignes fortes : `base.css` (.duo, .tete) ; cadre quatre coins écarté (la couture joue ce rôle).
- [x] 16. Une famille de section au plus une fois par page : § Composition.
- [x] 17. Hero en 3 s : mesure 1280x720, CTA bas à 333 px.
- [x] 18. Mobile 390 recomposé : `base.css` @media, débordement 0 sur 6 pages.

## Sur-utilisation de la skill (phase 2)
- [x] 19. Menu mobile accessible : `src/motion/menu.ts` (aria-expanded, panneau plein écran `motion.css` § Menu, Tab bouclé sur bouton + liens, Échap rend le focus au bouton) ; test Playwright 390 : `menu true | tab … > Fermer > Matières`, après Échap `false menu-btn`.
- [x] 20. Engine verbatim (`src/engine/*`), `astro.ts`, `transition:persist="curtain"` sur `#curtain` (`Base.astro`), `transition:animate="none"` sur `<html>` ; pas de `#gl` ni `#cursor` (aucun GL, pas de suiveur).
- [x] 21. Une horloge : `grep -rn "addEventListener('scroll'\|requestAnimationFrame" src` hors `src/engine/` = 0 ; idle et pilote sur `gsap.ticker` (`idle.ts`, `esperluette.ts`).
- [x] 22. Code de page dans `onPage()` avec nettoyage : `esperluette.ts`, `remplir.ts`, `menu.ts` (retours de nettoyage).
- [x] 23. Aucune CSS `transform` sur élément GSAP : GSAP n'écrit que `--joint` (`.duo`), `--fr/--fx/--fy` (boutons, registre) et les pans du rideau (`.couture__g/d`, `.couture__signe`, sans règle transform) ; le seul `transform` CSS est `.skip-link`.
- [x] 24. Module pilote `src/motion/esperluette.ts` : progression du duo (ScrollTrigger), pointeur (`idle.x/y`), `startIdle()` (`idle.ts`) appelé depuis `setup.ts`.
- [x] 25. Loader : non (décision Concept Card), aucun `#loader` ni `role="status"`.
- [x] 26. Transition du concept `src/motion/couture.ts` : les pans turquoise et prune se ferment sur la couture 7/12 (0,75 s + signe 0,45 s à 0,35 s = 0,8 s), puis s'écartent (0,9 s) ; réduit : fondu engine 0,2 s sur les pans réunis.
- [x] 27. Intro : `h1[data-intro]` (SplitText lignes) + `--joint` 0 → 1 en 1,3 s dans la timeline d'intro (`esperluette.ts`) ; mesure : `--joint` = 1 à 2,2 s.
- [x] 28. Épinglages : aucun (le duo pivote sans pin).
- [x] 29. Repli statique : `--joint: 1` hors `.motion` (`motion.css`), capture `.shots/p2/accueil-reduit.png` (pans réunis, & posé).
- [x] 30. Copies décoratives : les & du duo et du rideau sont `aria-hidden`, aucun titre dupliqué.
- [x] 31. Easing `ease.out/inOut/soft` seulement ; durées du tableau Timing ; stagger des reveals de l'engine.
- [x] 32. Trois traitements dans le verbe « relier » : remplissage depuis le pointeur (`.btn`, `.registre a`), trait tiré (nav, marque, numéro), soulignement qui monte (liens texte).
- [x] 33. Hover sous `@media (hover: hover)`, même état sur `:focus-visible` (CSS et `remplir.ts`), états CSS hors `.motion` (`motion.css`).
- [x] 34. Liens texte soulignés au repos : `motion.css` § Rôle 3 (trait 1 px permanent).
- [x] 35. `hover.noHoverChange` = [] et `colorOnly` = [] sur l'accueil (`.shots/home/report.json`) ; lien de la page courante épaissi au survol (`motion.css`).
- [x] 36. Repos : esperluette sur `gsap.ticker`, en pause hors écran (onToggle) ; mesure `--rot` 8,07 puis 7,34 sans action ; `idleAt` à lire en phase 3.
- [x] 37. Curseur natif conservé, aucun suiveur ; au toucher, `:active` remplit, rien ne dépend du survol.
- [x] 38. Aucun blur animé, aucun box-shadow, pas de `will-change`.
- [x] 39. Réduit : pas de Lenis (engine), pas de scrub ni d'intro (`esperluette.ts` sort), pas de loader ; mesure : 0 élément caché, `--joint` 1.
- [x] 40. GL : sans objet, décision écrite (Concept Card) ; aucune ligne GL.
- [x] 41. Sans objet (pas de GL).
- [x] 44. Lien d'évitement premier, masqué hors focus (`motion.css`, bas mesuré à -16 px) ; focus 3 px `currentColor` partout (`base.css`).
- [x] 45. axe : 0 violation sur accueil, matières, avocates, 404 après correction ; 0 à 1440 et 390.
- [x] 46. Texte réel partout, aucun canvas.
- [x] 47. Cibles : liens d'en-tête 44 px, bouton Menu 44 px, boutons 52 px, liens du pied 44 px (padding 0,6 rem), lignes du registre 64 px.

## Phase 3 : preuves (checklist 42 à 63)
- [x] 42. `lang=fr`, un h1 par page (script `.shots/qa.mjs`), axe 0 violation après passage du pied en `aside`.
- [x] 43. canonical, OG, twitter:card, sitemap lié, JSON-LD dans `layouts/Base.astro` ; audit 0 FAIL.
- [x] 48. Sans objet hors pied KYW (aucune photo). 
- [x] 49. LCP mobile 860 ms (p.tete__texte). 50. CLS 0. 51. JS 60 Ko gz, page environ 176 Ko. 52. settledMs 2356, 60 fps (rendu headless).
- [x] 53. 0 tiret long ou demi-cadratin (grep). 54 et 56. 0 lorem, TODO, « survolez ». 55. Appel et rendez-vous accessibles depuis chaque page (numéro dans l'en-tête, menu sur mobile).
- [x] 57. Aucune photo, donc aucun crédit. 58. Grep déontologique : seules occurrences `%2021` et `5020%` (URL OpenStreetMap) ; aucun formulaire ; page Mentions.
- [x] 59. Robots sur toutes les pages (grep -L vide), pied KYW avec mention. 60. 0 requête échouée sous la base.
- [ ] 61 et 62. Pas d'outil Agent ni de critique neuf : une auto-notation non indépendante.
- [ ] 63. Scores estimés sous 8 en Design, Creativity et Content (RAPPORT.md). Accessoire retiré : le flottement vertical de l'esperluette au repos.
- Repos : la page Matières reste immobile (lecture), l'accueil seul a un mouvement de repos (`idleMotion` true).

Révision 1 (24/12/2026) : le registre nominatif est retiré de l'accueil (il redisait le duo, REVUE-1 R2) ; il reste sur la 404, nom de l'avocate à la colonne 7. Les zones « [registre] » ci-dessus sont caduques.
