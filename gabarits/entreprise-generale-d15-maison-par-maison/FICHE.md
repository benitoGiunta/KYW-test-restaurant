# Fiche · d15 Maison par maison

## Pour qui
- Entreprises générales ou de rénovation de petite taille (indépendant, petite équipe) qui ont des photos de chantiers
  réels, au moins 5 à 7 réalisations avec 3 photos ou plus chacune. Ton magazine calme, sans promesse commerciale.
- Segments : construction neuve, extension, rénovation, aménagements intérieurs et extérieurs.
- Gamme : milieu à haut ; repose sur la qualité des photos, pas sur des chiffres ou des avis.
- Parcours : une couverture, l'article de la réalisation, puis « Demander un rendez-vous » ou « un devis »
  (préremplis avec le numéro lu) ; téléphone cliquable.

## Sections et pages
- Accueil : à la une, début de l'article, tous les numéros, bloc « Parler de votre maison ».
- `numeros/` (sommaire, avec la case « N° 08, votre maison ») et `numeros/<slug>/` (un article par réalisation).
- `services/` (services, numéros liés, aides marquées « exemple »), `entreprise/` (patron, équipe, engagements),
  `contact/` (formulaire `mailto:` sans serveur), 404 « Numéro épuisé ».

## Composants
`Couverture` (4:5, bande de teinte calculée, variante mobile de la une), `Triptyque` (texte, grande photo, deux
vignettes), `Rencontrer`, `Photo` (variante mobile facultative), transition « page tournée » (`styles/tournee.css`).

## Limites
- Sept numéros au gabarit ; la grille du sommaire est pensée pour 7 ou 8 cases.
- Peu de texte par réalisation : les articles sont des exemples à confirmer par le client.
- Photos petites (800 à 900 px) à ne pas placer en grande photo.
- Formulaire de démonstration : ouvre la messagerie du visiteur.

## Données exigées (`src/data/site.ts`)
Identité (nom, TVA, adresse, téléphone, e-mail, horaires, année de début), services, réalisations et photos avec
texte alternatif, `numeros` (titre, recadrage, chapeau, article, photos, services liés), `magazine` (titre de revue,
une, phrase de présence du patron, titre de la page entreprise), `dimensions` des photos, `og.jpg`. Pour la une et la
première photo des services, fournir une variante mobile légère (720 à 800 px, moins de 80 Ko).
