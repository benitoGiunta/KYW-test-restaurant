# Avocats Evrard, variante awwwards : DESIGN

## Brief
- Sujet : cabinet de Maître Olivier Evrard, Assesse et Namur ; droit de la circulation routière et indemnisation des victimes, plus créances (famille seulement nommée).
- Publics : personne convoquée au tribunal de police (pressée par une audience), victime ou proche, assuré en litige, entreprise avec des impayés, confrère qui oriente.
- Métier : appeler, écrire, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes des trois sites du cabinet, aucune photo du cabinet ni portrait ; Namur de nuit et deux images de circulation tirées du site.
- Contraintes : statique, base, déontologie avocat (aucun contenu inventé, aucun résultat, formulaire avec mise en garde).

## Trois concepts, trois territoires
| Concept | Territoire | Phrase | Règle | Verbe | Typo / palette | Signature | Ancre | Orig. Adéq. Fais. Port. |
|---|---|---|---|---|---|---|---|---|
| A. La ligne médiane | métier : la route | De chaque côté de la ligne : poursuivi ou victime | un marquage axial sépare deux voies | se placer | Overpass, asphalte et bleu de signalisation | le marquage qui avance avec la lecture | le cabinet défend les auteurs d'infraction et les victimes | 4 5 5 2 |
| B. Vitesse corrigée | matière : la mesure | Ce qui est mesuré se vérifie | chaque énoncé est annoté | corriger | mono, papier de procès-verbal | ratures animées | le site explique la vitesse corrigée | 4 2 3 2 |
| C. Deux portes | lieu : Mianoye et rue de Bruxelles | Assesse, Namur, même dossier | itinéraire entre deux adresses | rejoindre | serif de plaque émaillée | carte dessinée | deux cabinets | 2 3 4 4 |

Choix : A. Test de l'échange : la phrase ne tient que pour un cabinet de roulage qui défend les deux côtés. B est écarté (il faudrait des chiffres, interdits) ; C prête son détail : les deux adresses en panneaux de direction au pied.

