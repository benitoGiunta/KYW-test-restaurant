# Anti-slop : royal-snail, portfolio (23/12/2026)

## Mesures (impeccable 4.13.20, dist/)
- Avant : 29 signalements (7 slop, 17 distincts). Après : 21 signalements (0 slop, 9 distincts).

## Changements
- Texte : chutes à deux-points, note interne visible (« occupe une page d'un hôtel »), CTA « Découvrir », répétitions.
- UI : surtitres des pages intérieures retirés, adresse du héros sous l'accroche ; libellés, boutons et navigation en casse de phrase ;
  flèche décorative et numéros 01-04 retirés ; puces « valeurs » en liste typographique.
- Mouvement : rotation sans fin des onglets et curseur « Voir » sur photos non cliquables retirés.
- Qualité : cibles 44 px (bouton et nav), texte ≥ 13 px, interlignage 1,3.

## Gardés
- Capitales des titres display, du nom et des libellés des chiffres monumentaux ; chiffre en filigrane : signatures.
- `low-contrast` sur boutons : remplissage `::before` masqué au repos (vérifié au navigateur) ; filigrane décoratif `aria-hidden`.
- `cramped-padding` sur sections et pied : le retrait vient de `.wrap` (faux positif).
- `buried-raster` : photos des onglets en fondu. `tight-leading` 1,2 : citation en corps display.

## Faits
- Aucun fait corrigé. Fermeture du dimanche : sources divergentes, formulée « Horaires communiqués par le restaurant ».
