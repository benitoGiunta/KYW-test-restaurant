# d06 « Tarif affiché » : DESIGN

Source : cahier `d06` de `data/portfolio-installation-electrique/directions.json`. Client : Dyvelec (Boninne).

## Concept Card
- Idée : la première question est « combien ? ». Le site ouvre sur les forfaits de départ publiés.
- Métaphore : la feuille de tarifs punaisée au comptoir, une ligne par prestation, le prix au bout.
- Signature : feuille pleine largeur, lignes filetées (18vh à l'accueil), montant géant en rouge tarif ; colonne à gauche (bloc dépannage typographique, puis photo légendée par son sujet au survol/focus de la ligne). CSS `:has`, échange instantané.
- Émotion : savoir à quoi s'attendre avant d'appeler. Verbe de mouvement : afficher.
- Présente sur toutes les pages : même composant `Feuille.astro`, avec la ou les lignes propres à la page (fiche service : son forfait, la visite conseil ou « Sur devis »).

## Système
- Palette : blanc `#F6F5F1` (fond), encre `#161616`, rouge tarif `#B8232A` (prix, repères seulement), case `#E7E5DE` (ligne active, bloc dépannage), gris légende `#5E5C57`.
- Typo : Satoshi (Fontshare, auto-hébergée) 400, 500, 900 ; chiffres en 900, tracking -0.03em, tabulaires.
- Grille : 12 colonnes, colonne 3 + feuille 9 ; texte courant sur 56rem ; radius 0 ; filets 1 px ; aucune texture, aucune ombre.
- Motion : M0. Rien ne bouge à l'entrée ni au repos ; pas de moteur GSAP, pas de ClientRouter ni de transition de page (décision : l'échange colonne/ligne est instantané, le cahier le veut ainsi). Deux exceptions en CSS seul, sous `prefers-reduced-motion: no-preference` : révélation douce des garanties (`.revele`, `animation-timeline: view()`, plage `entry` seulement, donc visibles une fois entrées et en capture pleine page) et dépliage des questions (`::details-content`, `interpolate-size`).
- Détails de phase 2 : points de conduite (pointillés ronds en `radial-gradient`, `.ligne__prix::before`, sur la ligne de base) du forfait jusqu'à son prix, comme sur une feuille imprimée ; bloc dépannage en carte (filet rouge 4 px en tête, « Dépannage » en haut, numéro et horaires en bas, numéro borné par la colonne en `cqi`) ; focus clavier = contour 2 px encre sur toute la ligne ; montant à `min(10vw, 15vh, 11rem)` au lieu des 12vw du cahier pour que les quatre lignes tiennent au premier écran 1440 x 900 (bas de la 4e ligne à 832 px).
- Mobile (≤ 767 px) : la ligne se recompose (nom, compris, puis vignette 64 px légendée ou numéro face au prix 16vw avec « à partir de » au-dessus, bouton) ; à 360 px « € HTVA » passe sous « 150 », aligné à droite.
- Références : ren-el (lisibilité du prix, étalon), heatgeek (champ unique « Votre commune »), heatable (besoin + « à partir de »).

## Wireframes
```
Accueil 1440                              390
[Dyvelec  nav ........ Appeler Devis]     [Dyvelec        Menu]
Le prix d'abord.   chapô                  Le prix d'abord.
| DÉPANNAGE | Dépannage urgence   55 € |  Dépannage urgence
| +32 468.. |----------------------------  numéro, bouton, 55 (16vw)
| lun-ven   | Réparation          55 € |  [64px] Réparation  55
|           | Installation        75 € |  [64px] Installation 75
|           | Diagnostic         150 € |  [64px] Diagnostic  150
Au-delà du forfait (texte, devis)         (empilé)
Où Dyvelec intervient : phrase + champ
Engagements 1..5 (liste numérotée)
Garanties | conformité (2 colonnes)
Questions (accordéon)
Pied entreprise + KYW                     barre basse Appeler | Devis

Page intérieure : titre + chapô ; ligne(s) de la feuille (colonne 20rem) ; contenu filet après filet.
404 : « Ce prix-là n'existe pas. » + bouton accueil + les quatre lignes.
```

## Test de généricité
Sans le nom restent les quatre forfaits réels avec ce qu'ils comprennent, les treize communes, les engagements écrits et la garantie câblage. Écarté : hero « votre électricien » + devis gratuit, grille d'icônes, compteurs.
