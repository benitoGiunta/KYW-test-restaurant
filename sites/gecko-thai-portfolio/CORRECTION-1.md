Anti-slop : avant 142/8 → après 142/8 (Impeccable 4.13.20)

# Correction 1 · gecko-thai / portfolio (approche 8, 2027-01-02)

Statut de la revue : complete

| id | catégorie | gravité | source | décision | changement | preuve |
|---|---|---|---|---|---|---|
| C01 | disposition | important | parcours | corrige | base.css : liens de navigation sans retour à la ligne ; pastille d'état masquée dans l'en-tête de 768 à 1023 px | parcours après : P01 disparu ; bords B11 disparu |
| C02 | disposition | important | bords | corrige | base.css : étapes en colonnes minmax(0,1fr) et titre borné à 2,8vw de 768 à 1023 px | bords après : B12 à B14 disparus |
| C03 | contenu | important | dossier | corrige | carte.ts : Grez-Doiceau affiché « dès 10 € » avec le détail par accompagnement | build + scan ; planche après carte |
| C04 | langue | mineur | captures | corrige | carte.ts : « Soupe aux légumes » et point final sur Guay Tiew Nam | build + scan |

## Contrôle des bords

- B01 : faux_positif · carte ou extrémité de la galerie épinglée qui défile, rognée par construction
- B02 : faux_positif · carte ou extrémité de la galerie épinglée qui défile, rognée par construction
- B03 : faux_positif · carte ou extrémité de la galerie épinglée qui défile, rognée par construction
- B04 : faux_positif · carte ou extrémité de la galerie épinglée qui défile, rognée par construction
- B05 : faux_positif · carte ou extrémité de la galerie épinglée qui défile, rognée par construction
- B06 : faux_positif · carte ou extrémité de la galerie épinglée qui défile, rognée par construction
- B09 : faux_positif · carte ou extrémité de la galerie épinglée qui défile, rognée par construction
- B10 : faux_positif · carte ou extrémité de la galerie épinglée qui défile, rognée par construction
- B07 : faux_positif · disque Commander placé en fin de la galerie qui défile
- B08 : faux_positif · disque Commander placé en fin de la galerie qui défile
- B15 : faux_positif · disque Commander placé en fin de la galerie qui défile
- B11 : corrige · débordement réel à 834 px (C01, C02)
- B12 : corrige · débordement réel à 834 px (C01, C02)
- B13 : corrige · débordement réel à 834 px (C01, C02)
- B14 : corrige · débordement réel à 834 px (C01, C02)
