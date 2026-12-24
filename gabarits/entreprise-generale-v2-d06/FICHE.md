# d06 « Cinq engagements »

## Pour qui
Petite entreprise dont l'argument est la relation : le patron sur le chantier, des échanges clairs, un travail suivi.
Segments démontrables : artisan tous travaux, rénovation globale. Parcours principal V2 ; secondaire V3 (téléphone en
en-tête). Signature : cinq aplats de teintes distinctes (un par engagement écrit) qui s'empilent, onglets visibles.
Demande : au moins cinq engagements écrits par le client et une photo de chantier pour chacun.

## Sections
- Accueil : pile des cinq engagements (le premier porte le h1 et l'action), méthode, six services avec inclus, quatre
  réalisations, contact (téléphone, horaires).
- /realisations/ : un aplat à onglet par type de réalisation. Fiche : texte, photos, travaux visibles, engagement 01,
  autres réalisations du type.
- /services/[id]/ : travaux compris, engagement associé et capacités enregistrées, chantiers où on les voit, autres travaux.
- /devis/ : formulaire en trois temps et méthode. /entreprise/ : engagements, équipe, faits BCE, capacités.
- /zone/ : communes, adresse, FAQ, ce qui s'y construit, horaires. 404 : les cinq onglets.

## Composants propres
`Classeur` (scène collante, aplats animés par timeline de défilement CSS, repli en flux), `Intercalaire`, `Vignette`,
`CarteRealisation` (props `photo`, `sizes`), `Methode` (prop `textes`). Socle : `Formulaire` (prop `intertitres`),
`Base` (prop `appeler`). Réglages (teintes, photos par aplat, voix, h1, action) : `src/data/collection.ts`.

## Données consommées
Entreprise (nom, téléphone, e-mail, rue, commune, horaires, BCE, slogan), services et inclus, réalisations (titre,
type, texte, photos), communes de la zone, champs du devis, engagements, méthode, équipe, expérience du fondateur,
garanties (capacités enregistrées), FAQ.

## Champs `null` qui masquent un bloc
Dans le dossier actuel, `partenaires`, `avis`, `aides`, `chantiers_en_cours` et `recrutement` sont vides : aucune
section ne les attend. Une liste vide (capacités, FAQ, équipe) retire le bloc correspondant.

## Valeurs d'interface hors données
Numéros d'onglet 01 à 05 (ordre) et compteurs calculés (« n chantiers », « n photos »).

## Limites
- Un autre nombre d'engagements change la course de la pile (40 vh par aplat) : au-delà de six, revoir `--pas`.
- Pile active à partir de 900 x 700 avec `animation-timeline` (Chromium) ; ailleurs, et en mobile ou reduced motion,
  aplats en flux.
- `src/data/collection.ts` associe photos et capacités par identifiant et début de libellé : à reprendre pour un nouveau
  client.
- Photos sources de petite taille : vignettes, jamais de bandeau.

## Segments non démontrables
Aucune structure spécifique prête (pas d'avis, d'aides ni de partenaires dans ce gabarit).
