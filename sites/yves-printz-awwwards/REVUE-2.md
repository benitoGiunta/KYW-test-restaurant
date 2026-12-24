# Revue awwwards · Cabinet d'avocat Yves Printz · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 2 F2, 4 F3)

Lecture en une ligne de l'idée du site : un seul dossier dont les six matières sont des intercalaires qui s'empilent et se feuillettent d'une page à l'autre.

Base : QA-revue2 et ses deux planches (`.shots-yves-printz-awwwards-revue2/`), mesures ciblées sur 7 pages x 1440, 1024, 768, 390 et 320 px (axe complet), clavier, sans JS, mouvement réduit, menu, liens (captures dans `.shots-yves-printz-awwwards-revue2/cible/`), texte du `dist/` confronté à `donnees.json` et aux conditions générales.

## Contrôle de REVISION-1 (10 sur 10 confirmés)
| id | résultat | preuve |
|---|---|---|
| F0-1 majoration 25 % | confirmé | présente après le taux, conforme aux CGV l. 104-109 |
| F1-1 focus sous les feuilles | confirmé | Tab et Maj+Tab, accueil et Matières, 1440x900, 1280x600, 1024x768, 390x844, 320x568 : 0 lien caché |
| F1-2 mentions | confirmé | lien visible sur les 7 pages aux 5 largeurs (2 sur Rendez-vous) |
| F1-3 « un seul avocat » | confirmé | absent du texte et de og.png |
| F1-4 adresse au premier écran | confirmé | bas de la ligne à 429 px (390x844, 360x640) et 506 px (320x568) |
| F2-1 corps 17 px | confirmé | listes, onglets, navigation (reliquat dans le formulaire : F2-2) |
| F2-2 rideau | confirmé | 400 à 440 ms mesurées du clic au rideau masqué (390 et 1440) |
| F2-3 métaphores | confirmé | « Voir le droit … », « Les six matières », « Honoraires et frais » |
| F2-4 répétitions | confirmé | accueil : une phrase et un lien |
| F2-5 textes de matières | confirmé | phrases complètes, conformes à `donnees.json` |
| F2-6 pile | confirmé | onglets au pas fixe de 52 px à 1440x900 et 1280x600, avec et sans mouvement |

Ancien F3 : bande vide de la 404 non revue à l'écran (le vert occupe la fenêtre à 1440x900) ; légende TVA désormais réservée aux lecteurs d'écran (`honoraires.astro:17`) ; liens de la farde à 44 px.

## Scores /10
- Design : 7,5. Héros net, farde verte tenue, pile désormais régulière (`cible/pile-1440x900-matieres.png`).
- Usabilité : 8,5. Téléphone et adresse au premier écran, focus jamais masqué, 19 liens et ancres internes sans erreur.
- Créativité : 7. La farde porte le contenu ; Cabinet, Honoraires et Mentions restent des listes à filets.
- Contenu : 8. Faits traçables, conditions d'honoraires complètes ; typographie française inachevée (F2-1).
- Technique : 8,5. axe 0 sur 35 cas, 0 erreur console, 0 débordement, CLS 0, LCP mobile 892 ms (QA).

## Findings

### F2
- **F2-1 · guillemet orphelin dans un titre de l'accueil.** `src/pages/index.astro:40`. À 360, 390, 412 et 1024 px, « s'affiche seul en fin de ligne, « artisan » passe à la suivante (`home/planche.png`, `m-05`). À 320 px, un « : » ouvre aussi une ligne dans le texte Droit de la famille. 34 espaces sécables avant la ponctuation ou dans les guillemets restent dans le `dist/`. Correction : U+00A0 dans « » et avant « : ; ? ! » (`index.astro`, `site.ts`, pages).
- **F2-2 · formulaire sous 17 px (déontologie § 8).** `src/styles/site.css:159` et `:162`. Libellés et mise en garde de confidentialité à 15 px (légendes de photos à 13 px, `site.css:77`). Correction : `var(--t-body)` pour les libellés et `.alerte`.

### F3
- **F3-1** 84 apostrophes droites contre 1 typographique dans le texte du `dist/`. U+2019.
- **F3-2** Téléphone d'en-tête : 39 px de haut à 320 px (44 visés).
- **F3-3** `src/pages/mentions.astro:19` : le lien « code de déontologie » mène à la racine d'avocats.be. Le renvoi exigé au § 7 est présent ; pointer la page du code si son URL est vérifiée.
- **F3-4** `src/pages/404.astro:10` : « Cet intercalaire est vide. » garde la métaphore écartée ailleurs ; « Cette page n'existe pas. » est plus clair.

## Écartés après contrôle
- axe `color-contrast` et cible « la page d'accueil » du dossier `404` du QA : page inexistante servie par le serveur de capture ; `404.html` du site : 0 violation à 5 largeurs.
- « focus bloqué » sur Matières : tous les liens des feuilles sont atteints en Tab et Maj+Tab.
- Texte caché en mouvement réduit : liens du menu mobile fermé. Sans JS : aucun texte caché.
- Grep § 9 : « expertise » (débours) et « 3 % » (encodage d'URL).
- Titres absents d'une capture pleine page sans défilement : révélations non déclenchées, présentes après défilement.

## Ce qui est bien (à ne pas casser)
1. Aucun avis, chiffre commercial, promesse, « spécialiste » ni fait inventé ; mention KYW, logo, `noindex` et JSON-LD sur les 7 pages.
2. Héros : titre, chapeau, adresse, téléphone et rendez-vous au premier écran mobile.
3. Farde : focus clavier toujours visible, pile régulière, contenu entier sans JS et en mouvement réduit.
