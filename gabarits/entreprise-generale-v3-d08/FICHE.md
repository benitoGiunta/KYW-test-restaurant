# d08 « Du cliché au trait » · fiche

## Pour qui
Entreprise générale qui veut montrer, sur une vraie réalisation, que plusieurs de ses métiers travaillent ensemble.
Segments démontrables : construction neuve sur plan, extension, rénovation énergétique (bardage et toit plat de
l'annexe). Parcours : demander un devis (principal), voir les réalisations (secondaire), téléphone en en-tête.

## Pages et sections (20 pages)
- Accueil : ouverture (h1, sous-titre, deux actions, six services en trois catégories, annexe qui devient trait,
  trois zones reliées aux services), réalisations en rangée défilante, garanties (BCE), formulaire de devis.
- Services : index par catégories avec déroulé ; six pages service (trait de la seule partie ou photo encadrée,
  inclus, capacités enregistrées sans ligne de source, déroulé, chantiers, « Bon à savoir », appel pré-rempli).
- Réalisations : index filtrable par service (boutons radio, sans script) ; neuf fiches (projet, travaux, galerie
  ou séquence en cours de chantier, déroulé, liées, appel).
- Contact et 404.

## Signature
Photo terminée de l'annexe, coupée à 51 % au repos (photo à gauche, trait à droite) ; la coupe glisse au
défilement (épinglage 120 vh dès 1200 × 640), bouton « Voir le trait » en dessous de ce seuil, trois zones (volume, bardage, terrasse) qui revoient leur partie en photo avec le
nom du service. Mouvement réduit : photo et trait côte à côte. Écho : photos encadrées d'un trait de 1,25 px.

## Composants
Propres : `ClicheTrait.astro`, `src/data/{trait-annexe,choix,pages}.ts`. Socle restylé : EnTete, Base (prop
`appeler`), Services, RangeeRealisations, Sequence, Deroule, Formulaire, Photo, PiedSite, FilAriane, SEO.

## Données consommées
`entreprise.{nom, telephone, email, adresse, horaires_bureau}`, `services[].{nom, resume, inclus}`,
`realisations[].{titre, type, texte, photos[].{src, alt, sujet}}`, `methode[]`, `zone.communes`, `devis.champs`,
`garanties[]` ; netteté et sujets d'`actifs.json` ; textes génériques d'`exemples.json`.

## Champs nuls qui masquent un bloc
Commune, année, surface, durée, budget, architecte et contrainte des réalisations : aucune ligne affichée. Réseaux
sociaux, rayon et siège de zone : absents.

## Comptes affichés
« Étape n sur 3 » (déroulé) et « Étape n sur 4 » (séquence) sont calculés sur les éléments rendus. Aucun compte de
métiers ni de zones.

## Limites
- Le trait est vectorisé à la main sur une seule photo (annexe-05) : changer de photo phare demande de retracer
  `trait-annexe.ts`.
- Photo floue (combles) bornée à 560 px.
- Peu de texte au dossier : les fiches et pages service restent courtes (voir RAPPORT.md).
- « Devis gratuit » du sous-titre d'accueil : imposé par le cahier et présent dans les données du client.

## Segments non démontrables
Rénovation globale et artisan tous travaux : les services existent, aucune réalisation dédiée à la signature.
