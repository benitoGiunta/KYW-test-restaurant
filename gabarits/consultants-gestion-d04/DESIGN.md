# d04 « La main passe » : design

## Concept Card
- Idée : cinq passations de references[] ; à gauche (ivoire) qui cède, à droite (nuit) qui reprend, entre les deux le verbe de la source sur un filet framboise (le témoin).
- Métaphore : le relais. Verbe de mouvement : transmettre. Ton C2, gamme G1. Parcours V1 (entretien), secondaire V5.
- Moment : la passation Omega Group, « Petros Ioannou » | « Jérémy Busiau », « transmet les rênes à ».
- Étalon : matrix.vc (tenue de l'écran partagé), avec de grands noms serif à la place du manifeste en petit corps.

## Système
- Palette : ivoire #F2EEE6 (cédant), nuit #1D1A24 (repreneur, encre), framboise #C2285B (témoin, ligne de partage). Survol du bouton principal #9A1C47.
- Typo (public/fonts, Google) : Newsreader variable 300-500 (titres, noms, verbes, opsz auto) ; Hanken Grotesk variable 400-600 (texte).
- Grille : partage 50/50 à partir de 900 px, bandeau de tête clair sur toute la largeur, listes à filets ailleurs. Rayon 0, aucune ombre, aucune carte.
- Mouvement (M2) : en phase 1, entrées du socle (data-motion) sur les listes seulement. Signature en phase 2.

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
- Premier entretien : seul « sans engagement ». Chèques-entreprises : sous Thierry Dehout seulement. FUSACQ : libellé complet + « chiffre déclaré par le cabinet », en texte.
- Registre : titre, opération, secteur, rôle si connu ; aucun montant.
- Méthode : cinq methode[].titre dans l'ordre sur /cabinet (et les fiches), textes sans durée ni livrable.
- Atouts toujours précédés de atouts_intro. Bureaux au numéro de Namur : sans numéro. Études de cas dépliées dans l'index, pas de page par cas.
- Épinglage : aucun en phase 1 ; phase 2 : 150 vh au plus, ou aucune piste.
