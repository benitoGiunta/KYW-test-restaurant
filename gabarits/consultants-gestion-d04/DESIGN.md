# d04 « La main passe » : design

## Concept Card
- Idée : trois passations de references[] (cinq jusqu'à la révision 1) ; à gauche (ivoire) qui cède, à droite (nuit) qui reprend, entre les deux le verbe de la source sur un filet framboise (le témoin).
- Métaphore : le relais. Verbe de mouvement : transmettre. Ton C2, gamme G1. Parcours V1 (entretien), secondaire V5.
- Moment : la passation Omega Group, « Petros Ioannou » | « Jérémy Busiau », « transmet les rênes à ».
- Étalon : matrix.vc (tenue de l'écran partagé), avec de grands noms serif à la place du manifeste en petit corps.

## Système
- Palette : ivoire #F2EEE6 (cédant), nuit #1D1A24 (repreneur, encre), framboise #C2285B (témoin, ligne de partage). Survol du bouton principal #9A1C47.
- Typo (public/fonts, Google) : Newsreader variable 300-500 (titres, noms, verbes, opsz auto) ; Hanken Grotesk variable 400-600 (texte).
- Grille : partage 50/50 à partir de 900 px, bandeau de tête clair sur toute la largeur, listes à filets ailleurs. Rayon 0, aucune ombre, aucune carte.
- Mouvement (M2) : entrées du socle (data-motion « monte ») sur les listes ; signature `data-motion="passations"` (motion/passations.ts, styles/signature.css).

## Signature (phase 2)
- Bureau (≥ 900 px et ≥ 600 px de haut) : `.est-epinglee` ; scène collante 100svh (ivoire | nuit, ligne framboise pleine hauteur), piste CSS de 145 vh (5 × 29 vh). Une passation par cinquième de course ; --t de 0 à 1 sur 80 % du cinquième puis repos. Le filet se tire depuis la marge gauche, le verbe le porte (piste translatée de t × 100 %, verbe de −t × 100 %) : 0 % au bord gauche sous le cédant, 50 % centré sur la ligne de partage, 100 % au bord droit. Repreneur gris → pleine encre (seconde moitié), entreprise, secteur et précision posés à la fin. Passation suivante en fondu (0,45 s). Titre h2 visible et jauge de cinq traits en haut à gauche. Noms au grand corps min(clamp(2,5 → 5 rem), 12,5cqi), toujours sous le h1.
- Mobile : `.est-relais` ; pas d'épinglage ; par passation, scrub de « top 85 % » à « top 45 % » du témoin : filet vertical qui descend (scaleY), verbe qui glisse de 2,75 rem jusqu'à la ligne, repreneur gris → encre.
- Clavier : un lien d'une passation masquée ramène la course sur elle (focusin). Sans JS ou en mouvement réduit : les cinq paires en flux, état de repos.
- Survol : ligne de liste survolée = filet framboise tiré sur son bord haut ; liens soulignés framboise (encre sur nuit) ; bouton enfoncé de 1 px. Mouvement au repos : aucun, par choix (le calme de la passation ; rien ne bouge sans le geste du visiteur).

## Pages intérieures (phase 2b)
- Témoin intérieur (Temoin.astro) : le verbe arrêté à la jonction des deux fonds, axes inversés par rapport à l'accueil (bureau : en haut de la ligne de partage, filet qui descend ; mobile : filet horizontal sur la jonction). Verbes : « soutenues par » (/expertises), « la main passe » (fiches), verbe de chaque cas (/etudes-de-cas), « tiennent le relais » (/cabinet), « à vous la parole » (/contact), « en confiance » (/proposition), « par ici » (404, au pied de la ligne).

## Wireframes
Accueil
    [en-tête : Closing · liens · téléphone · Demander un entretien]
    [ivoire] h1 Transmission d'entreprise à Namur : céder, reprendre / sous-titre ........ [bouton]
    | Transmet : Petros Ioannou        | Reprend : Jérémy Busiau      |  x5
    |   ───── filet ───────[ verbe framboise ] sur la ligne ─────     |
    [ivoire] De quel côté de la table : 3 lignes
    [nuit] 4 autres opérations + chiffre FUSACQ
    [ivoire] équipe : noms seuls
    [nuit | ivoire] invitation
390 : cédant en haut (clair), témoin (filet vertical), repreneur en bas (nuit).

Intérieures
    /expertises      tête ; | Transactions (ivoire) | Conseil financier (nuit) | ; moment ; suite
    /expertises/[id] tête ; | Avant | Avec Closing | ; opérations de même type ; méthode ; suite
    /etudes-de-cas   tête ; 9 x | contexte | intervention + résultat | ; registre ; suite
    /cabinet         tête ; | colonne collante : fondation, approche, atouts | portraits | ; méthode ; bureaux ; publications ; suite
    /contact         tête ; | coordonnées, 2 questions | formulaire V1 |
    /proposition     tête ; | consigne de confidentialité | formulaire V2 |
    404              | Cette page a changé de mains | liens |

## Test de généricité
Les dix noms et les cinq verbes viennent des références de Closing : aucun autre cabinet n'a ces paires.

## Consignes de construction, façon de les tenir
- h1 plus grand texte, métier et Namur, posé sur un seul fond (bandeau ivoire) ; téléphone en en-tête (« Appeler » sous 1280 px).
- Noms entiers, un span par personne ; --t-nom toujours inférieur à --t-xxl.
- Verbe 24 px, ivoire sur bloc framboise (4,8:1), lisible à cheval sur les deux fonds ; aucun texte courant framboise sur nuit.
- Verbes et noms dans src/data/contenu.ts ; Fidusud : « cession à » puis « À la direction opérationnelle » ; Petros Ioannou et Yves Dauginet : précision « accompagnera » / « restera activement impliqué ».
- Accueil typographique ; portraits sur /cabinet seulement, bornés par Portrait.astro (max largeur_max, 320 px).
- Premier entretien : seul « sans engagement ». Chèques-entreprises : sous Thierry Dehout seulement. FUSACQ : « 23 transactions M&A en 2025 · top 20 FUSACQ », sans mention de provenance (revue de collection, F0).
- Registre : titre, opération, secteur, rôle si connu ; aucun montant.
- Méthode : cinq methode[].titre dans l'ordre sur /cabinet (et les fiches), textes sans durée ni livrable.
- Atouts toujours précédés de atouts_intro. Bureaux au numéro de Namur : sans numéro. Études de cas dépliées dans l'index, pas de page par cas.
- Épinglage : aucun en phase 1 ; phase 2 : 150 vh au plus, ou aucune piste.

## Révision 1 (jury p1, 25/12)
- Accueil : 3 passations (Omega, Denis, Yvelec) dans la piste de 145 vh (~48 vh chacune) ; repère « n / 3 » + traits, titre et jauge en bas de la scène ; passation ancrée en haut (témoin dans le premier écran à 1440×900) ; noms toujours crème, entreprise dans le sur-titre du cédant et sous le repreneur à chaque état ; une passation éteinte sort de la scène (translate 110vh) après son fondu.
- h1 : surtitre « Transmission d'entreprise à Namur » dans le h1, voix « De main en main ».
- Témoin intérieur seulement là où « gauche | verbe | droite » fait une phrase : études de cas (casPhrases, l'entreprise sujet), cas réels des fiches (casFiches), « la main passe » des fiches, 404. Retiré de /expertises, /cabinet, /contact, /proposition.
- Corps 18 px à 1440 (--t-texte) ; colonnes courtes `.collant` (sticky ≥ 900 px) ; registres groupés par année et repliés après 8.

## Révision finale (revue de collection, 25/12)
- Passation épinglée en diagonale, dans l'ordre de lecture : cédant en haut à gauche (prénom / nom à l'échelle d'affiche, min(8,5vw, 15svh − 2rem), plafond 8,5 rem), témoin au milieu (entreprise et verbe), repreneur en dessous à droite ; faits du cédant sous le témoin à gauche, « Le rôle après » en bas à droite. Duo de repreneurs : une ligne par personne, corps réduit.
- Le panneau sombre (::before de la passation, fond de scène ivoire) et les blocs du repreneur arrivent ensemble depuis le bord droit pendant que l'entreprise traverse (--p = --t ; décalage (1 − p) × 50vw, coupé par la scène) : le texte clair reste toujours sur son panneau.
- La première passation se joue d'elle-même à l'entrée de la scène (1,8 s, une fois) ; la course épinglée garde 20 % de repos sur elle puis une part égale pour chacune des suivantes.
- Sans mouvement (réduit ou sans JS) ≥ 900 px : même diagonale au repos (fond ivoire | nuit sur la passation).
- Études de cas : rôle de Closing (transactions[].role + le fait de l'intervention, sans « a eu le plaisir »), puis « L'entreprise » (contexte) ; côté nuit, le repreneur et « L'issue » (resultat) ; R-Medic sans issue (fait de la source sous le repreneur).
