# El Greco · raw-skills · rapport

Site : `dist/el-greco/raw-skills/` (accueil, carte, maison, infos, 404). Build ✓, R19 ✓. Tableau R1 à R20 : `CONTROLE.md`.

## Corrigé en QA (un tour)
1. Titres des pages intérieures : la fin (« Sardanson », « Bouge ») tombait en blanc sur le fond clair. Le lavis dépasse maintenant la boîte du titre.
2. Surtitre « Erreur 404 » illisible en mobile : badigeon plus haut (accueil et 404).
3. Moignons de trait au repos sous les liens d'en-tête, de pied et de scène : supprimés (le trait se dessine au survol).
4. Survol du lien de la page courante : aucun changement, ajouté.
5. `twitter:card` manquant (8 alertes d'audit) : ajouté.

## Relecture R20
Palette de plats, avis, produits, carte (familles, index, filtre), plan, numéro, appels de fin, pied : rien de cassé sur les captures.
Non reproduit : contraste du pied KYW sur la 404 signalé par QA-build (mesuré rgb(85,100,106) sur rgb(243,242,239)).

## Éléments manquants (dits en formule client ou omis)
- Jours d'ouverture : « Service du soir à partir de 18 h, jours d'ouverture au 081 20 07 47. » Pas de grille d'horaires.
- Photos du lieu et des plats : aucune (les 3 du dossier sont des photos de stock).
- Réservation : par téléphone ; le formulaire du site actuel n'est pas repris.
- Plan d'accès stylisé, non à l'échelle ; lien externe pour le plan réel.
- Changement de propriétaire : omis.
