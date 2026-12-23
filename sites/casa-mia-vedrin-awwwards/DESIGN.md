# Casa Mia, variante awwwards : DESIGN.md

## Brief
- **Sujet** : Casa Mia, pizzeria familiale de village, Rue de la Sitrée 1, 5020 Vedrin (Namur). Pizzas au four à bois, pâtes, escalopes ; plus de douze ans d'existence (la-carte.be). Entité BCE : Famiglia Dell'Aquila.
- **Publics** : habitués du village (soir, réservation par téléphone), familles (plats enfants, terrasse), gens de passage qui cherchent « pizzeria Vedrin » sur téléphone, clientèle du vendredi midi.
- **Métier du site** : appeler pour réserver (tel en premier), lire la carte (150 lignes), savoir quand c'est ouvert, trouver l'adresse.
- **Ressources** : 14 photos du client en basse définition (seule la salle fait 800 px) ; carte complète d'octobre 2023 ; aucune équipe nommée, aucun avis, aucune baseline.
- **Contraintes** : statique, servi sous `base` `/casa-mia-vedrin/awwwards/`, réservation sans backend, aucune donnée inventée.
- **Hypothèses** : voir RAPPORT.md (baseline rédigée, e-mail de la société à confirmer, carte de 2023, four à bois repris du dossier).

## Trois concepts, trois territoires
| | A. La nappe (formel + lieu) | B. Des prénoms à table (nom + culture) | C. Le temps de cuisson (matière) |
|---|---|---|---|
| Phrase | Le site est la nappe à carreaux de la salle ; chaque page se pose dessus. | La carte est un tableau d'appel : les prénoms qui signent les plats se lèvent à table. | Chaque pizza a son temps de four, la page s'organise en fournées. |
| Règle de mise en page | Le carreau est le module unique (bandes, plaques, espacements). | Le prénom est le titre de chaque ligne. | Rythme horaire, lignes de minuterie. |
| Verbe | dresser | appeler | enfourner |
| Voix typo | Archivo large et gras, majuscules. | Capitales espacées, prénoms en grand. | Chiffres tabulaires, mono. |
| Palette | Tables noires, rouge vichy, blanc de nappe. | Brique, encre. | Braise, cendre. |
| Signature | La nappe se déroule sur le fond noir (clip-path + variable de progression, motion.md « reveal par masque »). | La ligne se lève au survol (translate). | Compte à rebours scrubé. |
| Frame partageable | Poster noir « CASA MIA » et nappe en bande. | Colonne de prénoms. | Minuteur. |
| Ancre | Photos 11 et 12 : nappes rouges et blanches réelles ; salle sombre aux tables noires (photo 01). | Dima, Pietro, Gianni, Salvo, Riccardo, Graziella, Bruno, Loli signent des plats dans donnees.json. | Photos 04 et 05 : le four. Aucun temps de cuisson n'est donné. |
| Originalité / adéquation / faisabilité / portabilité (bas = mieux) | 4 / 5 / 5 / 2 | 4 / 3 / 4 / 1 | 2 / 3 / 3 / 4 |

