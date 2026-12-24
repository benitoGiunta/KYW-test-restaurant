# Anti-slop : Les Potes au Feu, portfolio (23/12/2026)

## Mesures (Impeccable 4.13.20)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 28 | 13 | 15 | 16 |
| après | 15 | 7 | 8 | 10 |

## Changements
- Texte : accroche sans « passionnés » ; récit sans « histoire d'une rencontre », « gamins pleins d'envie » ni « rêve qui se dessine » ; chutes à deux-points et slogan en triade réécrits ; 404 raccourcie.
- CTA : « Qui cuisine quoi » (attribution des plats non affichée) devient « Les deux chefs » ; flèche ↓ retirée.
- UI : numéros 01/02 et surtitres retirés ; les informations utiles (registre, prix, date) passent sous le titre ; « En vidéo » devient un h2.
- Qualité : libellés mono et xs à 13 px ; interlignage 1,3 sur les paragraphes en grand corps.
- Faux contenu : aucun trouvé. Faits : aucun corrigé. DA : palette, polices, grille et concept inchangés.

## Signalements gardés
- `cream-palette` (6) : papier #F7F5EE, palette protégée.
- `gradient-text` : `.nom__echo`, nom coupé par la frontière (signature ; aplat, pas un dégradé).
- `buried-raster` (6) : images empilées de la carte (`data-stage`), une seule visible à la fois.
- `undersized-ui-text` « /5 » : faux positif, mesuré au navigateur à 55,8 px (1440) et 18,8 px (390).
- `tight-leading` 1,15 : intertitres (`.frise__lieu`, `.index__nom`).
- Respiration de la frontière : signature, coupée en `prefers-reduced-motion`.

## À confirmer
- Note Google 4,8 (212 avis) : `donnees.json` la marque « à confirmer », le site ne l'affiche pas comme telle.
- Formule du midi à 52 € : source Le Fooding seule.
