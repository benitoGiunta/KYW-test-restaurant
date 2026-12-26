# entreprise-generale-v3 d02 « Cadres emboîtés » · DESIGN

## Concept Card
- Idée : trois tirages emboîtés (construire, rénover, aménager) qu'on étale pour trier : ils deviennent les têtes des trois colonnes de services.
- Métaphore : des tirages posés les uns dans les autres sur une table. Verbe : s'emboîter. Code M2.
- Moment (phase 2) : écartement des cadres, section épinglée 120 vh, états emboîtés / escalier / alignés (un changement visible tous les 40 vh).
- Étalon : zzdp.nl (douceur de l'emboîtement).
- Généricité : sans le nom, trois chantiers et trois façons de travailler ; le geste de tri n'appartient qu'à cette direction.

## Système
- Couleurs : sable #E7D3A8 (Construire), gris #B9B5AD (Rénover), canard #3FA3B5 (Aménager et accent, texte encre seulement), encre #1C1B19, blanc chaud #FAF8F3.
- Typo : Syne 700/800 (titres, très large : corps bornés en `cqi`, mot de 14 lettres = 12,6 em), Instrument Sans 400/500 (texte). Un fichier variable par famille dans public/fonts.
- Grille : 84rem ; premier écran h1 sur 40 %, tirages sur 56 %. Rayon 0 (étiquettes d'étape 999px). Ombre 0 8px 24px à 12 %.
- Fonds (P6) : depuis la revue de collection (26/12), ouverture sur blanc chaud #FAF8F3, canard en accent seul (bouton principal, onglet Aménager, filet de survol), cadres sans cerne ; sable (chantier), blanc (réalisations), encre (déroulé), #EFEADF (pied). Avant : canard franc #3FA3B5 (ouverture et colonnes de services, texte encre, bouton principal encre ; tirages et têtes de colonne cernés d'un filet d'encre de 3 px), sable (chantier), blanc (réalisations), encre (déroulé), #EFEADF (pied). En-tête et pages intérieures sur blanc chaud. Correction de diversité du 26/12/2026 (planche des heros, tour 1 : l'ouverture claire se confondait avec d07/d08).

## Wireframes
```
ACCUEIL 1440            écran 2 : services            puis
| h1        [sable  ]|  | Construire | Rénover | Aménager |   [cadre 16/9 collant | étapes 1..5]  sable
| sous-titre[ [gris]]|  |  h2 h2     |  h2 h2  |  h2 h2   |   [6 réalisations 3x2 en escalier]    blanc
| [devis][réals] [[c]]|                                       [Échange(appel) | Devis | Chantier]  encre
390 : h1, boutons, éventail de tirages qu'on glisse, services en une colonne, photo puis annotation, déroulé vertical.
/services/        h1 · 3 groupes (catégorie, 2 services : photo cadrée d'aplat, nom, inclus) · appel
/services/[id]/   h1+résumé+appel | photo aplat · pour quels projets | inclus · déroulé (encre) · préparer · questions · liées · appel
/realisations/    h1 · filtres (6) · grille (le filtre actif encadre la grille de sa couleur) · appel
/realisations/x/  h1+service | photo aplat · projet | travaux · séquence ou galerie · conseil | service · voisins · appel
/contact/         formulaire (cadre canard) | coordonnées (cadre sable)
/404              deux cadres vides emboîtés, « Ce cadre est vide », services par catégorie
```

## Consignes de construction et tenue
| Consigne | Tenue |
| --- | --- |
| h1 exact | index.astro |
| Trois photos au premier écran | garage-piscine-05, transformation-02, exterieur-05, sans légende d'état |
| Épinglage 120 vh au plus, états à 0/50/100 % | motion/emboitement.ts : course 120 vh, escalier au palier 0,44-0,56 |
| Séquence après les services | index.astro, garage et piscine (ordre chronologique vérifié : 04, 06, 07, 03, 08) |
| Grille : au moins cinq services | six réalisations, cinq services |
| Texte encre sur canard | tokens `--c-sur-accent`, têtes de colonne |
| h1, boutons, cadres à 1366×768 | capture vérifiée |
| Photos floues jamais en grand | data/etat.ts, data/chantiers.ts (photos choisies) |
| Mouvement réduit | tirages alignés en trois colonnes au-dessus des services (CSS, hors `html.motion`) |

## Règles v3
| Règle | Où |
| --- | --- |
| R1 | Services.astro dès l'écran 2 (h2 par service, lien), nav « Services », /services/ |
| R2 | premier écran : 3 photos, un h1, un primaire + un secondaire, aucun numéro ni compteur |
| R3 | signature majeure : le nid de trois cadres emboîtés au premier écran, sans animation (revue de collection) ; échos : bordure d'aplat, couleurs, escalier de la grille |
| R4 | interactions : écartement (catégories et services), séquence (étapes du chantier) |
| R5 | Sequence.astro (accueil, fiches à phases), Deroule.astro avec appel sur Échange |
| R6 | pages service et réalisation en sections lues de haut en bas |
| R7 | grille régulière de six, titre et service seuls |
| R8 | alternance des fonds, aplats, ombres |
| R9 | téléphone insécable (base.css), adresse sur une ligne |
| R10 | neuf, rénovation, abords au premier écran |
| R11 | aucune étiquette descriptive ; légendes de galerie courtes et utiles |
