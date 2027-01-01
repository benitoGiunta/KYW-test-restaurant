# Revue raw-skills · Les Potes au Feu · passe 1

Verdict : **A_CORRIGER** (0 F0, 7 F1, 8 F2, 4 F3)

Lecture en une ligne de l'idée du site : le menu unique raconté en assiettes de couleur, avec le bœuf confit dans son assiette rouge comme objet central (DESIGN.md non lu ; ETAT.md, lu avant les captures, nomme la direction).

## Scores /10
- Design : 6. Palette, typographie et héros forts, mais le h1 mord sur l'assiette et trois assiettes sur quatre de l'accueil sont vides.
- Usabilité : 6. Navigation claire et réservation partout ; CTA sous la ligne de flottaison à 1280×720, bon cadeau sans lien.
- Créativité : 7. Le motif de l'assiette tient sur les quatre pages et la 404 ; il tourne au remplissage (disques vides, faux plan).
- Contenu : 7. Carte, prix, horaires et histoire conformes au dossier ; une condition de service inventée et les jours du midi absents de la carte.
- Technique : 8. 0 erreur console, 0 lien interne mort, 0 débordement de page (360 à 1440), CLS 0, LCP mobile 2,08 s ; une violation axe sérieuse au mobile.

## Vérifié
Build sans erreur (QA). Accueil, carte, Les Potes, infos et 404.html à 390, 768, 1024 et 1440 : axe, `scrollWidth`, erreurs, liens (tous les internes en 200). Les Potes et infos n'étaient pas dans QA-revue1.md : captures ciblées faites ici. La violation de contraste de la « 404 » du QA vient de la page brute de `serve.mjs` : `/404.html` est propre. Mention, pied KYW, `noindex`, JSON-LD `Restaurant` avec adresse et horaires : présents. Prix, horaires, téléphone, citation Michelin : exacts.

## Findings

### F1 (majeur)
1. **Accueil : trois services sur quatre sont des disques à initiale (« L », « B », « S »)** (`src/pages/index.astro:47`, `site.css:101`). Preuve : `home-1440`, planche QA `d-03-scroll`. Cela se lit comme des images manquantes, alors que la photo du bœuf confit existe (`05-plat-boeuf-confit-assiette-rouge.jpg`, 550 px). Correction : mettre la photo au 3e service ; pour les services sans photo, retirer le disque à lettre et composer la liste autrement (typographie, ou une seule grande image avec les quatre services en regard). Ne pas illustrer un plat avec la photo d'un autre.
2. **Accueil bureau : le h1 chevauche l'anneau rouge de l'assiette** (`site.css:262-265`). Mesure bord droit du texte / bord gauche de l'assiette : 736/677 à 1440, 671/602 à 1280, 537/481 à 1024. La fin de « Bistronomie » est posée sur le rouge. Correction : réduire ou décaler l'assiette (ou le corps du h1) pour laisser au moins une gouttière ; viser aussi « à quatre mains, » sur une ligne (le titre casse en quatre lignes).
3. **Accueil à 1024×768 : le trait doré barre le lien « Voir le menu »** (`site.css:266`, `.scene__trait`). Preuve : capture de fenêtre 1024×768. CONTROLE.md le dit repositionné : il ne l'est pas à cette largeur. Correction : ancrer le trait à l'assiette, jamais dans la colonne de texte ; contrôler à 960, 1024, 1280.
4. **Premier écran de l'accueil hors gabarit** (`site.css:83-91`, `261-266`). 1280×720 : bas du CTA à 734 px (bouton coupé). 360×740 : bas du CTA à 809 px. 844×390 (paysage) : h1 à 849 px, le premier écran ne montre qu'une photo rognée. Correction : borner l'assiette et le h1 par la hauteur (`svh`), mise en deux colonnes en paysage court.
5. **Mobile : rangées horizontales inaccessibles au clavier** (axe `scrollable-region-focusable`, sérieux) : `ol.rangee__assiettes` (accueil) et `.signatures__liste` (carte) à 390. Les 3e et 4e services sont hors champ, sans repère de défilement. Correction : `tabindex="0"` avec nom accessible et focus visible, ou empiler en grille au mobile.
6. **Bon cadeau sans moyen de le demander** (`src/pages/carte.astro`, section `#bons` ; `src/data/site.ts:46`). La carte dit « Demande en ligne » sans aucun lien ; l'accueil renvoie vers cette impasse par « voir les formules ». Correction : lien vers `https://www.lespotesaufeu.be/page/bon-cadeau-en-ligne.html` (chemin présent dans donnees.json) et libellé « demander un bon cadeau ».
7. **T-faux : « les deux chefs composent un menu de saison, et toute la table le partage »** (`src/pages/carte.astro:18`). Le dossier ne dit « servi à l'ensemble de la table » que pour le lunch ; rien pour le menu 4 services, et « partage » laisse entendre des plats à partager. Correction : supprimer la fin de phrase. (Classé F1 et non F0 : condition déplacée, ni métrique, ni récompense, ni témoignage.)

