# Rapport · Ko Lanta, variante legacy (phase 2)

- Mouvement : entrée unique du hero (poster qui se pose, titre puis phrase puis boutons), un reveal sous `.js.rv`, menu replié en fondu. Rien de bouclé, aucun rebond, mouvement réduit coupé.
- Nav : edge-aligned ; menu `<nav popover>` sous 60rem ; « Réserver » conservé en contour (nom accessible complet).
- Horaires : jour courant et statut d'ouverture (heure de Bruxelles), sans fiction : calcul sur les sept lignes de `site.ts`.
- Carte : index collant avec rubrique en cours.
- Réservation : par téléphone (lien `tel:` conservé), pas de formulaire. Aucun `placeholder`, aucun `.fill`.
- Hypothèses : « Le menu à emporter (image) » raccourci pour tenir une ligne à 375 ; viewport-fit=cover ajouté pour la zone de sécurité.
- À vérifier en phase 3 : captures pleine page (le reveal laisse masqué ce qui n'a pas été défilé), sloplint complet, 1920.
