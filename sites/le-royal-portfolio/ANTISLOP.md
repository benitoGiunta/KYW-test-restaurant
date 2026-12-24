# Anti-slop, Le Royal portfolio (23/12/2026)

Mesure Impeccable 4.13.20 sur dist/le-royal/portfolio/ : avant 27 (slop 14, 13 distincts) ; après 18 (slop 7, 5 distincts).

## Changements
- Texte : 11 textes réécrits (terrasse, maison, carte, 404, métadonnées) ; « moules du mardi » complété en « du mardi et du jeudi ».
- Doublon retiré : « Au numéro 13 de la Place du Théâtre » (l'adresse est affichée à côté).
- UI : 7 surtitres au-dessus des titres retirés ; flèches décoratives retirées ; libellés en casse de phrase.
- Barre d'état : bouton Pause / Lire (défilement conservé, signature du gabarit).
- Qualité : texte d'au moins 13 px ; en-tête ajusté à 390 et 320 px ; image d'aperçu avec src de départ.

## Signalements gardés
- marquee (7) : barre d'état déclarée dans DESIGN.md ; pause au bouton et au survol, coupée en reduced-motion.
- cramped-padding « etat » (7) : filet de 1 px, texte centré verticalement : faux positif.
- cramped-padding « clair », « section », « salle » (4) : bandes pleine largeur, marges portées par .wrap : faux positif.

## DA et faits
- Palette, polices, mise en page, concept inchangés. Slogan « au cœur de Namur » gardé : baseline du client (donnees.json).
- Mots géants « Terrasse, Théâtre, Brasserie » gardés (signature). Aucun fait sourcé retiré, aucun ajouté.
