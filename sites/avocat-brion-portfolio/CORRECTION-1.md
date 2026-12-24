Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction 1, avocat-brion portfolio (24/12/2026)

Aucun problème retenu (`data/review/avocat-brion/portfolio.json`, statut complete, 6 pages vues en desktop et mobile). Aucun fichier du site modifié, aucune capture après correction.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|

## a_verifier
- Adresse : Chaussée de Charleroi 63/002 (BCE, depuis le 01/03/2025) retenue ; le site actuel du cabinet indique encore Rue des Quatre Maisons 1. À confirmer par le cabinet.

## Contrôles
- Build OK ; scan brouillon : 0 libellé ; grep déontologie : seules occurrences dans des valeurs CSS ou de script de `contact/`.
- `https://avocats.be/deontologie` : 200.
- Formulaire : mise en garde au-dessus du bouton, `mailto:`, `data-endpoint=""`.
- Planche accueil (d-01, m-01) : panneau 10 affiché en haut de page et en-tête illisible. Non reproduit sur le dist local : après retour en haut et 2,5 s, le panneau 01 revient et l'en-tête est lisible (état transitoire de la capture).
- Contrôle des bords (56) : barres pleine largeur (sommaire, pastille) et panneaux de l'accueil en cours de glissement ; contenu au-dessus du sommaire à 390×844, 375×667, 320×568 et 1366×650.
