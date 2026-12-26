# Gabarit « Vous avez » (entreprise générale v3, d14)

**Pour qui** : artisan polyvalent dont les clients arrivent avec une situation concrète (une pièce, un mur, une terrasse)
plutôt qu'un type de travaux. Segments démontrables : artisan tous travaux et extension (cahier), avec des photos de
salle de bain, annexe, terrasse, mur ouvert, toiture et maison. Parcours : choisir sa situation, voir la photo et le
service qui y répondent, demander un devis pré-rempli ou téléphoner.

**Concept** : un seul h1, « Entreprise générale à Malonne : j'ai ... », complété toutes les cinq secondes par une des six
situations. La forme « J'ai ... » revient en échos (têtes de page, filtres du registre, formulaire, appels).

## Pages et sections

| Page | Sections |
| --- | --- |
| Accueil `/` | Phrase à trou (6 choix + Pause, photo et service liés, bouton de devis) ; services en trois catégories (Construire, Rénover, Aménager) ; rangée de réalisations ; zone ; devis avec téléphone en grand |
| `/services/` et 6 pages service | En-tête « J'ai ... » et photo ; pour quels projets ; avant de nous écrire ; déroulé avec appel à l'échange ; réalisations du service ; 2 questions ; appel pré-rempli |
| `/realisations/` | Registre filtrable par situation ; les mêmes chantiers service par service ; appel |
| 9 fiches | En-tête ; le chantier ; ce qui a été fait ; « Comment le chantier a avancé » (3 fiches) ou « En images » ; réalisations proches ; appel |
| `/contact/`, 404 | Formulaire, téléphone, horaires ; 404 avec la liste des services |

## Composants

- Propres à la direction : `PhraseATrou.astro`, `Jai.astro`, `data/choix.ts`, `data/couvertures.ts`, `data/recit.ts`,
  `data/categories.ts`.
- Socle restylé : `EnTete`, `Formulaire`, `Photo`, `Personne`, `Horaires`, `Faq`, `FilAriane`, `Services`,
  `RangeeRealisations` (prop `eviter` : la carte ne reprend pas la photo déjà montrée en tête de page), `Sequence`,
  `Deroule`, `Devis`, `PiedSite`.
- Police locale Bricolage Grotesque (`src/fonts-d14/`), palette prune et rose (`styles/d14.css`), mouvement M1.

## Données consommées

Entreprise (nom, téléphone, e-mail, adresse, horaires de bureau), services (nom, résumé, inclus, photo), réalisations
(titre, type, texte, photos), méthode, zone, champs du devis, FAQ.

## Champs `null` qui masquent un bloc

Commune, année, surface, durée, budget et architecte des réalisations : aucune ligne affichée. Chantiers en cours :
absents. Avis et certifications : aucun bloc.

## Limites

- Six situations, une par service : un service sans photo nette ne peut pas entrer dans la phrase.
- Les situations, les séries de phases et les couvertures sont déclarées par nom de fichier : à refaire pour un autre
  client.
- « Une toiture à isoler » remplace « toiture plate » du cahier (aucune photo nette de toit plat pour ce service).
- Le sous-titre « Devis gratuit » du métier n'est pas repris.

## Segments non démontrables

Neuf sur plan, rénovation globale et rénovation énergétique : la structure les accueille (catégorie et page service),
mais les photos du dossier ne permettent pas de les mettre en avant au premier écran avec la même force.
