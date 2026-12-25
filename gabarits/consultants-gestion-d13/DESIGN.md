# d13 · Carnet d'acquéreurs

## Concept Card
- Idée : le carnet d'adresses qu'on ouvre aux repreneurs. Une question, un champ, une porte.
- Signature (révision finale, 25/12) : l'outil « 29 Votre opération » ouvre l'accueil dans l'aplat bicolore (titre sur l'encre | inscription sur le violet, onglets reprendre / céder qui règlent question, promesse, mention, succès et registre sous le pli) ; les lignes 26, 27, 28 du registre montent au pied de la colonne d'encre et la ligne 29 « Votre opération » (pointillés) ouvre le panneau violet ; e-mail validé, la ligne 29 s'encre de gauche à droite (clip-path, 500 ms) et porte l'e-mail, la confirmation s'affiche sur place, le panneau reste violet (jury final 2).
- Émotion : opportunité. Voix C3 (complice, directe), ton concis et technique. Gamme G1. Parcours V1 (entretien), V2.
- Verbe de mouvement : inscrire. Code M1 (CSS + IntersectionObserver) ; transition de page en phase 2.

## Système
- Palette : fond `#F4F4F2`, encre `#16162A`, indigo `#3B2FB8` (texte tapé, curseur, questions, liens actifs), bande et calque de montée en encre `#16162A` (`--c-bande`, planche des heros tour 1 : l'aplat indigo était trop proche du formulaire bleu de d08), texte discret sur la bande `#C9CCD6`, indigo clair `#DAD7F5` (balayages, bande claire), filet `#C9CCD6`, discret `#45455E`.
- Typo : DM Mono 500 (titres, questions, boutons de bande), DM Sans 400-600 variable (texte). Google Fonts, auto-hébergées.
- Grille 84rem, marges fluides ; rayon 0, aucune ombre, filets pour les listes ; champ et bouton soudés.
- Hiérarchie de l'accueil : h1 (6rem max) > question (4,5rem max) > promesse.
- Imagerie : typographie ; portraits en vignettes de 200 px au plus sur `/cabinet`.
- Mouvement : M1 ; encrage de la ligne 29 de l'outil (500 ms), question tapée lettre à lettre ; plus de transition de vue entre documents (révision finale).

## Wireframes
```
ACCUEIL                         FICHE (acquisition)             ÉTUDES DE CAS
[Closing  nav  tel  Entretien]  fil, h1, question | chapô, CTA  h1 | chapô
[encre: h1  | violet: 29 Votre  déroulé (filets)                [bande filtre : Tout|Vendeur|...]
 28 op. ↓   | opération, onglets méthode, « Par où commencer »  cas : titre | contexte, intervention
            | question, champs] opérations, cas, 2 articles     registre 3 colonnes
registre (suit l'onglet)
Acquisition en 2 temps          [bande inscription en pied]     CABINET
registre reprises, 2 articles                                   présentation, chiffre, méthode 5 titres,
Vous vendez ? | associés        EXPERTISES                      vignettes, atouts, bureaux,
Premier entretien               2 colonnes, question mono       publications, [bande « On en parle ? »]
                                en tête de chacune
CONTACT / PROPOSITION : h1, puis formulaire (7/12, choix vends/reprends/finance en bande) + aparté (5/12)
404 : « Vous cherchiez ? », liens, téléphone
```

## Test de généricité
L'inscription acquéreur est une offre réelle du dossier (question et promesse reprises telles quelles) ; sans elle le premier écran n'existe pas.

## Consignes du cahier et de la critique
- h1 « Conseil en acquisition d'entreprise à Namur », plus grand texte ; question une seule fois, sous-titre réduit à la promesse, contre le champ.
- « Demander un entretien » bouton d'en-tête à 1440 et 390 (deux lignes) ; téléphone en lien `tel:` partout.
- Portraits : `consultants[].photo`, vignettes ≤ 200 px ; alt = sujet d'actifs.json (composants du socle).
- Entretien : seul « sans engagement » ; aucun honoraire ni durée. Labellisation rattachée à Thierry Dehout seul.
- FUSACQ : libellé complet, sans compteur ni mention « Chiffre déclaré par le cabinet » (F0 de la revue de collection). Atouts précédés d'`atouts_intro`.
- Transactions : titre, opération, secteur tels quels, rôle seulement s'il existe ; articles datés de leur date réelle.
- Méthode : cinq titres dans l'ordre sur `/cabinet`. Inscription : formulaire interne (e-mail, nom facultatif, RGPD), sans V7.
- Inscription confirmée sur place (revue de collection : plus de redirection vers `/expertises/acquisition`). Pas de `/etudes-de-cas/[id]`.
- Grille entière à 1440 : têtes de page `.tete` (titre 7/12 | texte 5/12), sections de liste `.marge` (titre 4/12 | contenu 8/12).
