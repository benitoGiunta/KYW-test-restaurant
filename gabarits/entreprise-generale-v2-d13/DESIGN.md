# d13 « Une question à la fois » : Entreprise Depasse (Malonne)

## Concept Card
- Idée : celui qui arrive avec un projet veut le décrire tout de suite ; l'accueil lui tend la demande, une question à la fois, et le numéro s'il préfère parler.
- Métaphore : la conversation du premier rendez-vous (une question, une réponse, la suivante). Verbe : avancer. Émotion : être accueilli et guidé.
- Signature : question en très grand, réponses en blocs pleins (mosaïque 4 + 3) sur aplat nuit, encart photo du type choisi, six segments de progression.
- Étalon : loamhouse (un formulaire comme accueil). Ni photo assombrie, ni carte vitrée, ni titre à gauche et carte à droite.

## Système
- Couleurs : nuit `#12141A` (fond), nuit claire `#1E2230` (blocs), survol `#2A3044`, ambre `#E6BC4E` (choisi, envoi, progression ; texte nuit), ivoire `#ECE7DD`, secondaire `#A9ADB6`.
- Typo : DM Serif Display 400 (titres, questions, -0.01em) ; Manrope variable 400-600 (texte, formulaire). Google Fonts, `public/fonts/`.
- Grille : progression sur toute la largeur ; titre et question centrés ; mosaïque sur toute la largeur, gouttière 8 px ; encart 360 px à droite de la question.
- Radius 0, aucun filet, aucune texture, aucune photo de fond.
- Mouvement (M1, phase 2, aucun moteur) : verbe « avancer ».
  - Question qui s'écrit lettre par lettre (18 à 38 ms par lettre, 700 ms au plus, curseur ambre qui disparaît à la fin ; chaque lettre tient déjà sa place, le centrage ne bouge pas ; à la fin le libellé redevient texte simple).
  - Question suivante qui glisse en 260 ms : vers le haut en bureau, de côté à 390 (sens inversé au retour) ; blocs de réponse qui montent en cascade (55 ms) au premier affichage ; bloc choisi qui passe à l'ambre et se tasse (240 ms) avant le glissement (200 ms).
  - Encart : rideau `clip-path` (du haut en bureau, de la gauche à 390) + photo de 1,08 à 1 ; légende qui suit. À 390, l'encart passe au-dessus du compteur (vignette 112 px).
  - Segments : remplissage ambre en `scaleX` (420 ms). Compteur en ambre qui se rafraîchit à chaque étape.
  - Récapitulatif : lignes qui entrent une à une, puis les coordonnées et le bouton d'envoi. En bureau : lignes sur deux colonnes, coordonnées sur une rangée (bouton à 731 px sur 900).
  - Sous la demande : `data-motion="cascade"` (`Cascade.astro`, IntersectionObserver sans le filet de 2,5 s du socle, qui aurait tout révélé pendant qu'on remplit la demande).
  - États : survol des blocs = fond plus clair + marge ambre de 4 px qui monte ; actif = fond survol ; vignettes : photo à 1,04 et titre ambre ; liens : soulignement qui s'écarte.
  - Au repos : rien ne bouge (décision : ambiance calme, la demande attend). Reduced motion : aucune classe `motion`, même contenu, rien de masqué.

## Wireframes
```
ACCUEIL 1440
[Entreprise Depasse      Réalisations Services Entreprise Zone      0479 25 26 16]
[■■■][□□□][□□□][□□□][□□□][□□□]
               Entreprise Depasse, entreprise générale
          Votre projet à Malonne, une question à la fois        (64)
                 sous-titre (les six sujets)
                        1 sur 6
                    Quels travaux ?                             (48)  [encart 360 dès 2]
[ Construction ][ Rénovation ][ Extensions ][ Toiture ]
[  Intérieurs    ][   Extérieurs    ][      Autre      ]
               Ou appelez Eric Depasse 0479 25 26 16
-- Ce qui se passe ensuite : Échange | Devis | Chantier
-- Réalisations : 4 vignettes (une par type, 320 px au plus)
-- Questions : 5 blocs FAQ        -- Services : 6 liens
RÉALISATIONS  h1 « Quels travaux ? » + mosaïque filtre 4+3 (six services + toutes) + grille des 9
FICHE         photo cadrée | titre, texte, services ; photos légendées ; demande à la question 2 (type répondu)
SERVICE       résumé, inclus, capacité BCE | photo ; réalisations liées ; demande à la question 2
DEVIS         demande pleine page (h1) ; téléphone, e-mail, horaires ; suite ; FAQ gratuité
ENTREPRISE    texte, équipe en lignes, engagements, faits ; demande question 1
ZONE          h1 « Où se situe votre projet ? » + 4 blocs (2+2) ; adresse, horaires, FAQ
404           « Que cherchiez-vous ? » + 3 blocs pleine largeur
390           mêmes ordres ; mosaïque en 2 colonnes (« Autre » sur les deux) ; encart sous la question, vignette 112 px
```

## Test de généricité
Remplacer l'entreprise par une autre : la structure tient, mais les choix (six services), les photos d'encart, les
capacités BCE, la zone et le nom d'Eric Depasse sont les siens. Le premier écran est une demande, pas un héro photo.

## Consignes de construction et tenue
- 25 ans : rattachés à Eric Depasse seul (`/entreprise/`) ; début 2010 pour l'entreprise.
- Gratuité une fois par page : retirée de l'étape « Devis » là où la FAQ la dit ; aucun bouton « gratuit ».
- Aucun délai, visite, rappel daté, aide ni garantie ; confirmation = methode[0].texte + horaires.
- Réalisations sans lieu, date, surface ; photos légendées par `actifs.json` (sujet + en cours), titres distincts, pas d'avant/après.
- Intérieurs ≤ 640 px ; annexe-05 et neuf-01 ≤ 320 px à l'accueil ; exterieur-08 absente.
- Aucun visage ni icône ; personnes en lignes ; aucun compteur.
- Étapes = `devis.champs` ; choix = six `services[].nom` + « Autre » ; encart par type (`src/data/demande.ts`), aucun pour « Autre ».
- Envoi : formulaire du socle (validation) puis repli `mailto:` annoncé sous le bouton.
- Six segments + « 1 sur 6 » ; l'action du premier écran est la réponse (aucun bouton en plus, pas d'action d'en-tête à l'accueil).
- h1 64 px > question 48 px ; première rangée visible à 1440×900 et 390×844.
