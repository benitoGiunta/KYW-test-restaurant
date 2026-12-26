# Gabarit « Le nom en façade » (entreprise-generale-v3-d04)

**Pour qui** : entreprise générale à nom court, avec une façade ou un atelier à photographier, qui construit, rénove et
aménage, et veut une présence de marque nette. Segments démontrables : construction neuve, annexes, aménagements
intérieurs et extérieurs. Parcours : voir les services ou les réalisations, puis demander un devis (téléphone et e-mail
en repli).

**Pitch** : le nom peint en enseigne sur la façade à baie cintrée, entre deux filets ; dessous, les métiers sur fond
bois. Grège, bois, crème et encre, Archivo élargie, photos à angles vifs. Mouvement M0 : rien ne bouge, seuls les états
de survol et de focus changent ; la séquence des fiches à étapes est la seule partie collante.

## Pages (20)

| Page | Sections |
| --- | --- |
| Accueil `/` | Photo et enseigne (h1), Construire / Rénover / Aménager, 4 réalisations, engagements, devis avec formulaire |
| Services `/services/` | 3 familles (photo, nom, inclus), appel |
| Service `/services/[id]/` (6) | Présentation, pour quels projets, déroulé, chantiers liés, questions, appel |
| Réalisations `/realisations/` | Filtre par service sans JS, registre (vignette, réalisation, travaux, service), 9 chantiers |
| Fiche `/realisations/[slug]/` (9) | Tête photo et titre en enseigne, projet, travaux réalisés, séquence ou galerie, autres chantiers, conseil et appel |
| Contact `/contact/` | Formulaire, coordonnées, horaires, zone |
| 404 | Enseigne, services, devis |

## Composants

Socle : en-tête, formulaire, photo, horaires, fil d'Ariane, pied, `Services`, `RangeeRealisations`, `Sequence`,
`Deroule`. Propre : `Enseigne`. Données du gabarit : `categories.ts`, `selection.ts` (couvertures), `chemin.ts`
(photos recadrées), `chantiers.ts` (récits) et `pages.ts` (contexte, travaux, conseils, preuves par service).

## Données

Consommées : entreprise (nom, coordonnées, BCE, TVA, horaires), zone (communes), services (nom, résumé, inclus),
réalisations (titre, texte, photos et sujets d'actifs.json), méthode, engagements, garanties, FAQ, champs du devis,
`exemples.json` (conseils génériques réécrits).

Champs `null` ou vides qui masquent un bloc : avis, partenaires, aides, chantiers en cours, recrutement, délai de
réponse, visite gratuite, rayon d'intervention, portraits, durée des étapes.

## Limites

- L'enseigne demande un nom court (une ligne, corps borné par la largeur et la hauteur de la façade) et une photo où le
  haut laisse la place au mot sans masquer le motif d'architecture (ici l'arc, `object-position: 50% 0%`).
- `chantiers.ts` et `pages.ts` sont rédigés pour ce client : à réécrire pour un autre.
- Fiches à 196-246 mots : matière courte (un bâtiment en pierre n'a que deux photos).
- Structures prêtes pour un segment non démontrable : filtre par service et fiches reçoivent de nouveaux chantiers sans
  code ; rénovation énergétique et toiture se composent en texte tant qu'aucune photo ne les prouve.
