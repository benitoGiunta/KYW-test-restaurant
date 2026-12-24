# Gabarit avocats d05 « Douze juridictions »

## Concept Card
- Idée : le cabinet plaide devant douze juridictions de Wallonie et de Bruxelles ; la carte le montre, avec distance et ressort.
- Métaphore : la carte routière dépliée sur le siège passager, annotée au tampon encreur.
- Signature : la carte tamponnée (SVG à plat, douze tampons ronds : ville, distance à vol d'oiseau, cour d'appel ; filet tracé depuis Namur ; fiche en panneau latéral sur la même page).
- Émotion : être chez soi, même devant un tribunal. Verbe de mouvement : situer.
- Parcours principal V1 (rendez-vous), secondaires V6 (accès) et V3 (matières). Segments : pénal et roulage, patrimoine, proximité.
- Étalon : streathersdaynessmith frame-6 (tampons ronds qui portent une information et servent d'interface).

## Système
- Palette : papier #F1EEE6 (fond), calcaire #C9C2B2 (aplats, carte), lichen #5A6640 (carte, actif), schiste #4B3F33 (texte secondaire, titres), rouge tampon #B23A22 (encre : tampons, filets, CTA). Texte courant schiste foncé #2E261E (contraste > 10:1 sur papier).
- Typo (Google, auto-hébergées) : Source Serif 4 400/600 et italique (titres, -0.01em) ; Work Sans 400/600 (texte ; capitales espacées 0.08em pour tampons et repères).
- Grille : carte 8/12 + liste 4/12 ; pages intérieures en deux colonnes 4/8 ; fiches en split 6/6 ; panneau 5/12.
- Radius : tampons ronds et rectangles à bord irrégulier (filtre SVG) ; cartes 4px.
- Imagerie : carte SVG (provinces wallonnes et Bruxelles, Meuse, courbes de relief stylisées) ; photos du cabinet en vignettes tamponnées. Aucune vue de ville.
- Texture : grain de papier (feTurbulence 5 %) ; encrage irrégulier (displacement).
- Mouvement (phase 2) : tampons imprimés en stagger (scale 1,3→1, rotation ±6°), filet tracé au survol/focus, panneau glissant, tampon survolé enfoncé de 1px. Reduced motion : tampons posés, filets en pointillé, fiches en fondu.

## Wireframes

### Accueil, desktop
    [HEGER ────────────── Matières  Avocats  Honoraires  Venir   [Rendez-vous] ]
    Douze juridictions. Une route depuis Namur.           (h1)
    [Particuliers | Entreprises]
    +------------- carte 8/12 --------------+  +-- liste 4/12 --+
    |   (BRU)      (WAV)      (LIE)         |  | o Namur   2 km |
    |  (NIV)   (NAM)·cab  (HUY)             |  | o Dinant 23 km |
    | (MONS) (CHAR)  (DIN)   (MAR)          |  |  ...           |
    | [vignette Ici : le cabinet]  (NEUF)(AR)|  |                |
    +---------------------------------------+  +----------------+
    ---- filet de route (ross) ------------------------- HEGER
    [ Le cabinet : texte | vignette tamponnée ]
    [ Matières : liste à filets en deux onglets ]
    [ Honoraires : aplat calcaire, barème et frais ]
    [ Pied cabinet + pied KYW ]

### Panneau juridiction (dialog non modal, 5/12 ; mobile : feuille plein écran)
    | Dinant · 23 km à vol d'oiseau depuis le cabinet      [Fermer] |
    | Cour d'appel de Liège          [tampon]                       |
    | FAQ : quel est le juge compétent (accident de la route) ?     |
    | Matières du cabinet (liste commune)                           |
    | [Prendre rendez-vous au cabinet]   081 …                      |

### Mobile 390
    En-tête compact · titre · carte réduite (60vw) · onglets · liste de 12 juridictions (tampon 56px + légende)
    Barre basse fixe : [Rendez-vous] [Appeler]

### Matières
    [titre + onglets] / liste à filets : nom (8/12) | public (4/12)
    Fiche : en-tête 6/6 (titre, résumé | situations) · FAQ repliable · sous-matières · avocats · CTA
### Avocats
    En-tête · 5 fiches (portrait en bande, nom, statut, matières, publications) · équipe administrative · photo de groupe
### Honoraires
    Méthode · barème proportionnel (tableau sur aplat calcaire) · frais / débours · protection juridique
### Venir au cabinet
    Split : carte recadrée sur Namur | adresse, horaires, accès (inconnu marqué « à confirmer »), CTA
### Rendez-vous
    Formulaire mailto (gauche) | étapes et documents (exemple marqué), coordonnées (droite)
### Mentions, 404 (« Aucun tribunal à cette adresse », tampon vide)

## Test de généricité
Sans le nom, il reste les douze juridictions réelles du cabinet et sa route depuis Namur ; la carte ne se transpose qu'en la redessinant pour un autre cabinet (changer `juridictions` et `cabinetPoint` dans `site.ts`, géométrie dans `carte.ts`).

## Données d'exemple (marquées à l'écran)
- Coordonnées géographiques du cabinet : approximatives, donc distances indicatives.
- Ressorts des cours d'appel : organisation judiciaire belge, à faire relire.
- Étapes et documents du rendez-vous : exemples.
- Parking, transports, accès PMR : inconnus, marqués « à confirmer ».
- Jamais : « à quelques pas du Palais de justice », chiffre d'années d'expérience en compteur.
