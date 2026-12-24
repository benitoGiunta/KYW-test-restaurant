# Gabarit « Le nom en façade » (entreprise-generale-v2-d04)

**Pour qui** : entreprise générale qui agrandit des maisons (annexes, garages, toitures plates, bardage) et veut une
présence de marque nette. Segments démontrables : extension, rénovation énergétique. Parcours : voir les réalisations,
puis demander un devis (téléphone et e-mail en repli).

**Pitch** : le nom écrit en enseigne sur toute la largeur, sous la photo d'une annexe. Plus bas, « Annexes et garages » :
six détails de chantier gravitent autour du titre coupé en deux. Fond chaud, bois et encre, Archivo élargie, angles vifs.
Mouvement M2 (GSAP sur le collage ; mouvement réduit = état final statique ; à 390, bande défilable en arc).

## Pages (21)

| Page | Sections |
| --- | --- |
| Accueil `/` | Enseigne sur photo, Orbite « Annexes et garages », cartes des services face au titre, réalisations, engagements, devis court |
| Réalisations `/realisations/` | Enseigne, filtre par type sans JS, 9 chantiers |
| Fiche `/realisations/[slug]/` (9) | Photo, enseigne au titre, collage de photos, conseil par type, chantiers liés, chantier suivant |
| Service `/services/[id]/` (6) | Enseigne (postes et chantiers en photos), photo collante face aux postes, capacités, FAQ, chantiers |
| Devis `/devis/` | Contact, formulaire, méthode |
| Entreprise `/entreprise/` | Faits, équipe, engagements, registre, méthode |
| Zone `/zone/` | Communes, travaux, adresse, horaires, téléphone |
| 404 | Enseigne « Introuvable », services |

## Composants

Socle (en-tête, formulaire, photo, personne, horaires, FAQ, fil d'Ariane, pied) ; propres : `Enseigne`, `Orbite`, `Vue`,
`Cartes`, `Appel`, `src/motion/orbite.ts`, `src/data/gabarit.ts`, `src/styles/gabarit.css`.

## Données

Consommées : entreprise (nom, coordonnées, horaires, BCE, TVA, forme, création), services (nom, résumé, inclus),
réalisations (titre, type, texte, photos et sujets), zone, devis.champs, engagements, méthode, garanties, équipe, FAQ.

Champs `null` ou vides qui masquent un bloc : réseaux, commune, année, surface, durée, budget, architecte et contrainte
des réalisations, durée des étapes, portraits, partenaires, avis, aides, chantiers en cours, recrutement, délai de
réponse, visite gratuite, rayon d'intervention.

## Limites

- L'orbite demande six photos de détails nettes d'une même famille d'ouvrages (annexes, garages) ; l'enseigne tient sur une
  ligne jusqu'à 14 signes, au-delà le nom passe à la ligne.
- L'en-tête posé sur la photo n'existe qu'à partir de 1024 px.
- Pages courtes (fiches et services sous 250 mots) : la matière du client est courte.
- Structures prêtes pour un segment non démontrable : filtre par type et fiches (commune, année, surface, budget
  s'affichent dès qu'ils sont remplis), bloc avis et portraits quand le client les fournit.
- `src/data/gabarit.ts` porte les photos choisies et les mots du collage : à reprendre pour un autre client.
