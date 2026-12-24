# Van de Laer, Gilson & Associés : DESIGN.md (variante awwwards)

## Brief
- Sujet : cabinet d'avocats, association de frais, Place d'Hastedon 4/1 à Namur, sept avocats.
- Publics : particuliers et entreprises, client dont le dossier est ouvert, personne pressée par une échéance, confrère ou notaire qui oriente.
- Métier du site : appeler, prendre rendez-vous, trouver sa matière et l'avocat, venir au cabinet.
- Ressources : textes du site actuel, fiches des avocats, annuaire AVOCATS.BE, 7 portraits homogènes, 3 ouvrages. Aucune photo du lieu.
- Contraintes : statique, base `/gilson-avocat/awwwards/`, déontologie avocats v2, aucun contenu inventé.
- Hypothèses : Justine Nienhaus non présentée (dossier) ; pas de formulaire (aucun e-mail général) ; honoraires sur la page Rendez-vous (une seule phrase publiée).

## Trois concepts (originalité, adéquation, faisabilité sur 5 ; portabilité : bas = mieux)
1. Métaphore du travail, « La ligne directe » : le cabinet est un standard. Un numéro pour les nouveaux clients qui oriente, une ligne directe par avocat. Règle : tout lien matière vers avocat est un cordon. Verbe : brancher. Typo : grotesque, numéros en image. Palette : bakélite, rouge de cordon. Signature : cordons qui se branchent de la matière vers les avocats. Frame : le numéro 0471/22.42.65 pleine largeur. Ancre : le fonctionnement publié sur l'accueil du cabinet. O4 A5 F4 P2.
2. Lieu, « Place, pas Plateau » : la Place d'Hastedon que les GPS ne trouvent pas ; mise en page en itinéraire. Verbe : descendre. Signature : tracé de la chaussée au fil du défilement. Ancre : la note d'accès. O4 A2 F3 P1. Écarté (le trajet n'aide pas à appeler), gardé comme détail : la 404.
3. Nom, « & Associés » : une esperluette relie les noms, les matières, les lignes. Verbe : lier. Ancre : la dénomination. O2 A3 F4 P4. Écarté.

Test de l'échange : avec un autre cabinet, « un numéro qui oriente et une ligne directe par avocat » ne tient que s'il fonctionne ainsi et publie sept lignes : c'est un fait propre, pas un style. Choix : 1, seul concept qui raccourcit l'appel.

## Concept Card
```
Idée : un standard : un numéro pour entrer, une ligne directe pour chaque dossier.
Métaphore : le tableau téléphonique (postes, cordons, fiches).
Signature (et recette) : sur le tableau des matières, choisir une matière branche un cordon SVG vers chaque avocat concerné (motion.md, tracé SVG mesuré en pixels, sans pathLength avec non-scaling-stroke) ; phase 2.
Émotion (3 premières secondes) : je sais qui appeler.
Verbe : brancher (un trait part, s'enfiche, reste).
Capture : le numéro 0471/22.42.65 pleine largeur entre deux filets, les sept portraits dessous.
Ancre : « Si vous êtes déjà client, composez sa ligne directe » (accueil du cabinet).
Théâtre (loader non : il retarderait l'appel ; GL non : des filets et des numéros suffisent).
```

## Système
- Palette : ground `#e9ebe6` (mur à moulures des portraits), ink `#10231f` (bakélite), muted `#43534d`, line `#a9b4ad` (filet au repos), accent `#a92c13` (cordon rouge), tint `#f7f8f5` (bristol des fiches), curtain `#10231f`. Sur fond ink, accent clair `#ff8a6b`. Ni le bordeaux du site actuel, ni marine et or, ni crème et terracotta.
- Typo : Bricolage Grotesque variable 200 à 800 (Google, auto-hébergée, un fichier de 40 Ko préchargé). Échelle `--t-num`, `--t-mega`, `--t-xl`, `--t-l`, `--t-m`, `--t-body` ; corps et petits textes à 17 px au moins ; numéros en `tabular-nums`, insécables.
- Grille : conteneur 92 rem, lignes fortes à la gouttière et aux paires 7/5, 4/8, 3/5/4 ; quatre humeurs `--serre`, `--normal`, `--aere`, `--entracte`. Rayon 0.
- Mouvement (phase 2) : `ease.inOut` de l'engine, 0,25 à 0,5 s ; rôles de survol : bouton (aplat qui passe à l'ink), ligne (le filet devient cordon rouge), lien de texte (soulignement épaissi). Repos : immobilité décidée (WCAG 2.2.2), au plus un branchement d'entrée de moins de 5 s.

