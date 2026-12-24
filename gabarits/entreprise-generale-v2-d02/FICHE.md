# Fiche · entreprise-generale-v2-d02 « Cadres emboîtés »

## Pour qui
Entreprise de gros œuvre et de construction neuve qui peut montrer la suite réelle d'un chantier plutôt que des
promesses. Segments démontrables : construction neuve sur plan, extension. Parcours principal V5 (voir les
réalisations), secondaire V2 (demander un devis). Gamme G2.

## Sections et pages (21)
- Accueil : titre et ville avec vignette de la dernière étape, chantier « Garage et piscine » en cinq photos emboîtées
  sur aplats sable, béton, bleu, service construction neuve, autres chantiers, devis, coordonnées.
- Réalisations (registre des neuf chantiers et 9 fiches à boutons « Photo précédente / suivante » et index des
  légendes), 6 pages de service, Entreprise, Zone, Devis, 404.

## Composants
`Emboitement` (signature, `motion/gsap.ts` et `motion/emboitement-temps.ts`), `Cadre`, `Etiquette`,
`CarteRealisation` ; socle : `EnTete`, `Formulaire`, `Faq`, `FilAriane`, `Horaires`, `Methode`, `Personne`, `Photo`,
`PiedSite`. Phases, aplats, sujets et plafonds de largeur dans `src/data/chantier.ts`.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, BCE, TVA), services (nom, texte, inclus), réalisations (titre,
type, texte, photos dans l'ordre de `realisations[].photos`, légendes, `largeur_max`), équipe, engagements, méthode,
capacités enregistrées, expérience, zone, champs du devis, FAQ.

## Champs `null` qui masquent un bloc
Année, commune, surface, durée, budget, architecte et contrainte des réalisations ; réseaux ; rayon en km et siège de
la zone. Aucun bloc vide n'est affiché.

## Structures prêtes pour un segment non démontrable
Aucune section masquée en attente : avis, budgets ou délais demanderaient un bloc à ajouter.

## Limites
- La signature demande un chantier photographié en au moins trois phases, dans l'ordre, sous des cadrages proches.
- Photos de petite largeur : aucune n'est agrandie au-delà de sa `largeur_max` (garage-piscine-04 plafonnée à 600 px).
- Longueurs sous le cahier faute de matière : fiches de 71 à 167 mots, services environ 170, entreprise 172, zone 87.
- À 1024 × 768, la scène d'une fiche (photo et boutons) tient à l'écran ; la fin de l'index des légendes passe dessous.
- Exclusions de la règle « valeurs absentes des données » : numéros d'ordre des photos, des inclus et des champs du
  devis, et compte des réalisations calculé depuis les données.
