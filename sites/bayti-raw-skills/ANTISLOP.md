# Anti-slop : bayti / raw-skills (30/12/2026)

## Mesures Impeccable 4.13.20 (`dist/bayti/raw-skills/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 11 | 8 | 3 | 7 |
| après | 7 | 5 | 2 | 3 |

## Changements (6 textes)
- Surtitres en capitales espacées retirés : carte, infos, maison (« L'esprit du lieu »).
- Accueil : le surtitre devient une ligne sous la devise, « Restaurant et traiteur du Moyen-Orient, Namur. ».
- Maison : « Traiteur événementiel » (surtitre) devient « Le traiteur événementiel de Bayti. » sous « Bayti chez vous ».
- Carte : « ... le comptoir vous attend » devient « Réservez le menu du soir ou passez au comptoir ».
- UI : libellé « Rue du Pont » du plan en casse de phrase ; classe `.surtitre` supprimée ; textes traiteur à 26 px, interlignage 1,25 -> 1,35.
- Faux contenu : aucun trouvé. Faits : aucun changé. Aucun glyphe Unicode (flèches déjà en SVG).

## Signalements gardés
- `cream-palette` (5 pages) : palette protégée (DESIGN.md).
- `low-contrast` 1,3:1, infos : faux positif, aucun texte crème sur fond joint mesuré au navigateur (1440 et 390).
- `cramped-padding` `.rue__chaussee` : faux positif, bande de 64 px à texte centré verticalement.
- Gardés hors détecteur : numéros 01-08 du menu (numérotation de la carte source), émail et lumière au pointeur (signatures
  déclarées), devise « Deux mondes, une table. » (baseline du client), titre « carreau » de la 404 (DESIGN.md, révision 1).

## Contrôles
- Build OK ; `verifier-livraison.mjs` : OK R19. Captures 1440 et 390 (accueil, maison, infos, carte) : DA inchangée.
- Aucun débordement à 390, 800, puis retour à 390 px ; CTA de l'accueil visible dans 390x844 (bas à 812 px au plus).
