# Yves Printz, variante awwwards : DESIGN

## Brief
Sujet : Yves Printz, avocat au barreau de Namur depuis 1987, seul avocat présenté, cabinet à Salzinnes, six matières, honoraires publiés.
Publics : particuliers (famille, bail, voisinage, pénal), entreprises et administrés, personne pressée par une citation, confrère ou notaire qui oriente.
Métier : appeler, écrire, prendre rendez-vous, trouver sa matière, venir rue Patenier.
Ressources : portrait (640 x 480, jamais agrandi), trois photos du bureau, logo, textes du site.
Contraintes : statique, base /yves-printz/awwwards/, déontologie avocat. Absents, donc sections retirées : horaires, langues, accès, PMR, aide juridique, publications, FAQ. Consultation en ligne écrite non reprise.

## Trois concepts
Notes 1 à 5 (originalité, adéquation, faisabilité, portabilité : bas = mieux).
1. **La même farde** (territoire : matière du métier). Le dossier garde son nom sur la tranche, les matières sont ses intercalaires. Grille : un seul dossier, onglets décalés. Verbe : feuilleter. Typo : serif de greffe et grotesque. Palette : photos du bureau. Signature : intercalaires empilés (motion.md, sticky stack). Ancre : « L'avocat que vous avez choisi sera toujours celui qui s'occupera de votre dossier. » 4 / 5 / 5 / 2. **Retenu** : il porte la structure de toutes les pages et ne gêne pas l'appel.
2. **Le plateau de verre** (lieu). Chaque titre a son reflet, comme sur le bureau. Verbe : refléter. Signature : reflet en clip-path. Ancre : la photo du bureau. 3 / 3 / 4 / 3. Écarté : n'existe presque que dans le hero ; fournit le fond vert pâle.
3. **L'atelier** (métaphore du travail). Cabinet « artisan » : chaque bloc coté et mesuré comme une pièce d'établi. Verbe : ajuster. Signature : cotes tracées. Ancre : « en contrôlant parfaitement sa taille ». 4 / 3 / 4 / 3. Écarté ; fournit le titre de la section des valeurs.

Test de l'échange : « Votre dossier ne change pas de mains » ne vaut que pour un cabinet à un seul avocat qui l'écrit lui-même. Un autre avocat seul pourrait l'emprunter : l'ancre (citation exacte, photo de la farde verte) limite ce risque.

## Concept Card
Idée : un seul dossier à votre nom, tenu par la même personne ; les six matières en sont les intercalaires.
Métaphore : la farde verte posée sur le bureau.
Signature (et recette) : intercalaires qui se rangent les uns sur les autres en gardant leurs onglets (motion.md, sticky stack ; CSS sticky déjà en place, chorégraphie en phase 2).
Émotion (3 premières secondes) : quelqu'un de précis s'occupera de moi.
Verbe : feuilleter.
Capture : la farde verte à mi-défilement, trois onglets visibles.
Ancre : « L'avocat que vous avez choisi sera toujours celui qui s'occupera de votre dossier. »
Théâtre : loader non (une personne pressée veut le numéro) ; GL non (le papier se range, il ne se déforme pas).

## Système
Palette (bureau photographié) : ground #E9EEEB (plateau de verre), ink #12241D, muted #46594F, line #B3C4BB, accent #A32F1A (rouge du tableau), curtain #1F4D36 (farde verte) ; feuille #F8FAF9.
Typo : Gambetta 500 (titres, onglets exceptés), Switzer 400 et 600 (corps et interface). Échelle fluide dans tokens.css ; corps de 17 px au moins.
Grille : 12 colonnes, lignes fortes au tiers et aux sept douzièmes. Espacements : serré, courant, ample (.bloc, .bloc--serre, affiche). Rayon unique 3 px.

## Plan de composition
Accueil : [titre 7 col | photo 5 col] ; farde pleine largeur (signature) ; [porte-manteau 4 | énoncé et valeurs 7] ; [titre 4 | parcours daté 7] ; honoraires (index) ; appel (feuille sombre, numéro géant).
Matières : chapeau, farde complète. Cabinet : portrait et parcours, fonctions, photo large, valeurs. Honoraires : règles, table des frais, débours. Rendez-vous : numéro géant sur farde, adresse et formulaire mailto. 404 : intercalaire vide.
Mobile 390 : une colonne, navigation en bande défilante, intercalaires non collants aux onglets toujours décalés.
Test de généricité : le réflexe serait « hero photo plein cadre et grille de six cartes à icônes » ; remplacé par la farde.

## Mouvement prévu (phase 2)
Easing ease.out et ease.soft de l'engine ; 0,5 à 0,9 s. Hover : boutons (fond encre), liens texte (soulignement épaissi, accent), onglets (soulèvement de 4 px). Repos : immobile, sauf l'onglet de la matière courante ; à décider et motiver.

## Sur-utilisation de la skill
- [x] 1 Trois concepts notés, ancre, échange : § Trois concepts.
- [x] 2 Aucun exemple travaillé : § Trois concepts.
- [x] 3 Concept Card avec verbe : § Concept Card.
- [x] 4 Concept au pied, matières, rendez-vous, 404 : components/Appel.astro, pages/matieres.astro, rendez-vous.astro (.farde), 404.astro (« intercalaire est vide »).
- [x] 5 Signature et recette : components/Farde.astro, styles/site.css (.intercalaire sticky).
- [x] 6 Palette par rôle, références réelles : styles/tokens.css.
- [x] 7 Aucun défaut à éviter (ni crème et terracotta, ni marine et or, ni eyebrow, ni 01/02) : tokens.css, pages.
- [x] 8 Généricité : § Plan de composition.
- [x] 9 Sélection et focus (engine.css), favicon (public/favicon.svg), OG (public/og.png), pied composé (Appel.astro), 404.
- [x] 10 Polices : public/fonts (3 fichiers, 2 préchargés).
- [x] 11 Échelle unique : tokens.css --t-*.
- [x] 12 Display réglé : site.css .display, .h1.
- [x] 13 Corps et interface : --t-body, --t-s.
- [x] 14 Typographie française : insécables dans data/site.ts (téléphone, montants).
- [x] 15 Grille et lignes fortes : site.css .grid.
- [x] 16 Une famille de section par page : pages/index.astro.
- [x] 17 Hero en 3 s : mesure 1440x900, 1280x720, 1024x768, 390x844, boutons visibles (.logs/yp-aw-mesure.log).
- [x] 18 Mobile recomposé : media queries de site.css, scrollWidth 390 sur les 7 pages.
