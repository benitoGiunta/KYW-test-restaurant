# À demander à l'Entreprise Depasse (par priorité commerciale)

Tout ce qui vaut `null` (ou manque) dans `donnees.json` et qu'un gabarit aurait aimé montrer.

## Priorité 1 : ce qui fait signer
1. **Réalisations** : pour chaque chantier de la galerie, la commune, l'année, le type de bien (époque de la maison),
   la surface, la durée et, si possible, une fourchette de budget ; confirmer quelles photos forment de vraies paires
   avant/après (les 9 fiches actuelles sont regroupées par ressemblance et marquées illustratives).
2. **Assurances** : RC professionnelle et assurance décennale (assureur, attestation) ; rien n'est affirmé aujourd'hui.
3. **Avis clients** : avis Google ou témoignages signés (aucun trouvé en ligne).
4. **Portrait** d'Eric Depasse et photo de l'équipe sur chantier (deux ouvriers qualifiés et un apprenti).

## Priorité 2 : ce qui rassure avant l'appel
5. **Déroulé d'un chantier** : visite sur place (gratuite ou non ?), délai de remise du devis, préparation, réception.
6. **Délai de réponse** à une demande de devis.
7. **Zone** : liste des communes servies ou rayon en km autour de Malonne ; frais de déplacement éventuels.
8. **Chantiers en cours** datés (commune, type, début) pour montrer l'activité.
9. **Architectes** avec qui l'entreprise travaille (références pour la construction neuve).

## Priorité 3 : compléments
10. **Aides** : accompagnement éventuel des clients pour la TVA réduite ou les primes (non publié, retiré des données).
11. **Rénovation énergétique** : châssis, PEB, pompe à chaleur ? (seuls toiture plate EPDM, isolation et bardage sont publiés).
12. **Photos en meilleure résolution** des albums « Rénovation maison », « Sanitaire » et « Garage et piscine »
    (309 x 550 px pour plusieurs) et sans filigrane « D E ».