### F2 (mineur)
8. **Carte : les jours du midi manquent.** « Formule 3 services le midi » et « Lunch » sans « mercredi et vendredi » dans le corps de page (seul le pied le dit). Ajouter les jours à côté des prix ; idem sur la rangée de formules de l'accueil.
9. **Anneaux décoratifs derrière du texte** : tableau des horaires (infos, 1440 et 390), frise « Une table par hasard » (Les Potes, colonne 2026 et mobile), citation Michelin mobile. Sortir les anneaux des zones de texte.
10. **Disques vides décoratifs** : carte (quatre pastilles sous le chapeau, qui ressemblent à un choix de couleur ; six disques unis dans la liste du menu), accueil (assiette crème avec un trait, avant le pied, qui ressemble à une horloge ou à une image absente). La moitié droite de l'ouverture de la carte est vide et aucune photo du bœuf confit n'y figure. Remplacer les pastilles par une photo, ou les retirer.
11. **Infos : faux plan abstrait** (hachures, « N », point rouge) qui n'aide pas à trouver l'adresse, sous un titre obscur « Trouver l'assiette rouge ». Titre « Nous trouver » ; plan réel statique (OSM) ou rien, avec les deux liens existants.
12. **Infos : h1 « Avenue de la Plante, à table »** peu compréhensible, suivi de la même adresse, répétée trois fois sur la page. L'adresse s'écrit « Avenue de la Plante 4 » (dossier), pas « Avenue de la Plante, 4 » (`src/data/site.ts:6`, visible et JSON-LD). h1 proposé : « Horaires et réservation ».
13. **Les Potes : « 1er / 2e / 3e / 4e service » en surtitres** de sections d'histoire et d'équipe (`src/pages/les-potes.astro:38`) : le même code désigne ailleurs les plats du menu. Surtitre au-dessus de presque chaque titre du site : à réduire.
14. **Les Potes : la section équipe se réduit à un titre** (« Les Potes sont épaulés par Sara et Jordan ») à côté d'un trio où Jordan n'est pas identifiable ; ajouter la phrase du dossier (ils servent eux-mêmes, épaulés par la pétillante Sara et Jordan) ou fusionner avec la section précédente.
15. **En-tête collant mobile de 117 px** sur deux rangées (14 % de 844, 16 % de 740). Le compacter au défilement.

### F3 (finition)
16. Apostrophes droites dans les textes (« l'assiette », « d'une ») : passer à ’.
17. « se la raconte » deux fois sur Les Potes (h2 `les-potes.astro:64` et `site.ts:60`) ; la formule vient du client, la garder une seule fois. « L'histoire d'une rencontre » revient aussi dans le chapeau puis le premier paragraphe.
18. Logo d'en-tête : « BISTRONOMIE » illisible à 78 px de haut.
19. Les Potes : la grande photo de service a des angles droits, la photo d'équipe des angles arrondis.

## Ce qui est bien (à ne pas casser)
1. Le héros au bœuf confit en assiette rouge, fond ardoise et sérif d'affiche : identité immédiate, propre à ce restaurant, LCP tenu.
2. La carte en liste des services avec prix et suppléments fromage, claire et exacte, sur une seule composition.
3. La page infos : tableau midi/soir lisible, téléphone en très grand, un seul bouton plein par écran ; aucun débordement à toutes les largeurs testées.
