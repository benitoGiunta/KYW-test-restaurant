# Fiche · entreprise-generale-v2-d10 « L'enveloppe »

## Pour qui
Entreprise qui rénove l'enveloppe des maisons (toiture plate, isolation, bardage) et veut l'expliquer simplement.
Segments démontrables : rénovation énergétique, rénovation globale. Parcours principal V2 (demander un devis),
secondaire V5 (voir les réalisations). Ton expert technique, mouvement M2.

## Sections et pages (21)
- Accueil : façade retracée à la craie puis photo découverte rang par rang (course 140 vh au bureau, une passe au
  toucher), la grange en trois photos, le toit, trois gestes sur l'enveloppe en onglets, deux questions, contact.
- Réalisations (liste à photo active, rangement par travaux) et 9 fiches, 6 pages de service, Entreprise, Zone,
  Devis (type de travaux en onglets), 404 (le dessin seul).

## Composants
`TraitPhoto` (signature : SVG de `src/data/trace.ts`, produit par `outils/trace.py`), `Onglets`, `Cliche`, `Appel` ;
socle : `EnTete`, `Formulaire`, `Faq`, `FilAriane`, `Horaires`, `Photo`, `Personne`, `PiedSite`. Contenu propre dans
`src/data/d10.ts`, styles dans `src/styles/d10.css`, pilote dans `src/motion/trait.ts`.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, forme, BCE, TVA, début, ONSS), services (nom, résumé, inclus),
réalisations (titre, type, texte, photos, services), équipe, engagements, méthode, capacités enregistrées,
expérience du fondateur, zone, champs du devis, FAQ, conseils d'`exemples.json`.

## Champs `null` qui masquent un bloc
Commune, année, surface, durée, budget, architecte et contrainte des réalisations ; réseaux, rayon en km, avis,
délai de réponse ; portraits de l'équipe (une ligne de texte).

## Structures prêtes pour un segment non démontrable
Aucune section masquée en attente.

## Limites et adaptation
- La signature demande une photo frontale d'un bâtiment et un relevé tracé pour elle (points à l'oeil dans
  `outils/trace.py`, même ratio que la photo) : à refaire pour chaque client.
- Photos de petite largeur, souvent prises en cours de chantier : pas de bandeau photo.
- Étiquettes de photo : le sujet est découpé aux « : ; , » ; un sujet sans ponctuation reste d'un bloc.
- `charger.ts` retire des sujets les notes internes de tri (visages, faible lumière).
- Exclusions de la règle « valeurs absentes des données » : comptes de chantiers, de photos, de postes et de
  capacités, calculés depuis les données.
