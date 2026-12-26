# d10 « Dedans, dehors »

## Concept Card
Le premier écran est un seuil : porte d'entrée au centre, services « Dehors » à gauche, « Dedans » à droite, bascule qui montre un côté. Verbe : basculer. Émotion : évidence. Étalon : builtenvirons (le calme d'une seule photo cadrée).

## Système
- Palette (révision planche des heros, 26/12/2026 : fond pierre chaude au lieu de l'ardoise, pour se distinguer de d13) : pierre chaude #F0DFC2 (fond : premier écran, en-tête, devis, pied), chaux #F8F5EF (plan « clair »), ardoise #2B3136 (texte ; plan « pierre » de la méthode, texte crème #ECEAE3 et mousse claire #8DBA6E dessus), mousse #3F5A2D (teinte 96° : bascule, filets, boutons ; texte chaux dessus, 7,1:1), brun pierre #4F4840 (texte discret, côté non choisi, 6,9:1).
- Typo : Instrument Serif 400 (titres), Libre Franklin 400 à 600 variable (texte), Google Fonts, auto-hébergées.
- Grille : 82rem ; seuil en 3 colonnes égales. Rayon 0, aucune texture ; seul ornement : filets mousse de 2 px (classe `.filets`).
- Mouvement M1 : fondu de 250 ms entre les vues, rien ne bouge seul ; mouvement réduit : sans fondu.
- Phase 2 (mouvement, tout déclenché par un geste) : porte en fondu ; Dehors entre par la gauche, Dedans par la droite (`clip-path`, 250 ms) ; le plein mousse de la bascule glisse d'un bouton à l'autre ; les lignes inclus sortent du côté de la porte (0,5rem, 250 ms) ; côté non choisi en gris pierre. Survol ou focus d'un nom (bureau) : ses lignes seules. À 390 : glissé horizontal sur la photo (vers la droite Dehors, vers la gauche Dedans, `touch-action: pan-y`). Réalisations : au survol la photo se resserre entre deux filets (écho). Décision : aucune entrée au défilement (rien ne bouge seul, étalon calme) ; aucun `data-motion`.
- Seuil en bureau : chaque côté a la hauteur de la photo, rangées en `1fr` (Dedans au double pas), sans filets entre rangées ; les deux listes finissent sur le bas de la photo (le seuil). 900 à 1199 px : colonne centrale `auto`, listes libres de dépasser.

## Wireframes (1440 puis 390)
```
Accueil      [en-tête : nom | liens | tél | devis]        390 : h1 (2 lignes)
             h1 sur une ligne                                   sous-titre, boutons
             sous-titre   [Devis]  voir réalisations            [Dehors | Dedans]
             Dehors (4 noms) | photo 3:4 | Dedans (2 noms)      photo 4:5
                             | [bascule] |                      côté choisi + inclus, puis l'autre
             clair : 6 réalisations en grille 3 x 2             1 colonne
             pierre : Échange > Devis > Chantier                vertical
             pierre chaude : texte + appeler | formulaire             empilé
/services/   tête ; clair « Dehors » (nom à gauche, photo à droite) ; pierre « Dedans » (miroir) ; appel
/services/id tête (côté, nom, photo à filets, miroir si Dedans) ; clair projets ; pierre déroulé ; clair réalisations ; appel
/realisations/  tête + filtre en deux groupes séparés par un filet ; clair grille ; appel
/realisations/x tête (nom, côté, service, photo verticale) ; clair projet ; photos ; pierre service ; déroulé ; liées (3) ; appel
/contact/    formulaire | filet | téléphone, e-mail, adresse, horaires (type pré-rempli par ?type=)
/404         « Ni dehors ni dedans » entre deux filets
```

## Test de généricité
Les six services du client autour de sa porte en pierre bleue, son allée, sa salle de bain : intransposable tel quel.

## Consignes de construction et tenue
- h1 exact, une ligne à 1440 et 1366 : `index.astro`. Photo unique de 52vh au plus, repos neuf-03 (jamais dite terminée), Dehors terrasse-05, Dedans direct-2592 : `Seuil.astro`.
- « Dehors » / « Dedans » : paragraphes non-titres ; six h2 liés ; bascule aria-pressed, 3 inclus au plus, place réservée en bureau.
- Aucun résumé au premier écran ; aucune légende, croquis ni avant/après ; bascule absente des autres sections.
- Six services en DEUX catégories (exception assumée au cahier : la consigne qui dit « trois » est une scorie).
- Photo d'ouverture : le rôle demande un ouvrage terminé sur la moitié de la largeur ; le cahier et la critique (porte neuf-03 en cours, 52vh) l'emportent.
- Photos de service nettes (`data/photos.ts`), pas `services[].photo`.

## Règles v3
| R | Où, seuil |
| --- | --- |
| R1 | seuil, écran 1, noms en h2 liés ; « Services » en navigation ; /services/ par catégories |
| R2 | 1 h1, 1 primaire + 1 secondaire, 1 photo visible |
| R3 | majeure : bascule ; échos : filets, photos verticales, mousse, libellés Dehors / Dedans |
| R4 | bascule : photo + inclus, visibles à 1440x900 et 1366x768 |
| R5 | `Deroule.astro`, appel sur Échange ; pas de Sequence (aucune série de phases vérifiée) |
| R6 | pages service et fiche en sections à intertitre, plans alternés |
| R7 | `RangeeRealisations` en grille de 6 sur l'accueil |
| R8 | trois plans : pierre chaude, chaux (clair), ardoise (pierre) |
| R9 | téléphone du socle, adresse sur une ligne |
| R10 | extensions, neuf, rénovation, intérieur, abords montrés |
| R11 | aucune légende |
| R12 | métier, services et contact au premier écran |
