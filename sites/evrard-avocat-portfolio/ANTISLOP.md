# ANTISLOP · evrard-avocat portfolio (24/12/2026)

## Impeccable 4.13.20 (dist/, --no-config)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 30 | 19 | 11 | 5 |
| Après | 3 | 1 | 2 | 2 |

## Changements
- Texte (4) : « reste à vos côtés » (expertise médicale), « Information et conseils : … », « pas les seules issues : … » (excès de vitesse), « selon vos besoins » (créances). Aucun fait ajouté ni retiré.
- UI : halo des voyants d'étapes retiré ; ombre dure des cadres `.ecran` retirée ; flèche « → » au survol des rangs retirée (le filet jaune, la couleur et le retrait restent) ; `.citation` en interlignage 1,3.
- Qualité : bouton « Appeler » de la section bleue illisible au survol et au focus (jaune sur blanc cassé) : texte passé à #161616.
- Faux contenu : aucun trouvé.

## Gardés
- `low-contrast` #161616 sur #161616 (2) : faux positif ; au navigateur, le fond réel est un remplissage en image (blanc cassé ou jaune).
- `monotonous-spacing` sur matières (1) : rythme de la mise en page du gabarit.
- Halo des diodes (`drop-shadow` du texte du panneau), capitales condensées, rotation du panneau (bouton Pause) : signature et DA.
- H2 « Deux côtés de la route » : métaphore liée au concept ; en cas de doute, gardé.
- Flèches précédent/suivant du panneau : commandes fonctionnelles.

## Contrôles
- Build OK ; accueil, victimes, rendez-vous à 1440 et 390 : débordement 0, aucune erreur de script.
- `noindex` et mention maquette présents sur toutes les pages ; « spécialiste » repris du site du cabinet (donnees.json), « experts » désigne des médecins.
- Faits corrigés : aucun.
