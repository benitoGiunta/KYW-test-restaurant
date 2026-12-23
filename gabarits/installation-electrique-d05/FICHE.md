# installation-electrique-d05 « Ligne de lumière » · fiche

**Pour qui** : électriciens résidentiels et petit tertiaire qui vendent l'éclairage et la domotique et possèdent des
photos de chantiers avec des points de lumière visibles (façades, rubans LED, corniches, appliques). Gamme G2/G3.
Parcours principal : « Devis éclairage » (formulaire avec pièce, commune, photo), secondaire : réalisations.
Ambiance sombre, calme, patrimoniale. Déconseillé à un artisan centré sur le dépannage ou sans photos du soir.

## Sections
- Accueil : ouverture photo et ligne ambrée, chapitre épinglé (applique qui s'allume), trois lieux, rangée de
  chantiers pilotée, garanties et conformité, formulaire, questions, pied au mot « lumière ».
- Éclairage, Domotique, Réalisations et 12 fiches, Services (tarifs, méthode borne), Conformité RGIE, Garanties,
  Zone, Devis, Contact, FAQ, 404. 24 pages.

## Composants
`Ligne` (SVG puis canvas, points par photo dans `lignes`), `Fil` (liaison entre sections), `Lieux`, `Fiche`,
`Conformite`, `Garantie`, `Formulaire`, `Questions`, `EnTete`, `Header`, `Footer`, `Photo`.
Mouvement : `src/motion/ligne.ts` et `setup.ts`. Contenu : `src/data/site.ts` (textes dans `copie`).

## Limites
- Changer une photo impose de relever ses points dans `lignes` (et de garder le ratio de l'image dans la case).
- La cour d'ouverture exige une version mobile 4:5 (`cour-mobile`) avec ses propres points.
- Chapitre épinglé et rangée pilotée à partir de 1024 px ; en dessous, défilement et carrousel.
- Formulaire de démonstration : rien n'est envoyé.

## Données exigées
Coordonnées, horaires, TVA, réseaux ; services avec résumé ; 8 à 12 réalisations photographiées dont une vedette à
deux photos (vue large et détail d'un luminaire) et trois lieux éclairés ; points de lumière relevés ; garanties et
certifications prouvées ; communes couvertes ; FAQ.
