# d12 · Roadshow (consultants en gestion, client Closing)

## Concept Card
- Idée : les sept temps de `expertises[levee-de-fonds].deroule` deviennent sept planches, suivies des quatre levées du registre, puis « Votre levée ».
- Métaphore : la tournée d'un dossier devant les investisseurs. Verbe : glisser. Émotion : élan maîtrisé. Code M1.
- Signature : la planche « roadshow » (05) prend la tête de la rangée et l'index passe de 04 à 05.
- Image fixe : 0 % planche 01, planche 05, planche 08 R-Medic.
- Références : oci (titre collé, fiches numérotées), wearecollins (rangée qui déborde), ova-investment (index et trait). Étalon : oci.

## Système
- Palette : fond #5E6B73, encre #F4F3EF, planche #E9E7E1, foncé #2F383E, accent #7FC6E0 (aplats et traits seulement, jamais un petit texte sur le fond).
- Typo (Google, auto-hébergée) : Sofia Sans Extra Condensed 700 (titres, numéros), Sofia Sans 400-600 (texte).
- Grille : accueil 4/8, titre pleine hauteur collé à gauche, rangée qui déborde à droite. Radius 0, aucune ombre, aucune inclinaison. Grain 3 % environ.
- Mouvement M1 : glissement natif (scroll-snap) + glisser souris, entrées `data-motion` ; reduced motion : planches en grille, commandes masquées.

## Wireframes
```
Accueil 1440                         Accueil 390
| h1            | [01][02][03][0.. | h1 / chapeau / bouton
| chapeau       |                  | [01      ][0..
| bouton        | < 01..12  >      | points, précédent / suivant
| À côté de la levée : 3 planches + conseil financier (4 liens)
| Associés (3 portraits) | Entretien + atouts (planche)
/expertises            titre + approche ; rangée Transactions ; rangée Conseil financier
/expertises/[id]       titre + repère ; rangée du déroulé (ou planche 01) ; premier échange ; dossiers ; registre ; méthode
/etudes-de-cas         titre + FUSACQ ; rangée des 9 cas (index) ; registre des 28
/cabinet               présentation + fiche ; méthode (5 planches) ; rangée des 11 ; bureaux ; publications
/contact               formulaire V1 sur planche ; bureaux en planches
/proposition           formulaire V2 en 3 planches (vous, société, projet) ; méthode
404                    planche « 00 »
```

## Test de généricité
Les sept étapes et les quatre levées (R-Medic, Brasserie Houppe, Carrières de la Pierre Bleue Belge, Thelis) sont celles de Closing.

## Consignes de construction
- h1 plus grand texte à 1440 et 390 ; téléphone en tel: dans l'en-tête (EnTete du socle, V1 essentiel).
- Portraits : `Portrait.astro` borne à `largeur_max` (320 px au plus), alt = sujet d'actifs.json (élidé).
- Entretien : seul « sans engagement ». Aucun honoraire, durée ni délai. Chèques-entreprises : texte de Thierry Dehout seul.
- FUSACQ : libellé complet + « chiffre déclaré par le cabinet ». Transactions : titre, secteur, rôle quand il existe.
- Aucune citation ; atouts toujours précédés de `atouts_intro` ; méthode : cinq titres sur /cabinet, phrases tirées d'exemples.json.
- Thelis et Carrières : titre et secteur seulement. Bureaux sans numéro propre : aucun numéro.
- Pas de /etudes-de-cas/[id] ; défilement vertical jamais détourné ; boutons, clavier (flèches) et index.
- Rayon 0 (réserve de la critique) ; accent jamais en petit texte sur le fond.
- Formulaires V1 et V2 du socle, avertissement de confidentialité, mention RGPD, aucun e-mail général.
