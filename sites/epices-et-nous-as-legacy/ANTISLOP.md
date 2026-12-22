# ANTISLOP, Épices & Nous, legacy (Delivery Gate)

Skills : antislop 4.1.4 (@39f240b) avec ui, copywriting, human, layoutmobile ; frontend-design (@c82f95b) ; avoid-ai-writing-fr 1.0.0 (@1dac06d).
Design Read : site institutionnel d'un restaurant de quartier, ENERGY 1 / RHYTHM 2 / MOTION 1 (voir DESIGN.md).
Impeccable 4.13.20 : 21 signalements avant (7 slop, 14 quality), 0 après.

## Changements
- Papier crème désaturé vers un blanc teinté du taupe du logo (R-37 : le crème venait de la direction ; conflit tranché sans le propriétaire, selon la consigne R&D « garder la direction, retirer le slop »).
- Survol du bouton Menu (bande taupe) : 3,9:1 porté au-delà de 7:1 ; interlignage de la lettre de clôture 1,12 porté à 1,3.
- Copy du client réécrite sur les faits (19 textes) : « adresse incontournable », « sincérité et authenticité », « idéalement situé », « artisans de la convivialité », « Un duo aux fourneaux, une passion partagée », « Il illustre parfaitement leur vision », « évoquent avec émotion », « Ici, chaque assiette raconte une histoire », « Le duo passionné ! », « merveilles de saison », « Prenez le temps de les découvrir », titres à deux-points.
- Citation Vlan (presse, entre guillemets) laissée telle quelle.

## Block 1, Hard Gate
- R-02 PASS : 0 tiret cadratin dans le texte des 7 pages.
- R-03 PASS : débordement 0 px à 390 et 1440 px.
- R-17/18/36/38 PASS : dates d'actualités, prix, guides sourcés ; rien ajouté (« habitués » reformule « clientèle fidèle » du dossier).
- R-23/24/26 PASS : nav vers 6 pages existantes, `tel:`, réservation externe réelle.
- R-25 PASS : contrôle Chromium (couleurs oklch converties) sur accueil, à propos, carte, réservation, menu : aucun texte sous le seuil.
- R-27/28/34 PASS (N/A). R-32 PASS (focus visible, menu popover natif). R-33 PASS. R-35 PASS par build, captures, 0 erreur console (pas de clic enregistré élément par élément). R-37 PASS (conflit crème consigné ci-dessus). R-39 PASS. R-40 PASS.

## Block 2, Purpose-Gate
R-01 PASS ; R-04 PASS ; R-06 PASS (aucune capitale espacée) ; R-07/08/09/10/12/13 PASS ; R-14 PASS (rangées à filets, pas de cartes) ; R-19 PASS (un reveal, figé en reduced motion) ; R-22 PASS.

## Block 3, Liveliness
PASS : dials déclarés ; focal par écran ; un accent (bouton orange) ; motif (rebord du prix, lettre de clôture).

## Block 4, Craftsmanship
C-1 à C-5 PASS ; R-05 PASS (structure du site client conservée, sections variées) ; R-11, R-15, R-16, R-20, R-21 (clair, cohérent avec le site client), R-29, R-30, R-31 PASS.

**Gate : PASS** (réserve : R-35 par capture et inspection).