## Plan de composition
```
Accueil
[h1 sur 26 caractères]
[=====================]
[ 0471/22.42.65       ]   poster typographique
[=====================]
[matières en une phrase      | Appeler | Rendez-vous]
[p1 p2 p3 p4 p5 p6 p7]     filmstrip des postes (défilable au téléphone)
--- fond ink ---
[matière (5)      | lignes des avocats (7, 2 col.)]   registre
[Nouveau client (7) | Dossier ouvert (5)]             paire asymétrique
[quatre principes 2 x 2]                              données
[Place d'Hastedon en titre]                           statement
[numéro géant | adresse | nav]                        pied final
Matières : sommaire, puis par matière [texte 7 | postes 5]
Cabinet : par avocat [portrait 3 | identité 5 | faits 4], ouvrages en liste
Rendez-vous : numéro poster, annuaire 4/8, honoraires et aide 2 col., accès
```
Mobile 390 : nom et numéro sur la première rangée, nav dessous ; numéro du hero sur toute la largeur ; portraits en bande `scroll-snap` ; registre en une colonne. En phase 2 les cordons deviennent des traits verticaux sous la matière touchée.

## Test de généricité
Un modèle générique mettrait un titre centré, une photo de Namur et trois cartes de matières : remplacés par le numéro comme image, le registre matière et lignes, et les portraits réels. La 404 (« Aucune page au bout de cette ligne ») reprend la note GPS.

## Sur-utilisation de la skill (phase 1)
1. [x] Trois concepts, territoires, notes, ancre, test : § ci-dessus.
2. [x] Aucun exemple travaillé de concepts.md (braise, pavage, gril, cadre, solde, phrase unique) : le standard n'y figure pas.
3. [x] Concept Card avec verbe : § Concept Card.
4. [x] Concept au pied (`Base.astro`, section `.pied`), matières (`matieres.astro`, `.poste`), rendez-vous (`rendez-vous.astro`, `.annuaire`), 404 (`404.astro`).
5. [x] Signature codée en phase 2 : cordons du tableau des matières (`src/motion/standard.ts`).
6. [x] Palette par rôle et références : § Système, `tokens.css`.
7. [x] Aucun des défauts à éviter : pas de dégradé, verre, 01/02/03, eyebrow répété, ni police réflexe.
8. [x] Test de généricité : § ci-dessus.
9. [x] Sélection, focus, favicon SVG + `favicon-32.png` + `apple-touch-icon.png` (phase 2, `Base.astro`), OG composée, pied final, 404.
10. [x] Police : `public/fonts/bricolage-grotesque-200_800-normal.woff2`.
11. [x] Échelle fluide unique : `tokens.css`.
12. [x] Display réglé : `.display`, `.mega`, `.affiche__numero` dans `site.css`.
13. [x] Corps 17 px et plus : `tokens.css` `--t-body`, `--t-s`, `--t-xs`.
14. [x] Typographie française : apostrophes courbes et insécables dans `site.ts` et les pages.
15. [x] Grille et lignes fortes : `site.css` (7/5, 4/8, 3/5/4).
16. [x] Une famille de section une fois par page (accueil : affiche, registre, paire, données, statement, pied).
17. [x] Hero en 3 s : mesure, CTA sous 597 px à 390x844, 553 px à 1280x720.
18. [x] Mobile recomposé : media queries de `site.css`, débordement nul à 320, 360, 390 (mesure de phase 1).

