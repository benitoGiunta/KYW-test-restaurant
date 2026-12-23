# Quel symptôme ? (d07) : DESIGN.md

Gabarit du métier installation électrique, dépannage d'abord (G3, parcours V3 puis V2). Client de référence : Dyvelec (Boninne).

## Concept Card
- Idée : en panne, on ne cherche pas un électricien, on cherche à savoir si c'est grave. Le site commence par le symptôme et répond par ce qu'on peut vérifier, ce qu'il ne faut pas faire, et le numéro.
- Métaphore : le carnet de bord qu'on consulte à la lampe torche avant d'appeler.
- Verbe de mouvement : diagnostiquer.
- Émotion : le calme de quelqu'un qui sait quoi faire en attendant.
- Signature : titre bicolore « Qu'est-ce qui ne marche plus ? » (blanc) « On regarde ça avec vous. » (orange), six symptômes, fiche qui glisse (250 ms), appel avec les horaires réels à côté.
- Capture d'écran : nuit, titre condensé bicolore, six boutons, « Appeler » suivi de « Lundi à vendredi, 7h00 à 18h00 ».
- Étalon : lupinelights (7,6). Apports : onglet vertical (kitchenenergysolutions), barre basse et tuiles de symptômes (elokilenergie).

## Système
| Rôle | Couleur |
|---|---|
| nuit (fond) | #0A0C0B |
| texte | #F3F3EF |
| signal (un seul accent) | #FF6A3D |
| gris (survol, mot géant) | #2A2D2B |
| gris clair (texte doux) | #A3A8A4 |
| filet | texte à 16 % |

- Seule la page de devis est claire (formulaire sur #F3F3EF, encre nuit) ; l'orange n'y sert qu'en aplat sous encre nuit.
- Typo : Big Shoulders Display 700 et 900 (titres, boutons, navigation), capitales, +0,01em ; Instrument Sans 400 et 500 italique (texte, fiches). Source Google, hébergées dans `public/fonts/`.
- Grille : 12 colonnes ; titre sur 8, appel à droite du titre ; sélecteur sur 12 en 3 × 2 ; après choix, sélecteur sur 6 en 2 × 3 et fiche sur 6 à droite.
- Rayon : 2 px partout. Aucune texture, aucune ombre, aucun dégradé.
- Images : aucune au premier écran (I7). Photos de chantier du client dans les pages services et réalisations, ratio 4/3.
- Mouvement (phase 2) : titre en deux temps, fiche qui glisse de 250 ms, révélations douces des listes, rien au repos. Reduced motion : tout affiché d'emblée.
- Mouvement réalisé : la ligne orange s'allume (gris clair puis orange balayé, comme une lampe) ; fiche 250 ms + FLIP des boutons ; un traitement par rôle (remplissage depuis la gauche pour l'appel, filet orange à gauche pour les symptômes, filet tracé pour la navigation) ; transition de page : panneau nuit à bords orange. Courbes : `--e-out` et `--e-soft` (tokens).

## Wireframes

Accueil, bureau
```
[DYVELEC]                      [Dépannage Services Réalisations Tarifs Contact] |A|
                                                                                |P|
 QU'EST-CE QUI NE MARCHE PLUS ?                        [ APPELER +32 468… ]     |P|
 ON REGARDE ÇA AVEC VOUS. (orange)                     Lun-ven 7h00 à 18h00     |E|
                                                                                |L|
 [TOUT A SAUTÉ]     [UN SEUL CIRCUIT]      [ÇA SENT LE CHAUD]                   |E|
 [DIFFÉRENTIEL]     [UNE PRISE]            [LE PARLOPHONE]                      |R|
```
Après choix
```
 [TOUT A SAUTÉ*] [UN SEUL CIRCUIT]  |  Tout a sauté            Consignes d'exemple
 [ÇA SENT…]      [DIFFÉRENTIEL]     |  À vérifier / À ne pas faire / Ce que comprend
 [UNE PRISE]     [PARLOPHONE]       |  [Appeler + horaires] [Envoyer une photo du tableau]
```
Mobile 390 : titre sur 4 lignes, symptômes en liste, fiche dépliée sous le bouton choisi, barre basse Appeler / Devis.

Sections sous l'outil : « Ce que fait Dyvelec » (liste filetée), bandeau horaires et zone, garanties et conformité (2 colonnes), questions (accordéon des 6 vraies questions), mot géant « Dépannage », pied KYW clair.

Pages intérieures : titre bicolore (même composant), contenu, puis rail des six symptômes (la signature sur chaque page). Fiche symptôme : rail en haut avec le symptôme courant actif.

## Test de généricité
Sans le nom, il reste un outil de symptômes qui renvoie aux services réels (dépannage, parlophonie), au forfait dépannage à partir de 55 € HTVA et aux horaires réels. Retirés : éclair, jaune et noir, photo de banque, promesse 24/7.

## Règles de données
- Consignes par symptôme : rédaction générique de sécurité, marquée « exemple » à l'écran, à valider par le client.
- Plages d'urgence et frais de déplacement inconnus : non affichés. Aucune promesse de délai, de nuit ou de week-end.
- Certifications : aucune connue, « à confirmer » marqué illustratif.
