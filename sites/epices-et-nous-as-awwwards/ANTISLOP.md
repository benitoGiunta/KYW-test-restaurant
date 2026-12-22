# ANTISLOP, Épices & Nous, awwwards (Delivery Gate)

Skills : antislop 4.1.4 (@39f240b) avec ui, copywriting, human, layoutmobile ; frontend-design (@c82f95b) ; avoid-ai-writing-fr 1.0.0 (@1dac06d).
Design Read : site éditorial d'une maison à deux voix, ENERGY 3 / RHYTHM 3 / MOTION 2 (voir DESIGN.md).
Impeccable 4.13.20 : 14 signalements avant (11 slop, 3 quality), 0 après.

## Changements
- Italique safran réservé au `&` : il ne surligne plus « ris de veau » ni « à deux » dans les titres (cliché « un mot accentué dans le titre »).
- Kickers supprimés : « EN CUISINE / EN SALLE » ne coiffent plus les prénoms, le rôle passe dessous ; `.voix`, repères et boules en casse normale (Boska pour les intertitres), ce qui règle aussi la hiérarchie plate de la page réservation.
- Pied : le slogan « À table, à deux. » (italique 122 px sur chaque page) devient « Venir et réserver » ; interlignages 1,15 et 1,2 portés à 1,3.
- Copy réécrite (9 textes) : statement signature (titre à deux-points) en phrase simple, « Le plat est prêt. La table aussi ? » remplacé, espaces (« dynamique »), histoire (« reflète la passion »), texte de Denis, 404 (« je vous installe » prêté à Sophie), chapô réservation.
- Correctif de copie : les polices pointaient vers `/epices-et-nous/awwwards/` (site d'origine) ; elles pointent vers la copie.

## Block 1, Hard Gate
- R-02 PASS : 0 tiret cadratin dans le texte des 5 pages construites.
- R-03 PASS : débordement 0 px à 390 et 1440 px.
- R-17/18/36/38 PASS : chiffres et guides sourcés, aucun avis, aucun fait ajouté.
- R-23 PASS : photos du client, pas d'avatar.
- R-24/26 PASS : nav vers 3 pages existantes, téléphone `tel:`, réservation externe réelle.
- R-25 PASS : contrôle Chromium sur accueil, carte, réservation, histoire : seul écart, le `&` décoratif du pied (`aria-hidden`) à 2,1:1 avant son allumage au défilement ; pas du texte lu.
- R-27/28/34 PASS (N/A).
- R-32 PASS : focus visible ; `#main:focus` sans contour seulement sur la cible non interactive du lien d'évitement.
- R-33 PASS. R-35 PASS par build, captures et 0 erreur console (pas de clic enregistré élément par élément). R-37 PASS. R-39 PASS (lang, h1 unique, alt, pointer sur les boutons, reduced motion). R-40 PASS (img dimensionnées, hero prioritaire).

## Block 2, Purpose-Gate
R-01 PASS (dégradé du CTA = remplissage au survol, fonctionnel) ; R-04 PASS ; R-06 PASS (plus de capitales espacées) ; R-07 PASS ; R-08 PASS (aucune flèche) ; R-09 PASS ; R-10/12/13 PASS ; R-14 PASS (paire asymétrique, mur d'images varié) ; R-19 PASS (scrub du nom, révélations réduites en reduced motion) ; R-22 PASS.

## Block 3, Liveliness
PASS : dials déclarés et tenus (poster, paire, statement, chiffre, mur, bande) ; focal par écran ; un accent (safran) ; motif (axe + `&`).

## Block 4, Craftsmanship
C-1 à C-5 PASS ; R-05, R-11, R-15, R-16, R-20, R-21 (sombre = brun de la verrière, avec terrain clair « nappe »), R-29, R-30, R-31 PASS.

**Gate : PASS** (réserve : R-35 par capture et inspection).
