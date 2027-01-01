# Revue raw-skills · La Ferme Blanche d'Asie · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 4 · F3 : 7)

Lecture en une ligne de l'idée du site : on mange autour du plateau tournant (salle ronde, disques, numéros réels de la carte). Passe 2 : la lecture n'est pas à l'aveugle.

Base : QA-revue2.md et ses planches (accueil, carte, 404), plus un contrôle ciblé du `dist/` servi sur 4617 (arrêté) : 5 pages (/domaine/, /infos/ et 404.html compris) à 320, 360, 390, 768, 960, 1024, 1101, 1180, 1280, 1440 et 1920 px avec défilement.

Mesures : 0 débordement horizontal, 0 erreur console, 0 requête en échec, axe 0 violation (5 pages à 390 et 1440), 0 lien interne mort, 56 prix de la carte contre donnees.json : 0 écart, noindex, logo KYW et mention sur les 5 pages, JSON-LD présent.
Le `pageerror` « ViewTransition opt-in disabled » du QA (accueil, carte) ne se reproduit pas (clics entre pages et retour, 1440 et 390, lents puis rapide : 0 erreur) ; tenu pour un effet de la capture de transition.

## Corrections de REVISION-1
| id | état | preuve |
|---|---|---|
| F1-1 | tenu | scrollWidth = fenêtre à 960, 1024, 1101, 1180, 1440 |
| F1-2 | tenu | idem pendant le défilement à 320, 360, 390, 1440 |
| F1-3 | tenu | capture 390 : h1 sous le disque, sans rectangle |
| F1-4 | tenu | 1440 : prix et « dès 2 personnes » au centre du plateau |
| F1-5 | tenu | accueil : « À partir de 2 personnes », plus d'énumération |
| F1-6 | tenu | grep dist : 0 « au crevette », « basilic thai », « tipan », « St-Jacques » |
| F1-7 | tenu | axe 0 ; rail focalisable, contour 3 px, flèche droite défile (0 → 281 à 390) |
| F2-1 à F2-6 | tenus | n° 109 une fois ; pastilles de rubrique retirées ; phrases supprimées ; « La salle principale » ; « Schéma illustratif » ; axe 0 sur /infos/ |
| F2-7 | tenu | couronne lisible, non coupée à 1440, « Scampis à l'ail » une fois |
| F2-8 | partiel | voir N1 |
| F2-9 à F2-12 | tenus | h1 en 3 lignes à 1024 ; surtitre mobile visible ; en-tête 76 px à 320-390 ; axe 0 |

## Scores /10
- Design : 7 (disques et fonds alternés tenus sur 5 pages ; la photo du wok et l'en-tête à 768 détonnent).
- Usabilité : 8 (aucun débordement de 320 à 1920, téléphone et horaires immédiats).
- Créativité : 7 (plateau tournant, tour de table, plan rond issus du lieu).
- Contenu : 8 (56 prix exacts, fautes de noms de plats corrigées ; restent des détails F3).
- Technique : 8 (axe 0, CLS 0, LCP mobile 956 ms d'après le QA).

## Findings

### F2 mineur
- N1 (reste de F2-8) /carte/, « Canard, scampis et casserole » : le wok est désormais visible mais en bouillie floue et pleine d'artefacts à 380 px (source très sombre poussée à `brightness(2.8)` et `scale: 1.25`). `src/pages/carte.astro:64,134`. Correction : retirer cette photo (liste seule ou photo de table), ou la réduire et limiter la luminosité à environ 1,4.
- N2 /domaine/, photo d'ouverture : filigrane tiers « Find Your Place · Réception, Réunion, Séminaire, Mariage » visible en bas à droite à 390 px, « Place » à 1920 px. Il est présent sur les 8 photos de salles et d'extérieur des sources ; les disques le masquent, pas ce rectangle. `src/pages/domaine.astro:6` (`04-facade-jardin.jpg`). Correction : recadrer le bas du fichier à l'import.
- N3 /domaine/ à 768 et 1024 px : le cadrage de la photo d'ouverture coupe entièrement le kiosque, alors que le h1 annonce « un kiosque » juste à côté (visible à 390 et 1920, partiel à 1440). Correction : `object-position` à gauche entre 761 et 1440 px, ou photo empilée sous 1100 px.
- N4 En-tête de 761 à 779 px (iPad portrait à 768 compris), toutes les pages : « Réserver » passe seul sur un second rang à gauche, en-tête collant de 112 px au lieu de 72. Signalé par la révision, non traité. `src/styles/global.css`. Correction : resserrer la navigation ou étendre la disposition mobile jusqu'à 780 px.

### F3 finition
- F3-1 Liens du pied : 19 px de haut en mobile, 22 px en bureau (l'espacement suffit pour WCAG 2.5.8).
- F3-2 /infos/ « Parking privé, Salle climatisée, Service rapide. » : majuscules après les virgules.
- F3-3 Détails absents du dossier : « plats sautés au wok » (`carte.astro:21`), « Au bout de l'allée » (`domaine.astro:24`).
- F3-4 Accueil, avis : la marque de citation reste un petit triangle rouge qui ressemble à un défaut.
- F3-6 Navigation « Venir » peu parlante pour qui cherche les horaires.
- F3-8 Images OG en police de substitution (DejaVu au lieu de Cinzel).
- N5 /carte/, n° 50 : « 18,50 € par personne » puis « À partir de 2 personnes, prix par personne. » (répétition).

## Ce qui est bien (à ne pas casser)
1. Héros bureau et mobile : salle à plateau tournant en disque, nom, « Réserver une table » et adresse dans le premier écran.
2. Carte complète en HTML, numérotée, prix exacts, index collant, aucune pastille ambiguë.
3. /infos/ : numéro en grand, horaires midi et soir clairs, plan signalé comme schéma.
