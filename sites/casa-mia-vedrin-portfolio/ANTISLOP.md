# Anti-slop : Casa Mia (Vedrin), portfolio (23/12/2026)

## Mesures Impeccable 4.13.20
| | total | slop | quality | distincts |
| --- | --- | --- | --- | --- |
| avant | 91 | 62 | 29 | 29 |
| après | 43 | 21 | 22 | 20 |

## Changements
- Texte : « au cœur de », « succulentes », répétitions du slogan et chutes à deux-points retirés ; traiteur, 404, carte réécrits.
- UI : 5 surtitres retirés ; boutons, bandeau, « fermé » et titres du pied en casse de phrase.
- Mouvement : rebonds supprimés (CSS et GSAP) ; bandeau d'état fixe (état seul à 390 px) ; flottement et pastille joués une seule fois.
- Qualité : interlignage des légendes 1,3 ; petit texte à 13 px ; « Ouvert jusqu'à » et « Fermé, prochain service ».
- Horaires : « communiqués par le restaurant », jours fériés à vérifier par téléphone.

## Signalements gardés
- italic-serif-display (14) : accent italique Zodiak, signature de la DA. cream-palette (7) : lin, palette protégée.
- low-contrast (10) : faux positifs, le remplissage de survol est en ::before (encre sur corail, lin sur encre, vu au navigateur).
- cramped-padding (12) : sections pleine largeur à contenu en .wrap, bandeau dont le retrait est porté par le groupe.
- Hors détecteur : noms de plats en capitales (typographie de la carte), pastille « attrapez-moi » (table de tirages).

## Faits corrigés
- Citation « manger local » → « Mangeons local » (donnees.json, valeurs).
- Traiteur : « plateaux d'antipasti et charcuteries » non sourcé ; donnees.json ne signale qu'un « Service traiteur ».

## À vérifier par le client ou le correcteur
- Carte du 10/10/2023 ; horaires de fêtes (le bandeau ignore les jours fériés).
- Accueil 1440 : des tirages recouvrent le titre « La table de Casa Mia » (mise en page non modifiée).
