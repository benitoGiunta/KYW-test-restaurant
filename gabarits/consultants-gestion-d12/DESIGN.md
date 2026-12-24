# d12 · Roadshow (consultants en gestion, client Closing)

## Concept Card
- Idée : les sept temps de `expertises[levee-de-fonds].deroule` deviennent sept planches, suivies des quatre levées du registre, puis « Votre levée ».
- Métaphore : la tournée d'un dossier devant les investisseurs. Verbe : glisser. Émotion : élan maîtrisé. Code M1.
- Signature : la planche « roadshow » (05), seul aplat d'accent de la rangée, arrive au centre ; le curseur de l'index glisse de 04 à 05.
- Image fixe : 0 % planche 01, planche 05, planche 08 R-Medic.
- Références : oci (titre collé, fiches numérotées), wearecollins (rangée qui déborde), ova-investment (index et trait). Étalon : oci.

## Système
- Palette : fond #5E6B73, encre #F4F3EF, planche #E9E7E1, foncé #2F383E, accent #7FC6E0 (aplats et traits seulement, jamais un petit texte sur le fond).
- Typo (Google, auto-hébergée) : Sofia Sans Extra Condensed 700 (titres, numéros), Sofia Sans 400-600 (texte).
- Grille : accueil 4/8, titre pleine hauteur collé à gauche, rangée qui déborde à droite. Radius 0, aucune ombre, aucune inclinaison. Grain 3 % environ.
- Mouvement M1 : glissement natif (scroll-snap centré) + glisser souris, entrées `data-entree` (components/Entrees.astro) ; reduced motion : planches en grille, commandes masquées.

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

## Phase 2 · signature, états, mouvement (24/12/2026)
- **Rangée centrée** : `scroll-snap-align: center`, espace de fin `50 % − planche/2 − gouttière` ; planche active = position d'accroche (centrée, bornée à la course) la plus proche du défilement (Rangee.astro, `scroll` + rAF). D'où : 0 % planche 01 au bord gauche, 50 % planche 05 centrée (écart 0 px à 1440 et 390), 100 % R-Medic centrée.
- **Planche d'étape** (`planche--etape`, accueil) : numéro, jauge du déroulé (une colonne par étape, même hauteur : faite en aplat clair, présente en aplat foncé, à venir en filet ; écart entre Préparation et Action), titre, texte. Pas un graphique : aucune valeur. Elle compose le vide du milieu des planches 01-07 à 1440 comme à 390.
- **Planche roadshow** (`planche--signature`, repérée par le nom de l'étape) : fond #7FC6E0, encre #2F383E (6,4:1).
- **États** : active = bandeau d'accent 6 px qui se déroule en haut de la planche (foncé sur la planche roadshow) + jauge qui se redresse colonne après colonne (45 ms) ; survol (pointeur fin) = bandeau à 22 %, curseur grab ; focus de la piste = contour 3 px intérieur ; un focus dans une planche la ramène au centre ; index : curseur d'accent qui glisse sous le numéro (≥ 768), points à 390 ; boutons Précédent/Suivant inversés au survol ; deux pressions de flèche = deux planches (planche visée gardée jusqu'à `scrollend`).
- **Entrées** : au chargement, les quatre premières planches entrent de la droite en cascade (80 ms), chapeau et bouton montent ; h1 jamais animé (LCP). Plus bas, `data-entree` : glisser de la droite une fois, en lot (70 ms), sans filet à 2,5 s ; élément dépassé posé sans animation.
- **390 (tactile)** : défilement natif au doigt, planche centrale pleine, voisines à `scale: 0.94` (le paquet se resserre sous le doigt), trait de progression continu (suit le doigt, pas les pas).
- **Mouvement au repos** : aucun (décision : élan maîtrisé, le grain du fond suffit).
- **Retire un accessoire** : abandon du grand numéro en filigrane (il dépassait le h1, consigne « h1 plus grand texte ») et des colonnes à hauteur croissante (lues comme un graphique de croissance, interdit par le cahier).

## Phase 2b · pages intérieures (24/12/2026)
- **Tête de collection** (`TeteCollection.astro`) : la planche d'étape de l'accueil passe à l'état « index » en tête de chaque page intérieure : une seule planche à droite du titre, numéro = rang ou taille de la collection, route = une colonne par élément (page courante pleine, écart de 1,6 rem entre familles), liens en deux colonnes (familles lues en colonnes). Jamais pleine hauteur, jamais de rangée en tête : le héros reste à l'accueil.
- **Fiche** : déroulé en planches d'étape plus basses (route en bande de 3-5 rem), numéro ≤ 3,5 rem (h1 plus grand texte).
- **Méthode** (/cabinet) : cinq planches d'étape en ligne à ≥ 1024, 2 colonnes à 640, une à 390.
- **Formulaire V2** : route de trois colonnes en tête de chaque planche de champs.