13. **Accord écrit** pour réutiliser les photos du site hors maquette.
14. **Réseaux sociaux** (aucune page trouvée) et e-mail unique à afficher (info@ retenu ; un gmail figure aussi sur le site).
15. **Recrutement** éventuel (l'entreprise est employeur ONSS depuis 2011).
16. **Portrait du fondateur** (et si possible de l'équipe sur chantier) : aucune photo avec visage dans la collection ; et **photos de maisons neuves terminées, abords faits** (toutes les photos de construction neuve montrent des abords en terre).

## Jury 1 du gabarit d03 (24/12/2026)
- Pour chaque réalisation : la demande du client au départ (ce qu'il voulait changer), pour écrire « demande → résultat ».
- Communes réellement desservies et chantiers situables (au moins la commune), pour une carte de la zone autour de Malonne.
17. **Récit de chaque chantier** (point de départ, travaux faits poste par poste, résultat) et **état réel de chaque
    photo** (avant, en cours, terminé) : la `phase` des photos marque « en cours » des ouvrages visiblement posés
    (révision d02, jury p1).
18. **Commune de chaque chantier** (même approximative) : la page Zone pourrait montrer les chantiers par commune
    (révision d02, jury p1).

## Jury 1 du gabarit d01 (24/12/2026)
- Mêmes besoins que d03 : récit de chaque réalisation (demande, solution, résultat) et communes desservies ; d01 n'a rien inventé (légendes raccourcies, schéma de situation sur les provinces seulement).
- Confirmer que les photos « avant » et « après » du bâtiment en pierre montrent le même bâtiment (la photo « pendant » est dite « du même type »).

## Jury 1 du gabarit d11 (24/12/2026)
- Horaires du week-end (fermé ou non) : seuls les horaires du lundi au vendredi sont publiés.

- (d04, révision 1) Pour chaque chantier publié : commune, année, durée des travaux et demande de départ du client (une phrase), afin d'ajouter une fiche de faits sur les pages réalisations.

## Révision d08 « Calque annoté » (JURY-1, 24/12/2026)
- Photo d'Eric Depasse (et de l'équipe au travail, sans gros plan de visage si refusé) pour /entreprise/.
- Pour chaque réalisation : la demande du client, la solution retenue, la commune et l'année (récit de la fiche).
- Postes réellement exécutés par chantier (la fiche affiche ceux que le texte et les photos montrent).

- (d05 révision 1) Pour chaque réalisation : la demande de départ du client (ce qu’il voulait changer) et la commune du chantier, pour raconter la fiche et classer les chantiers par commune sur la page Zone.

## Révision d03 « Index des réalisations » (JURY-2, 24/12/2026)
- Statut réel de chaque chantier (terminé ou en cours) : donnees.json n'en donne aucun ; d03 n'écrit « Terminé » que si toutes les photos du chantier sont marquées finies (aucun des neuf aujourd'hui).
- Commune de chaque chantier et ce qui restait à faire à la date des photos : la fiche raconte le chantier à partir des seules photos (départ, travaux finis, en cours, encore visible).
- Portrait d'Eric Depasse pour /entreprise/ (aucun portrait au dossier : la page garde la photo de chantier, deux ouvriers de dos).
- (d09, révision 1) Pour chaque réalisation : la demande de départ, les matériaux retenus et l'état actuel (habité, en cours), pour compléter la fiche de faits des pages réalisations ; une liste des communes de chantier pour une carte de zone.

## Ajouts de la révision 1 de d12 (24/12/2026)
- Par chantier : commune, année, durée, contrainte rencontrée et solution (les 9 réalisations n'ont aucun de ces champs).
- Une photo réelle d'Eric Depasse et de l'équipe sur chantier (equipe[].photo est null).
- Pour chaque rénovation : une photo « avant » et une photo « après » prises du même point de vue (aucune n'est marquée « fini » pour la grange en pierre).

## Révision d10, jury p1 (24/12/2026)
- Un portrait d'Eric Depasse et une photo de l'équipe sur chantier (page « L'entreprise »).
- Une photo de toiture plate EPDM où la toiture se voit, et la fiche du chantier de la longère en brique (toiture en tuiles noires).
- La liste des communes où l'entreprise travaille le plus souvent (page « Zone »).

## Révision d13 (24/12/2026, jury p1)
- Pour chaque réalisation : commune, année, durée, demande de départ, résultat (le jury veut des fiches racontées ; tout est `null` au dossier).
- Un portrait d'Eric Depasse ou une photo de l'équipe sur chantier (page « Qui répondra à vos questions »).
- Photos avant / pendant / après d'un même chantier (aujourd'hui « même type de bâtiment »).
- Déroulé type et matériaux employés pour chaque service (pages service : « Ce que ça couvre » se limite aux intitulés), et une photo de garage terminé (jury 2 d01).

## Révision 1 de d15 (jury p1, 24/12/2026)
- Commune, année, demande du client et durée de chaque chantier publié (fiches réalisations : seuls type, travaux, service et phases des photos sont affichés).
- Délais types par service (déroulement des pages services, sans délai faute de donnée).
- Une photo d'Eric Depasse et de l'équipe (la page Entreprise montre un chantier avec deux ouvriers, transformation-02).
- Liste des communes où l'entreprise travaille le plus (la zone n'a qu'un plan schématique des provinces).

- (d02, révision 2) Pour chaque service, deux ou trois phrases propres au métier (ce qui le distingue, une contrainte typique) et, pour la page Zone, les communes où des chantiers ont été faits (pour une carte).

- Visite avant devis, démarches (permis), tour de fin de chantier avec reprise des réserves, TVA réduite : le faites-vous, et avec quels engagements ? (rien à afficher sans votre réponse)
- Jours fériés : l'entreprise est-elle fermée les jours fériés ? (le composant Horaires le suppose par défaut ; donnees.json ne le dit pas).
- (d06, révision 2) Pour chaque réalisation : commune, demande du client, durée, matériaux, difficulté résolue (les fiches n'ont que titre, phrase et photos) ; pour chaque service : délais habituels et prise en charge du permis ; un portrait d'Eric Depasse et son parcours (photo `null`) ; les communes de chantier pour une carte de la page Zone.

## Jury p3 du gabarit d02 (24/12/2026)
- Horaires du samedi, du dimanche et des jours fériés (seuls « lundi au vendredi, 8 h-19 h » sont publiés).
- La photo « grange en cours d’isolation » est-elle bien le bâtiment en pierre de la série, ou un autre bâtiment du même type ?

## Ajouts de la révision 2 de d12 (24/12/2026)
- Pour chaque réalisation : la demande du client, la solution retenue et le résultat (deux ou trois phrases), afin de remplacer les descriptions de photos par un récit de chantier.
- L'état de chaque chantier photographié (terminé ou non) : aucune fiche n'affiche plus de statut faute de donnée.
- Les délais usuels (réponse au devis, durée type d'un chantier) et ce qui est compris dans le prix : demandés par le jury sur les pages services, non écrits faute de donnée.
- Un portrait d'Eric Depasse sur chantier (la page Entreprise montre à défaut la photo des fondations du garage et de la piscine).
- Des photos des combles en plus grande définition (renovation-02 et -05 ne font que 309 px de large et ont été retirées de la fiche).

## Révision 2 de d10 (jury p2, 24/12/2026)
- Photos d'une toiture en travaux (couverture en cours, toiture plate EPDM avec la membrane visible) : aucune au dossier.
- La longère en brique (transformation-08) : est-ce une réalisation à part entière ? Sa demande, ce qui a été fait, sa commune.
- Pour chaque réalisation : la demande du client, ce qui a été fait, la commune (pour des fiches de chantier complètes).
- Portrait d'Eric Depasse et photo de l'équipe (déjà demandé en révision 1).
- Communes desservies autour de Malonne (pour dessiner la zone).

## d13, révision 2 (24/12/2026)
- Portrait d'Eric Depasse sur chantier (accord de publication) et une phrase de sa main sur sa façon de travailler.
- Pour chaque réalisation : la demande du client, la solution retenue, la durée du chantier, le résultat.
- Les communes réellement servies autour de Malonne (pour une carte de la zone).

## d14, révision 2 (24/12/2026)
- Portrait d'Eric Depasse et photo de l'équipe (deux ouvriers, l'apprenti), avec accord de publication : la page entreprise montre faute de mieux une photo d'ouvriers au travail (visages non reconnaissables).
- Horaires : seuls les horaires de bureau (lundi-vendredi, 8 h-19 h) sont connus ; joignable le samedi ? fermé les jours fériés ?
- Pour chaque réalisation : ce que le client avait à faire et le résultat (la fiche n'affiche plus de ligne « À faire » ni « À la fin »).
- Communes réellement servies et commune de chaque chantier (pour une carte ou une liste par secteur sur la page zone).
- Sous-traitance : l'équipe réalise-t-elle tous les travaux elle-même ? (aucune donnée ; ne rien affirmer).

## Jury p3 du gabarit d12
- Ouverture le samedi et le dimanche (les données ne donnent que les heures de semaine).

## Revue de collection, gabarit d10
- Une photo de la façade de la grange (chantier d'isolation) avec le pignon entier : l'original transformation-02 s'arrête au bord du toit (bande blanche au-dessus), le faîtage n'est sur aucune photo.
- (d12, révision finale) Pour chaque chantier : commune, année et point délicat rencontré ; les fiches montrent en attendant trois faits tirés des sujets des photos (ouvrage, matériaux, chantier).
- (d11, révision finale) Des séries avant / pendant / après prises du même point de vue (salle de bain, abords, annexes, garage et piscine) : seules la grange (même pignon) et la maison à baie cintrée (même baie) en ont aujourd'hui ; les autres fiches n'ont plus de comparaison.

## Jury final 2 du gabarit d03 (24/12/2026)
- Un portrait d'Eric Depasse (sur chantier) pour la page « Qui mène le chantier » ; aucune photo de lui au dossier.
- Les communes ou le contour de la zone desservie, pour un tracé de zone (la page zone n'a que des noms de provinces).
- Pour chaque chantier : la demande de départ, ce qui a été fait et le résultat (les fiches ne racontent plus d'étapes tirées des photos).
- Chantiers en cours ou terminés : aucun statut n'est affiché tant que `chantiers_en_cours` est vide.

- (d05, jury final 2) Pour chaque chantier : demande du client, contrainte et solution, commune, durée (les fiches n'en ont aucune).

## Jury final 2 du gabarit d04 (24/12/2026)
- Une photo de la grange une fois les abords terminés (transformation-03 montre encore les abords en terre : l'étape s'appelle « Dernière vue », pas « Après »).
- Des photos plus grandes et plus claires des combles aménagés (renovation-02 et renovation-05 ne dépassent pas 200 px : retirées de la fiche).
- Pour chaque chantier : un fait propre (commune, durée, matériau principal) à la place du bloc « Qui suit le chantier ? », retiré des fiches et des pages de travaux.
- Pour Terrasses et allées : quelles photos viennent du même chantier (actifs.json en compte quatre lieux, la fiche ne raconte plus de temps).
- Les jours et heures d'ouverture du samedi, et le fonctionnement les jours fériés (le site n'affiche plus que « lundi au vendredi »).

## Révision finale 2 du gabarit d06 (24/12/2026)
- Pour chaque réalisation : commune, année, durée, demande de départ du client, travaux exécutés et résultat (le jury
  demande ces fiches ; le cahier interdit d'afficher commune, année, durée tant qu'elles sont absentes).
- Horaires du samedi et du dimanche (seul « lundi au vendredi, 8 h à 19 h » est connu ; rien n'est affiché pour le week-end).
- Politique de confidentialité complète (durée de conservation des demandes de devis, responsable du traitement).
- Un portrait d'Eric Depasse sur chantier (la page Entreprise n'en a aucun ; consigne actuelle : aucun visage).
- Photos de toiture et de bardage finis, nettes (la seule toiture finie montrée est la longère de l'accueil).

## Révision finale 2 du gabarit d12 (24/12/2026)
- Pour chaque réalisation : commune, année, durée du chantier, difficulté rencontrée et résultat (champs `commune`, `annee`, `duree_mois`, `contrainte` à null ; demandés par le jury, non inventés).
- Horaires du samedi, du dimanche et des jours fériés (seul « lundi au vendredi 08:00-19:00 » est connu : le site n'affiche plus de « fermé » déduit).
- Page ou texte « vie privée » pour le formulaire de devis (une ligne d'usage des données est affichée, sans lien faute de page).
- (d15, révision final 2) Pour chaque chantier : la difficulté rencontrée et la façon dont elle a été résolue (récit demande, difficulté, solution, résultat demandé par le jury), plus commune, année et durée ; un portrait de chantier d'Eric Depasse pour /entreprise/ ; les contours des communes servies pour la carte de /zone/.
- (d13, révision finale 2) Par service : le déroulé type (étapes, délais moyens), les points de décision (permis d'urbanisme, primes, choix des matériaux) ; par réalisation : commune, année, durée, demande de départ et résultat ; le délai de réponse à une demande. Le jury final les demande ; rien n'est écrit tant qu'ils ne sont pas confirmés.

## Révision finale d14 (24/12/2026)
- Pour chaque réalisation : la demande de départ du client et la contrainte du chantier (accès, mitoyenneté, bâti ancien…) : les fiches disent seulement les travaux visibles sur les photos, l'état des vues et le résultat (`realisations[].contrainte` est `null`).
- Une carte ou une liste des communes desservies (rayon d'action) : la zone ne donne que quatre noms.
- Une photo de l'équipe (sans obligation de visage) pour la page entreprise.

## Ajouts de la révision final3 (d05, 25/12/2026)
- Par chantier : la demande de départ, la contrainte rencontrée, la solution retenue, la commune et la durée (le jury
  veut un récit par fiche ; rien n'est affiché tant que ces cinq points manquent).
- Chantier « Garage et piscine » : une photo du garage fini, ou le nom exact du chantier si le garage n'a pas été fait.
- Engagements « qualité, écoute, passion » : un fait qui les illustre (sinon seuls présence et transparence restent affichés).
- (d03, jury final 3, 25/12/2026) Pour chaque réalisation : commune, année, durée du chantier, demande du client et travaux faits (fiches de 107 à 149 mots, rien de confirmé au dossier).
- (d03, jury final 3) Communes des chantiers (zone limitée aux provinces au dossier : ni carte ni communes affichables sans inventer).
- (d03, jury final 3) Portrait d'Eric Depasse sur chantier (la page Entreprise ne montre que des ouvriers de dos).
- (d06, jury final 3, 25/12/2026) Délai habituel de rappel après une demande de devis, et qui rappelle (le devis dit seulement qu'Eric Depasse lit la demande et recontacte).
- (d06, jury final 3) Pour chaque réalisation : demande du client, contrainte, commune, année ou durée (les fiches racontent seulement ce que montrent les photos).
- (d06, jury final 3) Phrase sur l'usage et l'effacement des données du formulaire (mentions, devis) : à valider.

## Jury final 3, d04 (25/12/2026)
- Portrait d'Eric Depasse et photo de l'équipe sur chantier (visages acceptés ou non) : /entreprise/ montre faute de mieux les deux ouvriers de dos sur les fondations (garage-piscine-04).
- Pour chaque réalisation publiée : demande du client, contrainte principale, solution retenue, commune, durée et surface (accord pour publier la commune) ; aujourd'hui `null`, les fiches ne disent que les services, les postes et les vues.
- Garage et piscine : une photo du garage terminé (aucune au dossier).
- Grange (batiment-en-pierre) : une vue après aménagement des abords, pour nommer la dernière étape « Après ».

## Révision finale 3 du gabarit d12 (25/12/2026)
- Par réalisation : commune, année, durée, demande du client, difficulté rencontrée et solution (le jury les demande ; tout est `null` dans donnees.json).
- Zone : liste des communes réellement desservies et commune de chaque réalisation (pour situer les chantiers ; aujourd'hui quatre entrées larges).
- Jours fériés : l'entreprise répond-elle ces jours-là (le site applique la règle du socle : fermé) ?

- (d15, révision final 3) Pour chaque chantier : la demande de départ, la difficulté rencontrée et le résultat (une ligne chacun), en plus de la commune, de l'année et de la durée ; une photo des fondations en plus grand format (la seule au dossier fait 800 px).

- d14 (révision final3, 25/12/2026) : pour chaque chantier, situation de départ, problème à résoudre, commune et année (récit des fiches) ; portrait d'Eric Depasse ; rayon ou communes desservies pour une carte de zone.
- d02 (révision final 3, 25/12/2026) : pour chaque chantier, commune, année, durée, contrainte rencontrée et solution (fiches de 103 à 142 mots) ; une photo plus grande (≥ 1000 px de large) de la grange avant et après travaux ; une photo du garage fini (« Garage et piscine » ne montre le garage qu'en élévation) ; confirmation que transformation-02 montre bien la grange.
- (d11, révision finale 3) Par réalisation : la difficulté rencontrée sur le chantier et le résultat dit par le client (récit demande → travaux → difficulté → résultat) ; par service : deux ou trois questions que les clients posent vraiment (les six services partageaient les mêmes réponses de la FAQ, bloc retiré) ; liste des communes où l'entreprise a travaillé (plan de secteur de /zone/).
