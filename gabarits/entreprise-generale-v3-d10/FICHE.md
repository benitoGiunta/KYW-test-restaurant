# Fiche · entreprise-generale-v3-d10 « Dedans, dehors »

## Pour qui
Entreprise générale qui travaille autant à l'extérieur qu'à l'intérieur des maisons. Segments démontrables : extension, artisan tous travaux, rénovation globale. Gamme G2. Parcours : voir en un écran si son besoin est dehors ou dedans (V2), demander un devis ou appeler (V5).

## Apparence
Fond pierre chaude (premier écran, devis, pied), plan chaux (réalisations), plan ardoise (déroulé), accent mousse foncé ; titres en Instrument Serif.

## Sections et pages (20)
- Accueil : seuil (porte au centre, 4 services « Dehors », 2 « Dedans », bascule), 6 réalisations en grille, déroulé en 3 étapes, formulaire et appel.
- Services (index par catégorie et 6 pages), réalisations (index filtrable et 9 fiches), contact (type pré-rempli par `?type=`), 404.

## Composants
`Seuil.astro` (signature), `data/{categories,photos,pages}.ts`, `styles/d10.css` ; socle : `EnTete`, `Formulaire`, `Services` (prop `detail`), `RangeeRealisations` (prop `resume`), `Deroule`, `Faq`, `FilAriane`, `Photo`, `PiedSite`, `SEO`, `Horaires`.

## Données consommées
Entreprise et contacts, zone, horaires, 5 à 6 services avec leurs inclus, réalisations (nom, texte, service), `methode`, `faq`, `exemples.json`, photos d'`actifs.json` (netteté, sujet).

## Champs vides (aucun bloc affiché)
`partenaires`, `avis`, `aides`, `chantiers_en_cours`, `recrutement` : le gabarit n'a pas de section pour eux.

## Adapter
- Les services doivent se ranger en deux côtés (table `data/categories.ts`) ; le seuil est dessiné pour 4 + 2.
- La photo d'ouverture est une porte verticale (recadrage 3:4) ; Dehors et Dedans ont chacun leur photo (`Seuil.astro`).
- Segments non démontrables prêts à remplir : bloc avis ou partenaires à ajouter entre réalisations et déroulé.

## Limites
- Photo d'ouverture : porte d'une maison en construction (choix du cahier et de la critique contre la règle « ouvrage terminé sur la moitié de la largeur »), jamais dite terminée.
- Toiture-façade n'a aucune réalisation propre : le filtre des réalisations ne la propose pas.
- Fiches de réalisation courtes (115 à 169 mots) : un `texte` d'une phrase par chantier au dossier.
- Combles aménagés : toutes les photos sont floues ; annexe bois et terrasse : une seule nette.