## Mouvement (phase 2)
- Pilote `src/motion/standard.ts` : une variable par rang du tableau, le branchement `b` (0 à 1), distribuée aux cordons SVG (tracé par `stroke-dashoffset` sur la longueur mesurée en pixels, SVG à l'échelle 1, viewBox = taille du rang, ni `pathLength` ni `non-scaling-stroke`) et aux fiches au bout ; branchement à l'entrée du rang (ScrollTrigger `once`, 0,55 à 0,85 s, cordons échelonnés de 25 %). Pointeur : la main tend ou relâche le cordon du rang (`mou`, `quickTo`). Survol ou focus d'un rang : cordons rouges ; survol ou focus d'une ligne : son cordon seul s'allume.
- Bureau : cordons courbes de la fin du texte de la matière vers chaque ligne (lignes en une colonne, 4 au plus). Téléphone : tronc vertical sous la matière, coude arrondi vers chaque ligne (`padding-left` posé seulement avec JS).
- Accueil : les sept portraits s'enfichent à l'intro (filet rouge `--b`, `scale` CSS piloté par variable, images jamais cachées). Titres de section en `data-split="lines"`, principes en `data-reveal="up"` échelonnés (60 ms), portraits du cabinet en `clip`, sommaires en intro. Aucun `data-reveal` sur un bloc à lien déclenché au défilement ; h1 et accroche peints au premier rendu (LCP).
- Transition « brancher » : un cordon rouge traverse l'écran, le panneau s'ouvre depuis lui (clip-path), puis se referme et le cordon se débranche vers la droite ; 0,55 s par sens. Pas de loader (décision de phase 1).
- Repos : immobilité décidée (WCAG 2.2.2 ; un cabinet ne s'agite pas) : aucun mouvement sans interaction, pas de `startIdle`.
- Survols : trois traitements, dans le verbe : bouton (aplat qui passe à l'ink), ligne (le filet devient cordon rouge, tiré de gauche à droite : nav, sommaires, lignes du tableau, numéro d'en-tête), lien de texte (soulignement qui s'épaissit) ; grands numéros : soulignement qui apparaît. Tous sous `@media (hover: hover)`, même état au `:focus-visible`, `:active` présent.
- Menu mobile : aucun, décidé : trois liens tiennent sur une ligne sous la marque jusqu'à 320 px (en-tête de 105 px à 390, débordement nul à 320, 360, 390, 1024 sur les six pages, mesure du 24/12).
- Ancres (leçon v2) : liens `#…` interceptés en capture et défilés par Lenis (`scroll.ts`), plus d'`anchors: true` ; `enter()` ne remet à zéro que sans ancre ni retour arrière (`astro.ts`).

## Sur-utilisation de la skill (phase 2)
19. [x] Menu mobile : sans objet, décision écrite (§ Mouvement) ; mesure : `scrollWidth` = largeur à 320, 360, 390.
20. [x] Engine copié, `astro.ts` (ancres et retour ajoutés), `transition:persist` sur `#curtain` (`Base.astro`), `transition:animate="none"` sur `<html>` ; pas de `#gl` ni de `#cursor` (aucun GL, pas de suiveur).
21. [x] Une horloge : `grep -rn "addEventListener('scroll'\|requestAnimationFrame" src/motion` vide ; seuls ceux de l'engine.
22. [x] Code de page dans `onPage()` avec nettoyage (`standard.ts` : ResizeObserver, écouteurs, SVG retirés).
23. [x] Aucune CSS `transform` sur élément GSAP : rideau (`.curtain__fil`, `.curtain__panel`) sans transform CSS ; fiches par `scale: var(--b) 1` (GSAP tweene `--b`).
24. [x] Pilote avec pointeur (`mou`) ; `startIdle` sans objet (immobilité décidée, point 36).
25. [x] Loader : aucun (décidé en phase 1).
26. [x] Transition du concept : 0,55 s par sens (`setup.ts`).
27. [x] Intro : portraits enfichés et sommaires ; h1 statique (LCP), premier frame complet.
28. [x] Aucun épinglage.
29. [x] Repli statique : en mouvement réduit, cordons tracés d'emblée (b = 1) ; sans JS, filets des lignes seuls, rien de caché (mesure : 0 texte caché en réduit).
30. [x] Aucune copie décorative de texte.
31. [x] Easing : `ease.inOut` / `ease.out` / `ease.soft` de l'engine, `--e-out` / `--e-inout` en CSS ; durées 0,25 à 0,85 s ; stagger 60 ms.
32. [x] Trois traitements de survol (bouton, ligne, lien de texte).
33. [x] Hover sous `(hover: hover)`, même état sur `:focus-visible` (`site.css`, fin de fichier).
34. [x] Liens de texte soulignés au repos (`a.lien`).
36. [x] Immobilité écrite (§ Mouvement).
37. [x] Curseur natif seul ; au toucher, rien ne dépend du survol (cordons tracés au défilement).
38. [x] Pas de blur, pas de `box-shadow` au scroll (les `box-shadow` de survol ont été remplacés par des fonds), pas de `will-change`.
39. [x] Réduit : ni Lenis ni scrub ni loader (engine) ; cordons statiques.
40. [x] GL : sans objet, décision écrite (Concept Card).
44. [x] Lien d'évitement en premier (Tab 1 = « Aller au contenu »), focus `outline` accent, blanc sur fonds sombres.
47. [x] Cibles : liens de ligne, nav, numéros à 44 px (`min-height: 2.75rem`), boutons 52 px.

## Sur-utilisation de la skill (phase 3)
41. Sans objet (vérifications détaillées dans RAPPORT.md).
- [x] 42, 43, 48 à 52 : audit 0 FAIL (`.logs/gilson-avocat-awwwards-audit.log`), JSON-LD et `twitter:card` dans `dist/`, `.shots/home/report.json` (LCP 868 ms, CLS 0).
- [x] 53 à 56, 58 à 60 : grep sans tiret long ni page sans robots ; contrôle métier sans ALERTE ; `report.json` sans requête en échec.
- [ ] 57 : pas de crédit photo (déontologie § 1 : auteur non nommé par la source).
- [ ] 61 à 63 : auto-notation en une passe, sans critique indépendant ni accessoire retiré (RAPPORT.md).

## Révision 1 (24/12/2026)

- Premier écran : l’adresse complète suit « un avocat vous oriente » au-dessus du numéro (§ 8). L’en-tête libelle le numéro « Nouveaux clients » sur deux lignes.
- Tableau des matières : titre et sous-titre dans une même cellule ; la précision par avocat (matières prouvées par sa fiche) s’affiche sous son nom.
- À 320 px sur écran court, les marges du hero sont réduites pour garder les deux boutons visibles.
