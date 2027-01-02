# ANTISLOP — pizzeria-treviglio, raw-skills (02/01/2027)

Impeccable 4.13.20 (dist) : avant 41 signalements (15 slop, 26 quality, 28 distincts) ; après 33 (10 slop, 23 quality, 21 distincts).

## Changements
- Texte : H1 carte « La carte et les prix » (OG régénérée) ; h2 « Horaires d’ouverture », « Réserver par téléphone », « Réserver une table » (au lieu des questions et images) ; intro infos sans chute à deux-points ; phrase d'annonce retirée sur /four/ ; doublet « familiale et conviviale » réduit à « familiale » ; 404 reformulée.
- UI : 5 sur-titres retirés (accueil, carte, four, infos, 404) ; capitales espacées supprimées (`.etiquette`, en-têtes du tableau) ; interlignage >= 1,3 sur devise, avis et valeurs.
- Plan (infos) : coordonnées GPS retirées du dessin (décor), remplacées par « 5020 Flawinne (Namur) ».
- Qualité : l'itinéraire vise le nom et l'adresse, plus les coordonnées (leçon d'une passe précédente : écart avec le site actuel ; non revérifié ici). `geo` reste dans le JSON-LD (donnees.json).
- Faux contenu : aucun trouvé (avis réels, présentés sans plateforme).

## Gardés
- Fond crème (5) : palette du lieu (R9). Rayures répétées (5) : appareil de briques et claveaux, signature de DESIGN.md.
- `cramped-padding` (4) : voûte « arche-prix », section de séquence pleine largeur, filet de 1 px de la sole (1er élément sans filet), SVG du plan : faux positifs / composition.
- `low-contrast` (le reste) : Impeccable mesure les textes des sections sombres (braise, sole) sur le fond farine. Contrôle navigateur (1440, 800, 390, 5 pages) : aucun texte sous 4,5:1 sur son fond uni, survols des liens d'infos vérifiés ; dégradés non mesurés.
- Numérotation 1 à 4 de la séquence : vraie suite de gestes. « Tout passe par le four » et la lueur : concept déclaré. Descriptions de plats du client : non réécrites.

## Contrôles
Build, élagage, `verifier-livraison.mjs` : OK R19. `scrollWidth` = largeur à 390, 800 et 1440 sur les 5 pages. Captures 1440 et 390 relues : direction inchangée.
