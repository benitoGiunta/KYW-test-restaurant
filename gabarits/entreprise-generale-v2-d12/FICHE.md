# Fiche · entreprise-generale-v2-d12 « La façade s'ouvre »

## Pour qui
Entreprise de construction neuve en maçonnerie qui a une réalisation spectaculaire à montrer et veut un site ample.
Segment démontrable : neuf sur plan. Parcours principal V5 (voir les réalisations), secondaire V2.

## Sections et pages
- Accueil : h1 aux deux bords et fenêtre de brique qui s'agrandit jusqu'à la façade, la maison à la baie cintrée,
  inclus du gros œuvre et autres services, huit autres réalisations, engagements, contact.
- Réalisations (index en rangées et 9 fiches), 6 pages de service, Devis, Entreprise, Zone, 404 (21 pages).

## Composants
`DeuxBords`, `Seuil` (photo, feuille, texte, liste, vide), `Rangee` (image qui s'élargit au survol et au focus),
`Figure` ; socle : `EnTete`, `Formulaire`, `FilAriane`, `Methode`, `Personne`, `Photo`, `Horaires`, `PiedSite`.
Mouvement M2 dans `motion/gsap.ts` (`ouverture`, `porte`, `seuil`). Styles : `styles/gabarit.css`.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, BCE, TVA, forme, début), services (nom, résumé, inclus,
photo), réalisations (titre, type, texte, photos, sujet et état), engagements, équipe, méthode, capacités, zone,
champs du devis.

## Champs `null` qui masquent un bloc
Commune, année, surface, durée et budget des réalisations ; avis, délai de réponse, déplacement, garantie, aides
fiscales ; portraits de l'équipe (une ligne de texte).

## Structures prêtes pour un segment non démontrable
Aucune section masquée en attente.

## Limites
- La signature demande une façade forte, en paysage, d'au moins 1200 px de large et un détail qui se lit en petit.
  Sans elle, il n'y a pas d'ouverture.
- La position de l'image à 390 suppose une première moitié de titre sur une ligne (« Construction neuve »).
- La photo d'ouverture est agrandie 1,2 fois à 1440 (douce, pas pixelisée) ; `neuf-05`, notée floue dans
  `actifs.json`, est imposée par les données.
- Fiches et services courts quand le dossier a peu de texte.
- Exclusions de la règle « valeurs absentes des données » : numéros d'étape de la méthode et « les 9 réalisations »,
  compte calculé depuis les données.
