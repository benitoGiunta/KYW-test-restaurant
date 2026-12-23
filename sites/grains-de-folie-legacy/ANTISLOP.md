# Anti-slop · grains-de-folie legacy (23/12/2026)

## Mesures (impeccable 4.13.20)
Avant : 15 signalements, 0 slop, 2 défauts distincts (contrastes au survol). Après : 0.

## Changements
- Texte : chutes à deux-points et question rhétorique retirées (formules, salles, à propos, contact, accueil) ; « Ce qu’on met sur la table » → « Nos engagements » ; « Le détail » → « Voir la formule » ; « Références citées » → « Références clients » ; mention de source BCE retirée du contact.
- Formulaire de devis : l’absence d’envoi est annoncée avant la saisie, avec téléphone et e-mail cliquables (avant : seulement après l’envoi).
- Contrastes au survol : bouton de la clôture, liens du menu mobile, lien d’évitement, liens sur la bande vermillon.
- Bug : en mouvement réduit, la transition de 0,01 ms faussait l’ajustement des titres géants (débordement à 390 px) ; `.fit { transition: none !important }`.
- Lecteurs d’écran : le nombre de salles figure dans le titre masqué.

## Gardé
- Capitales des titres, boutons et références (Six Caps et Bevan, thème Broadside) ; « DE FOLIE » vermillon (signature) ; « 11 » géant ; fond crème ; reveal et tirage uniques, coupés en mouvement réduit.
- « Parlez-nous / de votre événement » (énoncé de clôture déclaré).

## Faits
Aucun fait modifié. « Devis gratuit » et références clients : `data/restaurants/grains-de-folie/dossier.md`.
À trancher avec le client (`donnees.json`) : siège Namur (BCE, affiché) ou Ciney (site actuel) ; deux numéros de téléphone ; ancienneté contradictoire (non affichée).
