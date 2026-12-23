# Anti-slop : bienvenue-chez-vous, portfolio (23/12/2026)

## Mesures (Impeccable 4.13.20)
- Avant : 26 signalements, 6 slop, 15 distincts. Après : 18, 0 slop, 8 distincts.

## Changements
- Texte (16 passages) : description, histoire, accueil, formules, emporter, 404 ; tics retirés (« incontournables », « le voyage continue »,
  chutes à deux-points) ; CTA « Découvrir la maison » devient « Voir le repas en escales », flèche ↓ retirée.
- UI : libellés, boutons et navigation en casse de phrase ; 3 eyebrows retirés ; 01-04 du menu en 1-4 ; valeurs en liste sans pastilles.
- Mouvement : rotation sans fin des onglets supprimée ; curseur « Voir » retiré des photos non cliquables.
- Qualité : interlignage 1,3 des sous-titres ; libellés de 14 à 15 px.
- Honnêteté : note d'horaires complétée par « à confirmer » (donnees.json, horaires).

## Gardés
- cramped-padding (10) : la marge vient de `.wrap` (faux positif).
- low-contrast 3,0:1 et 1,1:1 : remplissages de bouton en `::before` (masqués au repos, ou pleins sur la page courante).
- low-contrast 1,2:1 : chiffre en filigrane, décoratif et `aria-hidden` (signature).
- buried-raster : photos des onglets inactifs. 
- Capitales des titres Boska, chiffres monumentaux, rideau, sourire tracé : DA.
- Texte de 12 px : pied de page KYW (`packages/`, hors périmètre).

## Faits corrigés
- Aucun.
- À vérifier : Box Bienvenue à 109 € et téléphone « à confirmer » dans le dossier, sans marque visible sur le site.
