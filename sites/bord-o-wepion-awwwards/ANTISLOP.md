# Anti-slop · bord-o-wepion / awwwards (23/12/2026)

## Mesures (Impeccable 4.13.20, --no-config)
- Avant : 3 signalements, 0 slop, 2 défauts distincts. Après : 3, 0 slop, 1 distinct.

## Changements
- Texte (10) : phrase de service du héros, lien « Découvrir », chapôs carte et réservation, aide du formulaire, clôtures
  carte et histoire, lien des boissons, 404, mention technique du colophon retirée. Coquilles : « échalotes », « vin blanc ».
- UI : navigation, boutons, jours des horaires et titres du pied en casse de phrase ; liens de nav à 44 px de haut ;
  plus de texte de nav à 12 px ; interligne de l'accroche à 1,3.
- Mouvement : la dérive des pointillés du marli se pose après 4,5 s à l'écran ; défilement, pointeur et survol restent.
- Jours fériés : JSON-LD complété (`PublicHolidays` 12:00-22:30, source donnees.json « dimanche et jours fériés ») ;
  la phrase du héros cite les fériés. Aucun état « ouvert / fermé » calculé sur le site.

## Gardés
- `tight-leading` 0,98 (accueil, carte, histoire) : phrases en police de titre, composition de la DA.
- Marque « BORD’O » en capitales espacées : reprise de l'enseigne gravée.
- « Un lieu où la gastronomie française rencontre le monde… » : texte du client (site-actuel/infos.json).
- « Cinq plats de la maison », « Les heures du quai », liseré tracé, iris de page : concept.
- Pied KYW à 12 px : `packages/kyw-footer`, hors périmètre.
