# d04 · Registre des chantiers : fiche

## Pour qui
- Entreprises générales résidentielles (construction, rénovation, extension) qui ont plusieurs chantiers photographiés
  et peu de texte : segments et gamme du cahier d04 (`data/portfolio-entreprise-generale/directions.json`, G2).
- Parcours : comparer les réalisations dans un tableau, ouvrir la ligne proche de son projet, demander un devis
  (un clic depuis chaque page, appel ou e-mail).
- Peu adapté : moins de 4 réalisations (registre trop court), ou une entreprise qui vend d'abord une ambiance.

## Pages et sections
- Accueil : titre chiffré, barre de tri (Numéro, Type, Phase), registre, zone, entreprise en 4 lignes, devis court.
- Réalisations (7 fiches) : photo et cartouche, métiers et phases, vues légendées, réalisation suivante.
- Services, Entreprise (équipe, méthode, engagements, inscription, zone), Devis (formulaire et FAQ), 404 « ligne vide ».

## Composants
`Registre`, `Photo` (srcset 640/960), `Fiche4`, `DevisForm`, `Header`, `Footer`, pied KYW. Contenu dans `src/data/site.ts`.

## Signature
Aperçu derrière la ligne au survol, tri animé, morph vignette vers photo d'en-tête (View Transitions) ; en mobile,
registre en cartes et tri collé en bas. Mouvement réduit complet.

## Limites
- Devis sans serveur : le formulaire prépare un e-mail, les fichiers sont à joindre à la main.
- Tri sans filtre. Au-delà d'une vingtaine de lignes, prévoir un filtre.
- Sans View Transitions : simple fondu.
- En mobile, le tri est avant la liste dans l'ordre clavier mais affiché en bas.

## Données exigées
Par réalisation : type, titre, texte, métiers, phases visibles, photos (couverture paysage de préférence) avec légende
et accord d'usage. Entreprise : nom, adresse, téléphone, e-mail, TVA, zone, services, équipe.
