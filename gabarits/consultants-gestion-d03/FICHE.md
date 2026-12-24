# consultants-gestion-d03 « Jusqu'au bouclage »

## Pour qui
- Cabinet de cession et d'acquisition d'entreprises qui veut rassurer un dirigeant inquiet du parcours. Gamme G1.
- Segments démontrables : transmission d'entreprise, finance et contrôle de gestion.
- Ambiance : franche, rassurante, méthodique.
- Parcours principal V1 (voir le déroulé de la cession et demander un entretien), secondaires V2 (proposition de mission) et V5. Conversion en un clic depuis chaque page ; téléphone en en-tête.

## Pages (15)
Accueil, expertises et 8 fiches, études de cas, cabinet, contact, proposition de mission, 404.

## Sections
Anneau des neuf jalons (scrub à partir de 768 px, remplissage à l'entrée en mobile), autres situations (acquisition, transmission familiale, levée), trois cas, associés, invitation. Fiches : déroulé, cas racontés, opérations du même type, publications, questions à préparer. Cabinet : cinq temps de la méthode, équipe, atouts.

## Composants
`Anneau` (signature ; variantes `boucle`, `seul`, `courant`), `lib/anneau.ts`, `Portrait`, `BoutonFixe`, `Formulaire` (socle), `EnTete` (socle, resserré de 1024 à 1279 px dans `d03.css`).

## Données consommées
Cabinet (identité, adresses des bureaux, téléphone), consultants (nom, rôle, portrait, parcours), expertises (résumé, déroulé en deux temps), méthode, références (cas racontés), transactions, ressources.

## Champs vides qui masquent un bloc
`temoignages`, `faq`, `formations` : aucun bloc affiché. Pas d'horaires ni d'e-mail publiés : rien n'est affiché à leur place. `honoraires` : aucun prix affiché.

## Limites
- La signature suppose un déroulé publié en étapes courtes (neuf ici, en deux temps) ; un autre nombre d'arcs demande de revoir les diamètres et les libellés du centre. Sans déroulé, choisir un autre gabarit.
- Portraits bornés à la largeur utile de leur fichier.
- Les fiches sans déroulé ni opération restent courtes (215 à 275 mots).

## Structures prêtes pour un segment non démontrable
Fiche « anneau plein » ou « un seul arc » pour un conseil ponctuel (évaluation, montage, reporting) : réutilisable pour organisation ou RH si le dossier publie une offre et, idéalement, son déroulé.

## Exclusions de contrôle
Aucune.
