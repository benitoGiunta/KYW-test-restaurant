# d07 « Maison en coupe » : conception

## Concept Card
- Idée : un propriétaire pense en parties de sa maison, pas en corps de métier. La maison dessinée sert de sommaire.
- Métaphore : la maison de poupée ouverte, où l'on montre du doigt la partie à refaire. Verbe de mouvement : déplier.
- Moment : toucher une partie la remplit de son aplat et ouvre son panneau (inclus, photos, devis pré-rempli).
- Test de généricité : chaque partie renvoie à des inclus réels du client ; sans eux, le dessin est vide.

## Système
- Fond #E9EEF0, papier #F8FAFA, encre #1F2421, vert d'eau (focus) #1F7A62.
- Vert d'eau #2E9C7E réservé à l'action « Décrire ces travaux » (jury 1). La partie choisie prend son aplat : bouton
  actif (aplat + filet d'encre bas), pastille active (aplat, trait 3 px), bandeau du panneau (aplat à 45 % sur encre). Les boutons de partie portent une pastille numérotée à l'aplat
  de leur partie (légende du dessin). Partie ouverte par défaut : toiture (sauge), révision heros du 24/12.
- Aplats : toiture #C4BD8C (lichen), murs #C27B5E, intérieur #4A5560 (texte blanc), dalle #9FB0BA, terrasse #E3D2B0,
  annexe #B6A8D0 (lavande) ; jury 1 : plus aucun aplat voisin du vert d'action. Texte d'encre sur les cinq aplats clairs.
- Gloock 400 (titres, -0.01em), Figtree 400/600 (texte). Fichiers dans public/fonts (font.mjs, Google Fonts).
- Grille : accueil 3/5/4 (titre, dessin, panneau) à partir de 1100 px ; 2 colonnes de 700 à 1099 ; 1 colonne dessous.
- Rayon 12 px (panneaux, photos), 8 px (boutons, champs). Filets d'encre. Aucune ombre.
- Mouvement (M1, sans moteur) : dépliage de la maison au chargement, épinglage sticky 150 vh ≥ 1100 px avec six paliers
  (toiture 0 %, intérieur 50 %, annexe 100 %), aplats en fondu, panneau en tiroir, survol = la partie sort de son axe.
  Mouvement réduit : pas d'épinglage ni d'animation, toiture active, le reste au toucher. Aucune entrée sous la maison.

## Wireframes
    Accueil 1440                              Accueil 390
    [nom]      [liens] [tel] [Décrire]        [nom] [Appeler][Devis][Menu]
    | h1        | maison au trait | panneau |  h1 (3 lignes) / sous-titre / action
    | sous-titre| 6 pastilles     | inclus  |  maison / 6 boutons / panneau
    | action    | 6 boutons       | photos  |  (pas d'épinglage)
    ---- 4 groupes de réalisations (petite maison + titres) ----
    ---- méthode en 3 colonnes ----
    ---- [texte, tel, maison] | [formulaire] ----

    Index réalisations : h1 + 4 ancres ; par groupe [maison 160 px + titre] puis cartes photo.
    Fiche : [fil, h1, type, texte] | [maison, parties remplies] ; grille de photos ; travaux concernés.
    Service : [h1, résumé, inclus, capacité, action] | [dessin zoomé sur aplat] ; photos ; liées ; 2 questions.
    Devis : h1 ; [maison = premier champ, 6 boutons, formulaire] | [tel, e-mail, adresse, horaires] ; 3 étapes.
    Entreprise : [h1, fondateur] | [maison entière remplie] ; équipe en lignes ; capacités ; engagements ; faits.
    Zone : [h1, réponse, 4 entrées, siège, actions] | [schéma au trait sans échelle] ; 2 questions.
    404 : [titre, liens] | [maison sans aplat].

## Consignes de construction : comment elles sont tenues
- 25 ans : uniquement « Eric Depasse, fondateur, compte 25 ans d'expérience » (/entreprise/), lu dans metier.ts.
- Gratuité du devis : une fois par page au plus (texte de méthode). Aucun bouton « Devis gratuit ».
- Aucun délai, visite offerte, garantie légale, aide fiscale, commune, année, surface, durée ou budget de chantier.
- Photos : Cliche.astro (sujet d'actifs.json, statut selon `phase`, titre de réalisation, largeur max ≤ 640 px).
  annexe-05 à 1:1 dans le panneau (< 320 px à 1440) ; neuf-01 absente de l'accueil.
- Personnes en lignes (Personne.astro) ; ni compteur, ni étoiles, ni icônes d'outils.
- Dessin : géométrie 3D projetée sur une seule grille à 30°, traits non-scaling, maison générique sans cote.
- Six parties (data/parties.ts) et services associés conformes ; ordre toiture, murs, intérieur, dalle, terrasse, annexe (jury 1) ; « toiture » active au repos (révision heros 24/12).
- Zones = boutons clavier (role, tabindex, aria-pressed) + liste de boutons texte équivalente.
- Fond #E9EEF0 (le « fond sable » du concept est périmé).
- « Décrire mon projet » visible sans défiler à 1440×900 et 390×844.