## Concept Card
- Idée : De chaque côté de la ligne.
- Métaphore : la chaussée et son marquage axial.
- Signature (et recette) : ligne médiane en tirets entre les deux voies, tirets défilant avec la lecture (variable CSS pilotée par ScrollTrigger scrub, motion.md).
- Émotion (3 premières secondes) : je sais de quel côté je suis et qui appeler.
- Verbe : se placer.
- Capture : le hero, titre, deux voies, ligne en pointillés, téléphone.
- Ancre : défense devant le tribunal de police et indemnisation des victimes ; titre de spécialiste en droit de la circulation routière et réparation du dommage (site du cabinet).
- Théâtre : loader non (public pressé, le téléphone d'abord) ; GL non (rien à simuler).

Concept tenu : pied (panneaux de direction Assesse / Namur), matières (deux voies et voie de dépassement pour créances), rendez-vous (la borne « appeler » avant tout, parcours en bornes), 404 (sortie de route).

## Palette
| Rôle | Hex | Référence |
|---|---|---|
| ground | #eef0ee | béton clair d'accotement |
| ink, curtain | #17191c | asphalte |
| muted | #484e54 | bordure mouillée |
| line | #c3c8c5 | glissière |
| accent | #0b4f8a | bleu des panneaux d'obligation et de direction |
| mark | #f2a900 | marquage temporaire de chantier, sur asphalte seulement |

## Typographie
Une famille : Overpass variable (dérivée de la signalisation routière Highway Gothic), auto-hébergée, un fichier préchargé. Display 800, interlettrage -0,02 à -0,03 em, interligne 0,95. Corps 17 à 19 px, interligne 1,55, mesure 66 caractères.

## Grille et composition
12 colonnes (4 au téléphone). Ligne forte : l'axe central (50 %). Rayon unique 4 px (panneau).

```
Accueil      [titre pleine largeur]
             [ voie poursuivi | ligne | voie victime ]
             [image route plein cadre]
             [titre de spécialiste : statement]
             [bornes du parcours victime : séquence]
             [pied panneaux]
Matières     [sommaire] puis registre : titre à gauche, texte à droite
Cabinet      [fiche avocat asymétrique] [deux adresses] [image Namur]
Rendez-vous  [numéro géant] [voies contact | formulaire] [horaires données]
Honoraires   [statement] [trois cas]
```
Au téléphone : voies empilées, la ligne devient horizontale entre elles ; barre fixe absente, appel dans l'en-tête.

## Mouvement (phase 2)
Easing de l'engine seulement (`ease.out` entrées, `ease.inOut` rideau et menu) ; survols en `cubic-bezier(0.165, 0.84, 0.44, 1)` de motion.md (0,35 à 0,45 s).
- Module pilote `src/motion/ligne.ts` : une variable, la distance parcourue (px), nourrie par la lecture (`onScroll`, 0,45 px par px) et par le repos ; distribuée par `--avance` à tout marquage `[data-avance]` (ligne médiane des voies, trait de la marque, ligne du menu, ligne coupée de la 404). Pointeur : la voie du côté du visiteur reçoit son marquage jaune (`.voies[data-cote]`, même état au clavier par `:focus-within`).
- Repos (révisé en phase 2) : le marquage s'écoule lentement à vitesse constante (14 px/s), en pause hors écran (IntersectionObserver), nul en mouvement réduit. Mouvement calme et continu, pas une alerte : compatible avec un public sous tension.
- Signature : la ligne médiane se trace (`data-reveal="clip"`) puis avance avec la lecture ; au téléphone elle est horizontale et avance de gauche à droite.
- Transition : changement de voie, la chaussée (rideau asphalte, marquage au centre) glisse de gauche à droite, 0,35 s puis 0,45 s (0,8 s au total, révision 1). Pas de loader (le téléphone d'abord).
- Intro : titres `data-split="lines"` + `data-intro`, bloc d'actions ensuite (0,35 s).
- Survols, trois rôles : CTA (la couleur entre par la gauche ; flèche retirée à la passe anti-slop), liens de nav et liens isolés (soulignement en tirets qui se peint), lignes de matières (tiret jaune qui s'allonge). Liens dans le texte soulignés au repos, trait épaissi au survol.
- Menu mobile (sous 60 rem) : bouton « Menu », panneau asphalte plein écran avec ligne médiane, liens en grand, appel en jaune.

## Test de généricité
Un modèle générique mettrait bleu marine, or et balance : remplacé par asphalte, signalisation et une structure à deux voies. Il mettrait une grille d'icônes de matières : remplacé par deux listes de part et d'autre de la ligne. Il mettrait un eyebrow sur chaque titre et 01/02/03 : aucun ; le parcours victime seul est numéroté (vraie séquence publiée).

## Sur-utilisation de la skill
1. [x] Trois concepts, trois territoires, notés, ancre, échange : § Trois concepts.
2. [x] Aucun exemple travaillé de concepts.md : § Trois concepts.
3. [x] Concept Card au format exact, verbe compris : § Concept Card.
4. [x] Concept au pied, matières, rendez-vous, 404 : Base.astro, matieres.astro, rendez-vous.astro, 404.astro.
5. [x] Un moment signature et sa recette : § Concept Card (réalisation phase 2).
6. [x] Palette 4 à 6 rôles, références réelles : § Palette, tokens.css.
7. [x] Aucun des défauts à éviter : § Test de généricité, § Palette.
8. [x] Test de généricité : ci-dessus.
9. [x] Détails : sélection et focus (site.css l. 2 à 4), favicon SVG + `favicon-32.png` + `apple-touch-icon.png`, `og.png` composé 1200 × 630 (titre, deux panneaux, ligne médiane ; Base.astro `og:image`), 404, pied.
10. [x] Polices : public/fonts, Base.astro préchargement.
11. [x] Échelle fluide unique : tokens.css.
12. [x] Display réglé : site.css `.display`.
13. [x] Corps et UI : tokens.css `--t-body`, `--t-s`.
14. [x] Typographie française : insécables dans site.ts.
15. [x] Grille et ligne forte (axe médian) : site.css `.voies`.
16. [x] Une famille de section au plus une fois par page : § Grille.
17. [ ] Hero en 3 s : à prouver par capture (phase 3).
18. [ ] Mobile 390 recomposé : règles écrites (site.css), à prouver par capture.

### Phase 2 (mouvement)
19. [x] Menu mobile accessible : `src/motion/menu.ts` (`aria-expanded`, panneau plein écran, Tab bouclé sur l'en-tête, Échap ferme, focus rendu au bouton) ; contrôle Playwright 390 : ouvert `aria-expanded=true`, Tab reste dans l'en-tête sur 7 arrêts, après Échap focus sur `menu-btn`.
20. [x] Engine verbatim (`src/engine/`), adaptateur `astro.ts`, `transition:persist` sur `#curtain` (seul élément persistant : ni GL ni curseur), `transition:animate="none"` sur `<html>` (Base.astro l. 25).
21. [x] Une horloge : `gsap.ticker` dans ligne.ts ; grep `addEventListener('scroll')|requestAnimationFrame` dans src/motion : 0.
22. [x] Code de page dans `onPage()` avec nettoyage (ligne.ts : observateur et écouteurs pointeur ; menu.ts : écouteurs et fermeture).
23. [x] Aucune CSS `transform` sur élément GSAP : `.ligne--coupee` passée en `rotate`, cibles de reveal et `.menu__item` sans transform CSS.
24. [x] Module pilote `src/motion/ligne.ts` avec `startIdle()` et influence du pointeur (`data-cote`).
25. [x] Loader décidé : aucun (Concept Card), aucun `#loader` ni `role="status"`.
26. [x] Transition du concept : 0,8 s + 0,85 s (setup.ts) ; mesure clic vers rideau caché : 1 698 ms aller-retour, chargement compris.
27. [x] Intro `data-intro` sur chaque h1 et le bloc d'actions de l'accueil.
28. [x] Épinglages : aucun (sans objet, décision : lecture continue).
29. [x] Repli statique : `html:not(.motion)` laisse tout visible, marquage dessiné immobile ; contrôle réduit sur 7 pages : 0 bloc caché, pas de `.motion`, pas de `--avance`.
30. [x] Copies décoratives : aucune copie de texte ; traits `aria-hidden`.
31. [x] Une famille d'easing, durées du tableau Timing, stagger 70 ms (bornes), 60 ms (menu).
32. [x] Trois traitements, un par rôle, dans le verbe (§ Mouvement).
33. [x] Survols sous `@media (hover: hover)`, mêmes états sur `:focus-visible`, `:active` présent, transitions coupées mais états gardés en réduit (site.css, fin).
34. [x] Liens texte soulignés au repos (`.texte a`, `.chapo a`, `.voies__hors a`).
35. [ ] `hover.*` de report.json : phase 3.
36. [ ] `idleMotion` : 14 px/s mesuré (`--avance` 42,8 px puis 63,8 px en 1,5 s) ; champ report.json en phase 3.
37. [x] Curseur natif, pas de suiveur ; rien ne dépend du survol au toucher (placement par pointeur souris seulement).
38. [x] Pas de blur animé, pas de `box-shadow` au scroll, aucun `will-change`.
39. [x] Réduit : ni Lenis ni scrub ni écoulement (contrôle Playwright) ; champs report.json en phase 3.
40. [x] GL : sans objet, décision écrite (Concept Card) ; lignes `// GL` absentes de l'engine.
41. [x] Sans objet (pas de GL).
44. [x] Skip link en premier (Base.astro l. 57), anneau de focus accent, jaune sur asphalte (voies, pied, menu ouvert).
45. [ ] Contraste AA : phase 3 (report.json).
46. [x] Texte réel partout ; SplitText sur du texte du DOM.
47. [x] Cibles : liens 44 px, CTA 48 px, bouton Menu et Appeler 44 px.

### Phase 3 (QA, 24/12/2026)

- [x] 42 Sémantique : un h1 par page (contrôle Playwright, 6 pages), `lang="fr"`, lien d'évitement (premier arrêt clavier).
- [x] 43 Titres uniques, canonical, OG, twitter:card, favicon, sitemap lié, JSON-LD (`Base.astro`).
- [x] 48 Images : `Picture` AVIF/WebP, `alt`, lazy sous la ligne de flottaison ; héros typographique.
- [x] 49 LCP mobile 1980 ms (`p.chapo`). [x] 50 CLS 0,002 mobile, 0,004 bureau. [x] 51 page la plus lourde 204 Ko, JS 60 Ko gz (`audit.log`). [x] 52 settledMs 2343, 60 fps.
- [x] 53 0 tiret long dans `dist`. [x] 54 0 « survolez ». [x] 55 « Appeler » en en-tête de chaque page, chiffres réels. [x] 56 0 placeholder (grep). [x] 57 pas de crédit photo (retiré en révision 1 : images de banque).
- [x] 58 Déontologie : grep § 9, occurrences lues : « spécialiste » (titre affirmé par le cabinet), « Expertise médicale », « expérimentés » (cabinets flamands, texte du cabinet) ; le reste est de l'encodage d'URL.
- [x] 58 bis meta robots sur toutes les pages (build-site). [x] 59 pied KYW partout. [x] 60 0 requête échouée.
- [ ] 61 à 63 Critique indépendant non disponible : auto-notation dans RAPPORT.md (« Self-score, non indépendant »).
- Immobilité : `/matieres/` ne bouge pas au repos (`idleMotion` false), voulu : page de lecture ; l'écoulement du marquage vit sur l'accueil (`idleMotion` true).
- Accessoire retiré : aucun nouvel effet de décor ajouté ; loader, GL et suiveur de curseur avaient déjà été écartés.

## Révision 1 (REVUE-1)
Ces points remplacent les mentions antérieures.
- Accueil : plus de bande photo de route (rue britannique) ; les deux voies s'enchaînent avec le titre de spécialiste. Bloc « convocation » informatif, sans relance.
- Matières : « Droit de la famille » tient en une ligne.
- Pied compact (sans titre ni panneaux) sur l'accueil, Le cabinet et Rendez-vous, qui portent déjà les adresses ; `footer.pied` devient une `section`.
- Engine modifié : après une transition, ancre et retour arrière conservent leur position (`index.ts`, `astro.ts`, `scroll.ts`).
- Sous 48 rem, les bandes photo gardent le ratio de l'image.
