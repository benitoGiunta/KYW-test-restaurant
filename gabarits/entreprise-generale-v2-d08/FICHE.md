# d08 « Calque annoté »

## Pour qui
Entreprise d'extensions et de gros œuvre qui convainc par la technique visible sur ses propres photos de chantier.
Segments visés au cahier : extension, neuf sur plan. Parcours principal V5, secondaire V2 ; gamme G2. Signature : des
repères cerclés et des traits de rappel posés sur les photos, avec cartouche, comme un plan d'exécution. Demande : des
photos de chantier assez nettes pour y désigner des éléments, et une liste de postes par service.

## Sections
- Accueil : ouverture repérée (gros œuvre d'annexe, 4 repères), une annexe du gros œuvre au parement (4 photos), 6 lots
  et leurs postes, un repère par chantier (9), cartouche de l'entreprise, devis.
- /realisations/ et 9 fiches : planches repérées, fiche technique (type, statut de chaque photo, lots), « Du même lot ».
- /services/[id]/ (6) : photo repérée au numéro du poste, postes, capacité enregistrée, chantiers liés, autres lots.
- /devis/, /entreprise/ (cartouche BCE, équipe, engagements), /zone/, 404.

## Composants propres
`PhotoReperee`, `Ouverture`, `Reperage` ; données `src/data/reperes.ts` et `metier.ts` ; styles `src/styles/calque.css`.

## Adapter
Pour chaque nouvelle photo, relever les repères (`x`, `y` en % de l'image, libellé de ce qui se voit) dans
`reperes.ts` ; l'ouverture a ses propres coudes de traits (`OUVERTURE.chemin`), recadrés de 16:10 vers 2,5:1.

## Données consommées
Entreprise (nom, téléphone, e-mail, adresse, horaires, BCE, forme, TVA), services (nom, résumé, inclus), réalisations
(titre, texte, type, photos et sujets), zone, champs du devis, garanties (nom, détail, preuve), équipe, engagements,
FAQ.

## Champs `null` ou vides qui masquent un bloc
Réalisations sans commune, année, surface, durée, budget ni architecte ; `partenaires`, `avis`, `chantiers_en_cours`,
`recrutement`, `delai_reponse`, `visite_gratuite`, portraits d'équipe : aucune section, case ou promesse ne les attend.

## Exclusions de la règle « valeurs absentes des données »
Numéros des repères, des planches, des lots et des champs : numéros d'ordre, aucun fait sur le client.

## Limites
- Les repères sont relevés à la main : sans ce travail, une photo s'affiche nue.
- Fiches et services courts : ajouter commune, année, surface et récit du chantier s'ils sont connus.
- Le formulaire n'a pas de champ fichier (socle) : photos et plans sont demandés en réponse au premier e-mail.
- Structures pour un segment non démontrable : un chantier « neuf sur plan » prend les mêmes planches (plans repérés).
