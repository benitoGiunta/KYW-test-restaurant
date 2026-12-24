# Gabarit « Vous avez » (entreprise-generale-v2-d14)

**Pour qui** : artisan polyvalent dont les clients arrivent avec une situation concrète (une pièce, un mur, une terrasse)
plutôt qu'un type de travaux. Segments démontrables : artisan tous travaux, extension. Gamme G3, code de mouvement M1.

**Parcours** : V2 demande de devis (principal, formulaire pré-rempli par la situation choisie), V3 appel (téléphone en
en-tête, mobile compris), V5 réalisations (secondaires).

**Concept** : une seule phrase géante, « J'ai une salle de bain à refaire. », dont le trou se choisit parmi cinq
situations tirées des inclus ; la page se recompose (service, inclus, photos du chantier, lien de devis).

## Pages et sections (21 pages)
- **Accueil** : phrase à trou, réponse (photos, service, inclus, devis), liens des cinq situations, six services, six
  réalisations, zone et horaires, téléphone et e-mail en grand.
- **Réalisations** : phrase par type de travaux, liste des 9 chantiers ; 9 fiches (récit photo « pendant le chantier »
  puis « travail fini »).
- **Services** (6) : phrase par inclus, photo de l'inclus choisi, capacité BCE, chantiers où le service se voit, FAQ.
- **Entreprise** (qui vient, depuis quand, capacités), **Zone**, **Devis**, **404**.

## Composants
`PhraseTrou.astro` (+ `lib/mots.ts`) : le trou et sa liste. `data/situations.ts` : situations, phrases des inclus,
capacités par service. `Vignette`, `PhotoLegendee`, `Methode`, et les composants du socle (en-tête, formulaire,
horaires, FAQ, fil d'Ariane, pied). Styles propres : bloc « d14 » à la fin de `styles/base.css` et `styles/tokens.css`.

## Données consommées
`entreprise` (nom, téléphone, e-mail, adresse, horaires, BCE, année de création), `services` (nom, résumé, inclus,
photo), `realisations` (titre, type, texte, photos et sujets), `zone.communes`, `devis.champs`, `garanties`, `equipe`,
`engagements`, `faq`.

## À l'adaptation
Réécrire `data/situations.ts` (cinq situations tirées des inclus réels, indices de photo sur les sujets d'actifs.json).
Il faut au moins une photo nette par situation.

## Champs `null` sans bloc affiché
Commune, année, surface, durée, budget, architecte et contrainte des réalisations ; durées de la méthode ; portraits de
l'équipe ; partenaires, avis, aides, chantiers en cours, recrutement ; délai de réponse et visite gratuite ; rayon et
siège de la zone ; réseaux. Aucune structure dédiée n'est prévue pour les segments non démontrables.

## Limites
- Photos de chantier de qualité amateur et de petites dimensions : affichées à 480 px au plus.
- Sans JS, la réponse par défaut (salle de bain) reste affichée et les liens des cinq situations restent utilisables.
- Fiches de réalisation courtes (textes du client de 3 à 15 mots).

Aucune exclusion à la règle « valeurs absentes des données ». Aperçu : `apercu.png`.
