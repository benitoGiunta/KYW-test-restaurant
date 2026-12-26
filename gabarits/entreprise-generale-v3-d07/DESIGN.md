# d07 « Maison en coupe » · design

## Concept Card
- Idée : une maison dessinée en coupe, à côté de la liste des six services ; chaque partie mène au service qui s'en occupe.
- Métaphore : la coupe d'architecte qu'on montre au client. Émotion : compréhension. Verbe : déplier.
- Signature (majeure, accueil) : coupe collante synchronisée avec le panneau et la liste. Échos : coupe miniature en tête des pages intérieures, aplat de la partie, coins 12 px, trait 1,5 px.
- Références : schaerholzbau (étalon : finesse du trait, aplats qui changent), palaraiffeisen (dessin manipulable), stillform (la maison partie par partie).

## Système
- Fond #E9EEF0, encre #1F2421, accent #2E9C7E (texte encre), sauge #A9BFA8 (toiture), sable #E3D2B0 (dalle, abords, réalisations), brique #C27B5E (baie, annexe), ardoise #4A5560 (pièces, FAQ, fins de page ; texte blanc). Jetons : `src/styles/tokens.css`.
- Gloock 400 (titres), Figtree variable 400-600 (texte), auto-hébergées. Grille 2 colonnes égales ≥ 900 px. Rayon 12 px. Aucune ombre.
- Motion M1 : CSS et IntersectionObserver, sans GSAP. Épinglage sticky 149 vh (≥ 900 × 700, filet si la scène déborde), un service par 16 % de course ; disque d'aplat derrière la coupe à la teinte de la partie ; ligne lue en aplat ; panneau qui se déplie (0,3 s). Ni entrées au défilement, ni mouvement au repos.

## Wireframes
```
Accueil 1440                              Services            Fiche service
[nom        liens  0479…  Devis]          fil, h1, chapeau    [aplat: fil h1 phrase devis | coupe]
h1 sur une ligne                          Rénover : 2 cols    ce que comprend (lignes)
sous-titre              [Devis][Services] Construire (blanc)  repère | photo
[ coupe (collante) ] [ panneau photo  ]   Aménager (sable)    déroulé (appel sur Échange)
                     [ nom, inclus    ]   devis               réalisations du service
                     [ Services, liste]                       fin ardoise
réalisations (sable, 6 cartes) / FAQ (ardoise) / Vos travaux (blanc) | coupe / pied

Index réalisations          Fiche réalisation                 Contact                  404
fil, h1, phrase             fil h1 service | coupe mini       fil, h1, phrase          h1 « Cette pièce n'existe pas »
coupe | filtres             photo (ou Sequence : la grange)   formulaire | coupe,      coupe, 2 boutons,
grille régulière            projet | travaux, galerie         coordonnées, horaires    six services
devis                       service, voisines, conseil+devis
```
390 : une colonne ; coupe, panneau, liste ; aucun épinglage.

## Test de généricité
Les six zones sont les six services de ce client, les photos et les textes de panneau les siens ; une autre entreprise aurait d'autres zones et d'autres couleurs de parties.

## Consignes du cahier
| Consigne | Tenue |
| --- | --- |
| h1 exact, fond #E9EEF0, sauge = toiture seule | `index.astro`, `tokens.css` |
| Coupe régulière 1,5 px, sans cote ni personnage, six zones | `Maison.astro` (reprise du dessin v2), `data/parties.ts` |
| Photo nette par panneau, transformation-02 à l'ouverture | `data/parties.ts` |
| Ordre Rénover, Construire, Aménager ; zone active dès 0 % | `data/parties.ts`, `index.astro` |
| Une seule coupe : l'ouverture est le début de la section | `.ouverture__grille` (l'écho « Vos travaux » en bas d'accueil est miniature) |
| Texte encre sur sauge, sable, brique et vert | `.teinte--*` |
| Pas d'âge d'entreprise, de délai, de visite, de taux, de garantie | textes relus ; méthode « devis gratuit » reformulée en pages service |

## Règles v3
| Règle | Où | Seuil |
| --- | --- | --- |
| R1 | panneau + `Services` à droite de la coupe ; nav « Services » ; /services/ | six liens, nom = plus grand texte du bloc |
| R2 | ouverture | 1 image, h1 + panneau (sans titre h2), 1 CTA primaire + « Nos services » (les liens du panneau sont des liens de texte) |
| R3 | coupe en majeur sur l'accueil seulement | échos `Mini.astro` |
| R4 | zone de la coupe → panneau | visibles ensemble à 1440×900 et 1366×768 (vérifié) |
| R5 | `Deroule` sur les pages service ; `Sequence` sur la grange | appel sur Échange |
| R6 | pages service et réalisation en sections | aucune double colonne défilante |
| R7 | `RangeeRealisations` en grille ; filtre sur l'index | nom + service seulement |
| R8 | fond, sable, ardoise, blanc | alternance |
| R9 | `a[href^=tel]` nowrap | — |
| R10 | cinq segments : grange, toiture, neuf, extension, intérieur | — |
| R11 | aucune légende sur les photos, coupe sans étiquette | — |
