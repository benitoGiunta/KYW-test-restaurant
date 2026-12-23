# installation-electrique-d02 « Tas de chantiers » · fiche

**Pour qui** : électricien généraliste aux métiers nombreux (dépannage, rénovation, RGIE, bornes, photovoltaïque,
réseau, domotique), résidentiel et petit tertiaire, qui a beaucoup de photos réelles de chantiers. Parcours principal :
trouver sa situation puis demander un devis ; secondaire : appeler (bouton dans l'en-tête de chaque page). Ambiance
franche : aplat cuivre, capitales larges, preuves en vrac puis rangées.

## Sections et pages (24 pages)
- Accueil : phrase et tas de 16 tirages (8 au téléphone), liste des 14 situations (lignes dépliables), chapitres,
  garanties, conformité RGIE, questions, devis, pied.
- `/situations/<id>/` (14), Réalisations, Tarifs, Devis (`?situation=` préremplit), Contact, FAQ, Garanties, Zone,
  Conformité RGIE, 404.

## Composants
`Tas` (signature, positions fixées à la main), `EnTete` (tête de page avec petit tas), `Actions`, `Img` / `Photo`,
`Certifications`. Mouvement : `src/motion/signature.ts` (rangement du tas dans la liste, pile sur les pages
intérieures, mot de chapitre glissant). Contenu : `src/data/site.ts`.

## Limites
- Il faut au moins une douzaine de photos nettes, recadrables en 4:3 et 3:4 (`outils/photos.mjs`) ; les positions du
  tas (`bureau`, `mobile`, `petits` dans `Tas.astro`) se règlent à la main pour un autre jeu de photos.
- La liste est dimensionnée pour 10 à 14 situations ; avec peu de services, le rangement perd son sens.
- Sans JS ou en reduced motion, l'accueil n'a pas de tas (vignettes rangées dans la liste).
- À 390 px la phrase occupe six lignes : garder une phrase d'accueil d'environ 90 signes au plus.
- Formulaire de démonstration, sans envoi.

## Données exigées
Coordonnées, horaires, TVA, liste des situations et services avec textes, photos légendées et rattachées à une
situation, tarifs de départ, garanties et certifications prouvées, zone, questions fréquentes.
