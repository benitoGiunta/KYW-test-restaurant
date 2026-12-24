# Anti-slop : bord-o-wepion, portfolio (23/12/2026)

| Impeccable 4.13.20 | total | slop | distincts |
|---|---|---|---|
| avant | 91 | 13 | 14 |
| après | 20 | 0 | 6 |

## Changements
- Texte : titres à formule (triades, chutes, 404) réécrits, « où la gastronomie rencontre le monde » retiré.
- UI : surtitres et capitales espacées retirés, flèches et curseur « Voir » retirés, halo d'en-tête remplacé par un voile,
  interlignage 1,3, houle figée au repos après 4 s, libellés du plan lisibles à 390 px.
- Honnêteté : formulaire de réservation étiqueté « ne transmet pas vos informations », champs non obligatoires.
- Badge « Cuisine fermée » (la brasserie reste ouverte entre les services).
- Jours fériés : badge, ligne du jour et « prochain service » suivent l'horaire continu 12:00-22:30 ; mention au pied de page.

## Gardés
- `cramped-padding` (sections et plan pleine largeur, contenu dans `.wrap`) : faux positif.
- `low-contrast` sur blanc : texte posé sur photo avec voile, le détecteur lit le fond écume sous l'image.
- Numéros 1 à 4 du plan : ils relient les pastilles à la légende. Loader « marée montante » : signature.

## À suivre
- Aucune fermeture de fin d'année dans donnees.json : 25/12 et 01/01 annoncés ouverts selon « dimanche et jours fériés » (dossier.md).
- Après le 01/01 : « Jusqu'au 1er janvier » (en-tête) et le Comptoir de l'Écailler seront périmés.