**Test de l'échange** : A ne survit pas chez un restaurant sans nappes à carreaux (la vichy est dans les photos du client). B ne tient que chez lui (les prénoms de sa carte) mais ne couvre que 8 lignes sur 150. C tient chez n'importe quelle pizzeria et repose sur une donnée absente : écarté. **Choix : A**, raison : seul concept qui porte la carte entière, la lacune de photos (le carreau remplit l'image) et la 404. B fournit un détail : la rubrique « Des prénoms sur la carte » (page La maison). C n'apporte rien.

## Concept Card
```
Idée :        Casa Mia dresse la table : le site est la nappe à carreaux de la salle, et chaque page se pose dessus.
Métaphore :   La nappe vichy. Deux bandes translucides se croisent, l'intersection fonce : c'est la grille, la carte, la plaque de texte et le pied.
Signature :   La nappe se déroule sur le fond noir (section et pied), piloté par une seule variable de progression --nappe ; recette motion.md « reveal par masque (clip-path) + scrub ». Idle : la bande glisse de 16 px puis s’arrête (4,8 s).
Émotion :     3 premières secondes : une salle noire, un nom énorme, un coin de nappe rouge qui dépasse de la photo. On sait qu'on est chez quelqu'un, et le numéro est sous le pouce.
Verbe :       dresser (poser à plat, lentement, du haut vers le bas ; ease.out, 0,5 à 0,9 s ; rien ne rebondit)
Capture :     Le poster d'accueil : « CASA MIA » crème sur noir, photo de la salle posée sur un carré de vichy.
Ancre :       Les nappes à carreaux rouges et blancs et les tables noires photographiées dans la salle du client (photos 01, 11, 12).
Théâtre :     Loader : non (site de quartier, première image déjà au premier octet, 90 Ko de police). GL : non (le carreau est du CSS, un shader n'ajouterait rien et coûterait en phone).
```

## Système
**Palette (rôles)** : `ground #1d1917` (tables noires, murs anthracite de la salle, aussi fond du site actuel), `ink #f5f0e8` (blanc de nappe), `muted #bfb4a8`, `line` blanc à 20 %, `accent #f2674f` (rouge vichy éclairci pour le noir, 5,7:1), `curtain #7a2218` (mur brique), plus `paper #f5f0e8` / `paper-ink #231a17` pour les sections nappe et `vichy 214 56 43` pour les carreaux. Références : photos du client (nappes, murs rouge brique, tables noires). **Défaut n° 1 écarté** : le blanc de nappe n'est pas une crème éditoriale (pas de serif, pas de terracotta, le rouge est un rouge vichy vif) ; il est justifié par les nappes réelles.
**Typo** : une seule famille variable, Archivo (Google, OFL, `font.mjs`, un fichier woff2 de 88 Ko, latin). Rôles par chasse : display `font-stretch 125%`, graisse 800 à 900, capitales ; titres moyens 112 % graisse 700 ; corps et UI 100 % graisse 400 à 600. Échelle fluide `--t-mega` 4,4 à 17 rem, `--t-xl` 2,7 à 8,5 rem, `--t-l` 1,9 à 4,4 rem, `--t-m`, `--t-body` 16 à 18 px, `--t-s` 14 px, `--t-xs` 13 px. Interlettrage : mega -0,05 em, xl -0,04 em, l -0,03 em ; interligne 0,86 / 0,9 / 0,98 ; `text-wrap: balance` ; prix `tabular-nums` ; insécables (« 9,00 € », « 18 h », « : ») et apostrophes courbes par `src/lib/typo.ts` ; descendantes non coupées (pas de masque en phase 1).
**Grille** : 12 colonnes (4 au téléphone via empilement), gouttière `--gutter` 16 à 40 px, lignes fortes : colonne 1 (texte) et colonne 7 (média) ; humeurs d'espacement `--serre`, `--normal`, `--aere`. Le **carreau** (`--carreau` 26 à 52 px) est le module de toutes les bandes. **Rayon** : 0 partout (un carreau est carré).
**Mouvement (planifié, phase 2)** : famille `ease.out|inOut|soft`, durées 0,5 s (petit), 0,9 s (nappe), 1,1 s (transition de page : rideau brique puis nappe). Verbe « dresser » : translation de 1 carreau vers le bas + opacité ; jamais de rebond. Rôles de hover : (1) CTA : le carreau se vide (fond plein vers contour, 0,25 s), (2) nav et liens : soulignement qui se dessine de gauche à droite, (3) lignes de carte et d'index : la ligne se décale d'un demi-carreau et prend l'accent, aperçu de photo au curseur sur desktop, vignette au toucher. Repos : la bande de nappe du pied et des séparateurs glisse de 16 px puis s’arrête à 4,8 s (horloge GSAP, pause hors champ, coupé sous reduced motion).
**Plan de composition** (famille, une fois par page) :
```
Accueil  : poster (nom géant + photo sur carré de vichy) / statement sur nappe (3 mots en escalier) / index de la carte (lignes pleines) / paire asymétrique le four / données : la semaine (7 jours) / mur de photos sur nappe / pied (mot géant + fiche)
Carte    : tête + nav sticky / bande nappe / lignes d'index par catégorie (titre collant à gauche, plats à droite, pizzas en deux colonnes) / bande / boissons en listes
Maison   : tête / nappe : prose + 2 photos / statement-liste des prénoms / pratique (2 colonnes sur nappe)
Réserv.  : tête / média-action (numéro géant) + données (adresse, horaires) / nappe : formulaire mailto / pied
404      : « 404 » rempli de vichy / h1 / retours
```
Mobile 390 : titre à deux lignes `CASA / MIA` (22,5 vw), semaine en liste verticale, mur en bande `overflow-x` avec `scroll-snap`, statement re-réglé (chasse 100 %, 9,6 vw), nav toujours visible (3 liens), CTA en pile.
**Test de généricité** : « un modèle atterrirait-il ici ? » Oui à (1) hero centré sur dégradé : changé en poster noir à grille et photo décalée sur vichy ; (2) trois cartes égales pour les catégories : changé en index à lignes pleines ; (3) crème et terracotta : justifié et reconstruit (grotesque large, rouge vichy, noir) ; (4) 01/02/03 : aucun.

## Sur-utilisation de la skill (preuves)
1. [x] Trois concepts, trois territoires (formel et lieu / nom et culture / matière), notés, ancre, test de l'échange : tableau ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (ni braise qui refroidit, ni pavage, ni gril, ni cadre, ni solde, ni phrase unique) : la nappe est un système de bandes, pas un cadre ni un pavage de cartes.
3. [x] Concept Card au format exact, verbe « dresser » défini.
4. [x] Concept au pied (`.pied__nappe`, site.css), à la carte (`.bande`, titres sur nappe), à la réservation (nappe du formulaire), à la 404 (`.nf__num` rempli de vichy).
5. [x] Moment signature : nappe qui se déroule, recette reveal par masque + scrub, planifiée (phase 2) ; ses états statiques existent (`.nappe`, `.bande`).
6. [x] Palette 6 rôles, références réelles nommées (photos 01, 11, 12 du client).
7. [x] Défauts évités : crème+terracotta (justifié), pas de dégradé violet, pas de verre dépoli, pas d'eyebrow sur chaque titre (un seul `.label` dans la fiche), pas de 01/02/03, pas d'Inter/Fraunces/Instrument/Playfair.
8. [x] Test de généricité : quatre oui changés (ci-dessus).
9. [~] Détails 7 vers 8 : sélection (`::selection` engine.css), focus en accent (`:focus-visible`), favicon de l'identité (public/favicon.svg, carré vichy), OG composée (public/og.png, à raffiner en phase 3), pied en composition (`.pied`), 404 dans le concept. Reste phase 3 : vérifier en navigateur.
10. [x] Polices : Archivo variable, un fichier de 88 Ko, préchargé (Base.astro:64).
11. [x] Échelle fluide unique `--t-*` (tokens.css), sauts 17 rem / 8,5 rem / 4,4 rem.
12. [x] Display réglé : interlettrage et interligne par taille (site.css `.d-mega` à `.d-l`).
13. [x] Corps 16 à 18 px, interligne 1,55, mesure `.prose` 62 ch, UI 13 à 14 px en AA.
14. [x] Typographie française : `src/lib/typo.ts`, insécables écrits en `&nbsp;`, apostrophes courbes (aucun tiret cadratin : grep vide).
15. [x] Grille 12 colonnes, lignes fortes colonne 1 et 7, cadre : carré de vichy décalé en coin sur le hero (équivalent justifié du cadre : le carreau).
16. [x] Une famille de section au plus une fois par page (plan ci-dessus).
17. [x] Hero en 3 s : nom, « pizzeria familiale », bouton « Appeler le 081 21 50 22 » dans le premier écran (mesure : cta à y 476 px sur 900).
18. [x] Mobile 390 recomposé : mesures Playwright 390×844, débordement 0 sur les 5 pages ; strips `overflow-x` + `scroll-snap`.

## Mesures du hero (Playwright, getBoundingClientRect, page d'accueil)
1440×900 : h1 [27,128,1404,316], CTA [36,476,310,533], média [738,359,1404,829]. 1280×720 : h1 [25,120,1247,287], CTA [33,438,305,494], média [656,327,1247,744]. 1024×768 : h1 [22,106,996,241], CTA [28,409,293,465]. 390×844 : h1 [17,64,373,211], CTA [17,311,263,363], média [17,515,358,756]. Aucun `.display` à moins du gutter ; aucun débordement horizontal.

## Phase 2 : mouvement réalisé (décisions)
- **Pilote** `src/motion/nappe.ts` : une variable `--nappe` (0 table nue, 1 dressée) distribuée à `.nappe` (déroulé du haut vers le bas par `::before` clippé, le texte et les plaques restent posés), `.bande` et `.pied__nappe` (de gauche à droite), carré du hero (depuis son coin haut droit), panneau du menu (du bas). À l'écran au chargement : la nappe se pose avec l'intro (0,9 s, `ease.out`) ; plus bas : scrub `clamp(top 95%)` à `clamp(top 45%)` (les fins de page atteignent 1). Pointeur : les carreaux du hero, des bandes et du pied sont tirés de ±8 px (`idle.x/y`, retardés).
- **Repos** : `src/motion/idle.ts` (recette motion.md) ; les carreaux du hero, des bandes et du pied glissent d'un pixel par seconde (un carreau en 50 s, la nappe qu'on lisse), pause hors champ (IntersectionObserver), rien en mouvement réduit. Le « demi-carreau en 60 s » de la phase 1 était sous le seuil de détection : mesure PIL de diff 0,095 % (1440), 0,145 % (1280), 0,237 % (390) en 1,2 s, sous le 1 % de `settled`.
- **Transition** (setup.ts) : on dresse la table. Sortie : la nappe vichy descend, le mur brique la suit (0,8 s) ; arrivée : le brique continue vers le bas, la nappe le suit (0,85 s), `ease.inOut`. Mesure : navigation Accueil vers Carte 1,68 s au total, fetch compris.
- **Loader** : aucun (décision de la Concept Card), pas de `role="status"`. **GL** : aucun.
- **Hovers, trois traitements** : (1) CTA, le carreau se vide (plein qui s'écoule vers le bas, le creux se remplit du haut, 0,35 s) ; (2) nav et liens, trait qui se dessine de gauche à droite, liens texte soulignés au repos qui s'épaississent ; (3) lignes d'index, décalage d'un demi-carreau et accent, avec aperçu photo au curseur (3 catégories qui ont une vraie photo, pointeur fin seulement) ; les lignes de plats prennent l'accent. Marque : le carreau tourne d'un quart.
- **Menu mobile** sous 600 px (révise « nav toujours visible » de la phase 1, exigé par le prompt) : bouton « Menu » `aria-expanded`, `<dialog>` plein écran, nappe qui monte du bas, Tab bouclé, Échap natif, focus rendu au bouton, « Appeler » 48 px.
- **En-tête** : reste en `position: absolute` (la nav de la carte est sticky en haut ; un en-tête sticky la doublerait).

### Sur-utilisation, phase 2 (preuves)
19. [x] Menu mobile : `src/motion/menu.ts:17,26,30,34` (aria-expanded, retour du focus, boucle Tab) ; Playwright 390 : `open true, aria-expanded true, focus Accueil`, Tab ×9 reste dans le menu, Échap ferme et rend le focus au bouton.
20. [x] Engine verbatim (`src/engine/`, inchangé), `astro.ts` ; `transition:persist="curtain"` (Base.astro:73), `transition:animate="none"` (Base.astro:37) ; `#gl` et `#cursor` sans objet (ni GL ni suiveur : curseur natif).
21. [x] Une horloge : `grep -rn "addEventListener('scroll'\|requestAnimationFrame" src/motion` vide ; ticker GSAP dans idle.ts et nappe.ts.
22. [x] Code de page dans `onPage()` avec nettoyage (nappe.ts : `io.disconnect`, apercu.ts et menu.ts : retrait des écouteurs).
23. [x] Aucune CSS `transform` dans site.css (grep : seulement `text-transform`) ; survols par `translate`/`rotate` sur des éléments que GSAP n'anime pas (`.index__nom`, `.tete__carreau`, `.btn`).
24. [x] Pilote `nappe.ts` + `startIdle()` (idle.ts) + influence du pointeur (`tire: 8`).
25. [x] Loader décidé : non (Concept Card, Théâtre).
26. [x] Transition du concept : 0,8 s sortie, 0,85 s arrivée (setup.ts).
27. [x] Intro `data-intro` : h1 en lignes, bloc texte à 0,3 s, carré de vichy du hero qui se pose depuis son coin ; la photo (LCP) n'est jamais masquée.
28. [x] Épinglage : aucun pin ; scrub avec `invalidateOnRefresh` et bornes `clamp()`.
29. [x] Repli statique : `--nappe` vaut 1 par défaut (`var(--nappe, 1)`), seule la classe `.motion` le met à 0 (site.css:262) ; `html:not(.motion) .apercu` caché (site.css:301). Playwright `reducedMotion: reduce` : `hiddenTop=0` sur les 5 pages, captures identiques à 1,2 s d'écart.
30. [x] Copies décoratives : `pied__mot` `aria-hidden`, aucun titre dupliqué.
31. [x] Une famille d'easing (`ease.out`, `ease.inOut`, `ease.soft` ; CSS en `cubic-bezier(0.16, 1, 0.3, 1)` équivalent expo.out), staggers de l'engine (35 à 80 ms).
32. [x] Trois traitements par rôle (ci-dessus), dans le verbe « dresser ».
33. [x] Survols sous `@media (hover: hover)`, même état en `:focus-visible`, `:active` (`.btn` translate 2 px, liens à 0,75) ; visibles en réduit (transitions CSS non coupées).
34. [x] Liens texte soulignés au repos (`.lien`, `.resa__tel`).
35. [ ] `hover.*` de report.json : phase 3.
36. [~] Repos mesuré par diff de pixels (ci-dessus) ; `idleMotion` à lire en phase 3.
37. [x] Curseur natif ; aperçu masqué au toucher (site.css:100), lien toujours cliquable.
38. [x] Aucun blur animé, aucun `box-shadow`, pas de `will-change` ajouté.
39. [~] Réduit : pas de Lenis (engine), pas de GL, pas de scrub (`startNappe` sort), pas de loader ; champs `reduced` en phase 3.
40. [x] GL sans objet, décision écrite (Concept Card, Théâtre).
41. [x] Sans objet.
44. [~] Skip link en premier (Base.astro), focus en accent (engine.css:33) ; à vérifier en phase 3.
45. [ ] Contraste par états : phase 3.
46. [x] Texte réel partout (SplitText sur le vrai texte, aucun canvas).
47. [~] Cibles : nav et pied 44 px, « Menu » et « Fermer » 44 px, boutons 48 px ; à mesurer en phase 3.
