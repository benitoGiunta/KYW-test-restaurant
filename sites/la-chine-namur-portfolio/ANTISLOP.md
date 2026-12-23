# Anti-slop : La Chine, portfolio (23/12/2026)

## Mesures Impeccable 4.13.20 (total / slop / distincts)
Avant : 27 / 14 / 13. Après : 13 / 0 / 5.

## Changements
- Texte (15 passages) : titres et chapôs (accueil, menus, maison, 404), CTA vagues remplacés par l'action (« Commander à emporter », « Voir la salle et le jardin »), chute à deux-points de la réservation retirée, histoire sans « sans oublier ».
- UI : 8 surtitres retirés au-dessus des titres ; libellés (navigation, boutons, badges, en-têtes, barre basse, barre d'état) en casse de phrase ; flèches décoratives retirées.
- Mouvement : barre d'état fixe (bandeau en boucle retiré, seule la partie « Fermé / Ouvert » au téléphone) ; dragon animé une fois (4,8 s) au lieu d'une boucle.
- Qualité : `--t-xs` 12 → 13 px, navigation mobile 11 → 13 px.
- DA inchangée : palette, polices, titres en capitales, composition, « Effacé » (404), mots géants, listes à carrés.

## Signalements gardés (faux positifs)
- `cramped-padding` ×11 : filet de 1 px de la barre d'état ; sections claires pleine largeur dont le contenu est dans `.wrap`.
- `broken-image` ×2 : image d'aperçu au survol, sans `src` tant qu'aucune ligne n'est survolée (`aria-hidden`).

## Faits
Prix des plats numérotés comparés à `donnees.json` : aucun écart. Aucun fait corrigé, aucune étiquette « à confirmer » affichée.
Ancienneté (2000, années 80) : auto-déclarée par le restaurant, la page Maison cite le site officiel.
