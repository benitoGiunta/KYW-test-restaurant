# Anti-slop : Le Panorama (portfolio), 23/12/2026

Impeccable 4.13.20 : avant 11 signalements (3 slop, 5 distincts) ; après 11 (3 slop, 5 distincts). Tous gardés (ci-dessous) ; le travail porte sur les tells que le détecteur ne voit pas.

## Changements
- Texte : accroches des 6 moments et textes des pages sans chutes à deux-points ni personification ; titres à formule remplacés par leur objet (« L'équipe », « Les coulisses », « Les formules », « Page introuvable »).
- UI : eyebrows retirés (infos gardées dans le texte), pastille « La Pano » sans fond, flèche « La maison » retirée, pulsations et halo limités à moins de 5 s.
- Presse : 3 cartes en citation (titres d'articles présentés comme des avis) passées en liste de liens.
- Honnêteté : formulaire étiqueté « maquette, rien n'est transmis », champs non obligatoires, bouton « Ouvrir Zenchef » ; horaire brasserie affiché « à confirmer ».
- Qualité : contour `:focus-visible` rétabli sur les champs.

## Fait corrigé
- « La salle : 120 places » devient « 120 places intérieures en plus depuis la rénovation » (data/restaurants/panorama-citadelle/dossier.md:16, RTBF).

## Gardés
- `cream-palette` (3) : palette protégée.
- `cramped-padding` footer (5) : faux positif, texte à 17 px (390) et 36 px (1440) du bord, mesuré au navigateur.
- `all-caps-body` (2) : texte courbé des médaillons, signature du gabarit (aria-hidden, repris en légende).
- `tight-leading` 0,95 : grande phrase display `.statement`.
- Baseline « Une expérience culinaire au sommet de la Citadelle » : texte officiel du client.
- Puces numérotées du menu des fêtes : ordre réel des services. Pastilles des libellés `.chapeau` restants : motif du disque.
