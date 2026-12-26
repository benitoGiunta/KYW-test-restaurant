# Gabarit « Aplats de métier » (entreprise-generale-v3-d06)

**Pour qui** : petite entreprise générale dont l'argument est la relation et le soin, et qui veut que ses métiers se
lisent d'abord. Segments visés : rénovation globale, artisan tous travaux, extension. Parcours principal : lire les
métiers, puis demander un devis (V2) ; téléphone en repli (V3).

**Pitch** : trois grands aplats de couleur, un par famille de travaux (Rénover sapin, Construire brique, Aménager
ardoise), chacun avec ses services écrits en grand et une photo ; ils se recouvrent au défilement. Crème, Literata et
Work Sans, filets or, angles vifs. Mouvement M1 sans moteur (CSS `view-timeline`).

## Pages (20)

| Page | Sections |
| --- | --- |
| Accueil `/` | 3 aplats (scène collante ≥ 900 × 620), 6 réalisations, engagements, coordonnées et formulaire |
| Services `/services/` | 3 bandes de catégorie, 2 services chacune (photo, nom, inclus), appel |
| Service `/services/[id]/` (6) | Aplat, pour quels projets, déroulé et fin de chantier, chantiers du métier, questions, appel |
| Réalisations `/realisations/` | Filtre par service sans JS, registre (vignette, réalisation, service, au programme) |
| Fiche `/realisations/[slug]/` (9) | Aplat, le chantier, en photos, pour un projet comparable, chantiers voisins, appel |
| Contact `/contact/` | Coordonnées sur aplat, formulaire |
| 404 | Aplat ardoise, six services, devis |

## Composants

Socle : en-tête, formulaire, photo, horaires, fil d'Ariane, pied, `RangeeRealisations`, `Deroule`. Propre : `Aplats`,
`Engagements`, forme `.intercalaire` (theme.css). Données du gabarit : `categories.ts`, `travaux.ts`, `pages.ts`.

## Données

Consommées : entreprise (nom, coordonnées, TVA, horaires), zone, services (nom, résumé, inclus), réalisations (titre,
texte, photos et sujets d'actifs.json), engagements, garanties BCE, FAQ, champs du devis, `exemples.json`.

Champs `null` ou vides qui masquent un bloc : avis, communes, années, surfaces, durées et budgets des chantiers,
portraits. Aucun n'est remplacé.

## Limites

- Trois familles de travaux attendues (un aplat et une couleur chacune) ; une autre répartition demande de reprendre
  `categories.ts` et la course de la scène.
- La scène demande une photo 4:5 par famille ; les combles et la salle de bain ont des photos petites ou floues,
  repoussées en fin de série (champ `floue`).
- `pages.ts` et `travaux.ts` sont rédigés pour ce client : à réécrire pour un autre.
- Recouvrement absent sous 900 px de large ou 620 px de haut, en mouvement réduit et sans `animation-timeline` : les
  trois aplats se suivent.
