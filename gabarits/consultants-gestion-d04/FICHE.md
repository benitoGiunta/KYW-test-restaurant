# FICHE d04 « La main passe »

Cinq entreprises qui ont changé de mains, racontées par les noms de ceux qui cèdent et reprennent.

## Pour qui
- Profil : cabinet de transmission dont les références nomment les dirigeants avant et après l'opération.
- Segment démontrable : transmission (cession, acquisition, transmission familiale, évaluation, levée de fonds).
- Parcours : V1 (demander un entretien : en-tête, héros, fin d'accueil, `/contact`), V5 (proposition écrite : `/proposition`).
- Gamme G1, mouvement M2 (GSAP, sans Lenis).

## Pages (15)
Accueil ; `/expertises` et 8 fiches ; `/etudes-de-cas` ; `/cabinet` ; `/contact` ; `/proposition` ; 404.

## Sections de l'accueil
Héros (h1, sous-titre, entretien) ; cinq passations en écran partagé (signature) ; trois situations (cession, acquisition,
relève familiale) ; autres opérations ; équipe ; invitation au premier entretien.

## Composants propres
- `Passation.astro`, `src/motion/passations.ts`, `styles/signature.css` : signature « le témoin passe » (épinglage CSS
  145 vh en bureau, filet vertical au scrub en mobile, statique en mouvement réduit et sans JS).
- `Temoin.astro` : témoin des pages intérieures. `Suite.astro` : invitation de fin de page.
- `data/contenu.ts` : voix, verbes des passations et des témoins. Socle : en-tête, formulaire, fil d'Ariane, pied.

## Données consommées
`cabinet` (nom, forme, fondation, présentation, atouts, adresse, bureaux, téléphone, familles de services, introduction
d'équipe, invitation au contact, inscription acquéreur), `expertises[]` (nom, résumé, problèmes, déroulé), `references[]`
(client, secteur, contexte, intervention, résultat), `transactions[]`, `consultants[]` (nom, rôle, note, photo),
`methode[]`, `ressources[]`, `honoraires.premier_entretien.cout`, `faq` / `exemples.json`.

## Champs absents : ce qui disparaît
- `cabinet.email` : aucun lien e-mail ; contact par téléphone et formulaire.
- `consultants[].parcours`, langues, certifications : portraits avec nom, rôle et note seuls.
- `honoraires.premier_entretien.duree`, méthode, TVA : seule la mention « sans engagement » est affichée.
- Expertise sans `deroule` : la colonne « Avec Closing » reprend le résumé découpé en points.

## Limites
- La signature demande des références qui nomment cédant et repreneur (cinq ici). Avec moins, adapter `contenu.ts` et la
  course (29 vh par passation) ; sans noms, ce gabarit ne convient pas.
- Verbe de chaque passation écrit dans `contenu.ts` : à reprendre de la source du prospect.
- Fiches d'expertises peu documentées : courtes (208 à 287 mots).

## Structures prêtes pour un segment non démontrable
Fiches « Avant | Avec » et écran partagé `/expertises` : réutilisables pour du conseil en gestion (diagnostic, contrôle
de gestion) si le dossier fournit problèmes et déroulés.

## Exclusions de contrôle
Aucune.
