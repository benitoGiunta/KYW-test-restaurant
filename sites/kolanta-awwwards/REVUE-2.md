# Revue awwwards · Ko Lanta · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : « Dites un chiffre » : la carte numérotée de 1 à 53a est l'interface (ticket de commande dans l'en-tête, numéros qui comptent, rideau bordeaux « De 1 à 53a »), sur noir encre, crème, bordeaux et or. Inchangée depuis la passe 1.

Méthode : `dist/` (21:49) postérieur à `src/` (`find -newer` vide), donc réutilisé. QA-revue2.md est incomplet (page carte échouée, audit lancé serveur arrêté, ses 2 FAIL sont un artefact) : planche `home/planche.png` lue en entier, puis 3 scripts maison via `scripts/q.sh` (journaux `.logs/rev2-kolanta-*.log`), serveur propre port 4781 (PID 4785, arrêté par `kill`) : (1) 5 pages dont `404.html` réel x 1440 et 390 px `isMobile` : axe-core complet de node_modules à 2 positions de défilement, console, requêtes, débordement, balises, JSON-LD, bandes, images ; (2) cibles : clavier, en-tête, reduced-motion, textes de la réservation ; (3) LCP/CLS CDP CPU x4 + 4G en 2 passes, 24 liens internes par `fetch`, ancres. Captures vues : `/tmp/claude-0/kol-rev2-shots/planche.png` (histoire 390, en-tête, bande de la réservation, focus de la bande) et `paire.png` (photo d'enseigne 390 et 1440). Diff `git diff 1ce233bf -- src` relu : 6 fichiers, 11 lignes, conforme à REVISION-1.md (aucun changement non annoncé).

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 bandes défilantes | confirmé | `.bande` : `tabIndex 0`, `role=region`, `aria-label` « Photos de la salle » / « Photos de l’accès » ; sous 720 px (scrollWidth 1111 et 564 pour 390) ; Tab atteint la bande de la réservation au 6e arrêt, contour `solid 2px rgb(243,194,92)`, flèche droite : `scrollLeft` 174 (`r-focus`) ; axe complet : 0 violation à 390 et 1440 sur 5 pages |
| F2-1 « du sud » | confirmé | grep dist : 0 « du sud » ; chapeau « (précision illustrative, hors dossier du restaurant) » rendu (`h-paire`, haut) ; reste la méta description (F3-1 ci-dessous) |
| F2-2 enseigne | confirmé | texte rendu : « L’enseigne dorée signale l’entrée. » ; 0 « visible depuis » |
| F2-3 parking | corrigé à moitié | « ne vous y garez pas » absent, mais remplacé par une formule qui crée une redondance et une procédure non prouvée (F2-1, F3-2 ci-dessous) |
| F3-1 plat 31 | confirmé | `carte` rendue : « Sauté au bœuf, basilic thaï, légumes, piments » ; 0 « aux bœuf » |
| F3-2 canonical 404 | confirmé | `404.html` : `canonical=0` ; les 4 autres pages : 1 |
| F3-3 contentinfo | confirmé | `.pied` en `<section aria-label>` ; axe : plus de `landmark-no-duplicate-contentinfo` sur 5 pages x 2 largeurs ; un seul `contentinfo` (kyw-footer), 1 `.kyw-footer__logo` par page |
| F3-4 en-tête transparent | confirmé | `getComputedStyle` : `linear-gradient(#12181d 80%, rgba(18,24,29,0.88))` ; capture `h-entete` (défilement 1500 px, 390 px) : barre pleine, aucun texte lisible dessous |
| F3-5 enseigne | corrigé en partie | `object-position: 50% 80%` appliqué ; à 390 px le panneau doré « Ko Lanta » est entier dans la moitié basse du cadre mais le tiers haut reste le panneau « Centre Paramédical » (`paire.png`) ; fichier toujours 389 x 487 px pour 358 CSS px (flou à 2x), non corrigeable sans autre source |

## Mesures (tout confirmé stable)
Build OK. 0 erreur console, 0 requête en échec, 0 image cassée sur 5 pages x 2 largeurs. scrollWidth = fenêtre (1440 et 390) partout ; les seuls enfants hors fenêtre sont les photos à l'intérieur des `.bande` défilantes (voulu). 1 `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives », JSON-LD `Restaurant` sur chaque page (6 jours d'ouverture, mardi fermé, conforme à `donnees.json`). Axe : 0 violation ; 13 à 26 nœuds `color-contrast` « à vérifier » par page (fonds en dégradé/animés, même situation qu'en passe 1, 0 violation). 24 liens internes à 200, 0 mort, 0 ancre cassée ; externes = Google Maps, Facebook, Instagram, TikTok du dossier, `kyngroup.be`, `tel:+3281138853`. LCP mobile (CPU x4 + 4G, deux passes) : accueil 2024 et 2084 ms, carte 1044 et 1076, histoire 1052 et 1092 ; CLS 0,000 partout. Reduced-motion : 0 texte à opacité < 0,5 sur l'histoire.

Scores /10
- Design 8 : concept et rythme noir / bordeaux / crème tenus (`home/planche.png`) ; hero toujours sur la photo du parking, la moins flatteuse.
- Usabilité 9 : bandes atteignables et défilables au clavier avec focus or visible, 0 violation axe, téléphone et réservation dès le hero.
- Créativité 8 : ticket, rideau « De 1 à 53a » (`d-90-transition-b/c`), 404 propre au lieu ; inchangé.
- Contenu 7 : prix et faits exacts, mais une formule du parking invente une procédure et la méta de l'histoire garde l'affirmation extérieure non marquée.
- Technique 9 : build OK, 0 erreur, 0 débordement, 0 violation axe, CLS 0, LCP mobile ~2,0 s au pire (accueil, sous 2,5 s).

## Findings
0 F0 · 0 F1 · 1 F2 · 3 F3.

**F2-1 · « nous appeler » : procédure absente du dossier**
`src/pages/reservation.astro:40` : « Parking : non précisé, nous appeler. » Le dossier dit « Parking, transports : inconnus » (ligne 25) ; il n'établit pas que le restaurant renseigne sur le parking par téléphone (seule la réservation par téléphone est établie). C'est la catégorie « procédure déduite » des leçons communes. Correction : « Parking : non précisé. » (ou « à confirmer »), sans inviter à appeler.

**F3-1 · Méta description de l'histoire : l'affirmation extérieure reste non marquée**
`src/pages/histoire.astro:7` : « Ko Lanta, nom d’une île thaïlandaise, … » (rendu dans `<meta description>` et OG). Le chapeau est marqué illustratif, pas la description. Correction : « Ko Lanta, restaurant thaïlandais Asian fusion à Wépion, face à la Meuse : la maison, la salle, la cuisine. »

**F3-2 · Redondance « Parking. Parking : »**
`src/pages/reservation.astro:40` : le libellé `<strong>Parking.</strong>` est suivi de « Parking : non précisé… » (vu sur `r-focus` : « Parking. Parking : non précisé, nous appeler. »). Correction : « Parking. Non précisé. »

**F3-3 · Photo d'enseigne encore partagée avec le panneau voisin et sous-définie**
`src/pages/histoire.astro` (`.paire__a`) et `src/styles/site.css` (`.paire__a img`) : à 390 px le cadre carré de 358 px montre en haut « Centre Paramédical de Wépion » sur environ 40 % de la hauteur (`paire.png`, gauche) ; fichier 389 px de large. Correction possible : `object-position: 50% 100%` ou `aspect-ratio` 4/3 plus bas pour ne garder que le panneau bordeaux et or ; la définition ne se règle pas sans autre source.

Notes (non retenues comme défauts) : ticket d'en-tête qui change toutes les 1,5 s, `aria-hidden`, décoratif (WCAG 2.2.2 discutable sans bouton pause, à surveiller) ; `skipLinkFirst: false` du QA est le faux positif connu (le lien « Aller au contenu » est le premier arrêt, 12 arrêts sur l'accueil) ; la capture « 404 » du QA est la réponse brute de serve.mjs, la vraie `404.html` a lang, title, h1, 0 violation.

## Ce qui est bien (à ne pas casser)
1. Le concept « Dites un chiffre » traverse tout le site (ticket, numéros, rideau, 404) ; 56 plats et 2 menus sans écart de prix, plat 31 corrigé.
2. Bandes de photos mobiles désormais accessibles (région nommée, focus or, défilement clavier) sans changer leur allure ; en-tête mobile opaque et lisible.
3. Technique propre : CLS 0, LCP mobile ~2,0 s, 0 lien mort, JSON-LD avec horaires, mention KYW + un seul logo + noindex sur chaque page, 0 violation axe à 2 largeurs.
