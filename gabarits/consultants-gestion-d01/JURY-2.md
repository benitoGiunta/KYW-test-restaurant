# JURY-2 · consultants-gestion-d01 (verdict calculé par le workflow, recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.75 < 7.2","7 F0/F1","8 F2 design/usabilité > 2"],"note_stricte":6.75,"notes":{"design":6.5,"usabilite":7,"creativite":7,"contenu":6.5},"etalon":{"lecture":"proche","gabarit":{"design":7,"creativite":7},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** · note stricte 6,75 (seuil 7,2) · design 6,5, usabilité 7, créativité 7, contenu 6,5.
- Étalon : proche (gabarit design 7 / créativité 7 ; étalon 7,5 / 6,5). Signature en image fixe : tenue.
- Motifs : note stricte 6,75 < 7,2 ; 7 F0/F1 ; 8 F2 design/usabilité > 2.
- Preuves et carte du critique : `jury/p2/PREUVES.md`, `jury/p2/CRITIQUE.md`.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Accueil f° 01 : « classement FUSACQ 2025, établi hors du cabinet » est un fait absent des données et contredit la mention voisine « Chiffre déclaré par le cabinet » (source closing.be, chiffre déclaré par le cabinet). Retirer cette qualification. |
| 2 | F1 | design | Consigne 1 non tenue : « 23 » est à 240 px contre un h1 à 56 px (1440) et à 120 px contre 34 px (390). Le h1 doit rester le plus grand texte de l'accueil. |
| 3 | F1 | contenu | Consigne « aucune colonne ni mention d'année » non tenue : colonne « année » du registre, « 2026 » sur les cartes mobiles, « année 2026 » dans la fiche dépliée, « datées de 2026 » au f° 01. Ces ajouts venaient de la révision 1 (demande du jury p1) ; la consigne du cahier prévaut. |
| 4 | F2 | design | /cabinet à 1024 : la colonne « parcours » du tableau d'équipe fait environ 130 px (2 à 3 mots par ligne, des cellules d'une quinzaine de lignes et plus). Passer en cartes ou élargir la colonne sous 1200 px. |
| 5 | F2 | contenu | /expertises : « Transmission familiale », rangée dans Transactions, porte « en appui » dans la colonne « au registre ». La formule est fausse pour une transaction et obscure ; laisser vide ou expliquer qu'elle n'est pas classée à part au registre. |
| 6 | F3 | design | À 1024, l'en-tête de colonne « année » se coupe en « anné / e » (accueil et fiche cession) ; disparaît si la colonne est retirée. |
| 7 | F3 | design | /etudes-de-cas : ni premier cas déplié ni ligne surlignée, contrairement à la variante prévue au cahier (retrait demandé par le jury p1). |
| 8 | F3 | contenu | Bloc « Votre dossier » des fiches conseil : phrase assemblée bancale (« Évaluation d'entreprise : le plus souvent en support des transactions que nous accompagnons. »). |
| 9 | F3 | contenu | Deux fiches sous le seuil de 300 mots (évaluation 295, transmission familiale 299), WARN page-pauvre ; ne pas combler par du remplissage inventé. |
| 10 | F1 | design | planche-cabinet-normal-pleine et planche-cabinet-normal (1024) : la colonne « parcours » tombe à un à trois mots par ligne, la page s'étire sur des écrans entiers, grand vide à gauche. Sous 1200 px, passer en fiches (portrait + nom + rôle, parcours en pleine largeur dessous) ou placer le titre « Qui suit les dossiers » au-dessus du tableau. |
| 11 | F1 | contenu | planche-expertises-{evaluation, reporting, montage-financier, conseil-financier-strategique, transmission-familiale}-normal-pleine : même bloc de compteurs (15 cession, 5 acquisition, 4, 3, 1) sur cinq pages, sans rapport avec l'expertise ; 295 à 313 mots (controle.json, page-pauvre). Mettre le propre de chaque expertise (livrables, déroulé, cas lié) ou fondre ces pages dans /expertises/. |
| 12 | F1 | contenu | planche-accueil-normal et planche-expertises-cession-normal-pleine : toutes les lignes visibles portent « 2026 » alors que le chapeau dit « depuis 2009 : le registre ». La colonne n'apprend rien et fait douter. Vérifier que ce n'est pas la date de publication (donnée fausse dans ce cas) ; mettre les vraies années ou retirer la colonne. |
| 13 | F1 | contenu | planche-expertises-reporting-normal-pleine (« Quand commencer à préparer une vente ? ») et planche-expertises-montage-financier-normal-pleine (« Par où commence une reprise ? ») : questions hors sujet. Écrire des questions propres à chaque expertise ou ne pas afficher le bloc. |
| 14 | F2 | design | planche-accueil-normal et planche-expertises-acquisition-normal (1024) : l'en-tête « année » se coupe en « anné / e ». Élargir la colonne et interdire la coupure. |
| 15 | F2 | usabilite | planche-accueil-normal et planche-accueil-interactions (390, 360) : six filtres en boîtes sur quatre rangs en escalier, filet orphelin, registre repoussé sous le pli. Grille régulière à deux colonnes ou une rangée à défilement ; raccourcir le chapeau. |
| 16 | F2 | design | planche-accueil-interactions et planche-accueil-reduit-pleine : aucun survol ni transition montré, le mouvement réduit est identique au normal. Donner au registre sa réponse propre (ligne surlignée au survol et au focus, dépli et filtrage en continu), coupée en mouvement réduit. |
| 17 | F2 | design | planche-accueil-normal : la première ligne est en citron au repos, comme sélectionnée, et le même accent sert aux boutons d'action. Aucune ligne allumée au repos ; réserver le citron au survol, à la ligne ouverte et aux actions. |
| 18 | F2 | contenu | planche-etudes-de-cas-normal-pleine : neuf lignes fermées avec un « + » perdu à droite, aucun résultat visible sans cliquer. Ajouter une phrase de résultat (et montant ou année s'ils existent) sur chaque ligne et laisser le premier cas ouvert. |
| 19 | F2 | contenu | planche-expertises-evaluation / -reporting / -montage-financier-normal-pleine : « X : le plus souvent en support des transactions… » et « Décrire votre besoin d'évaluation d'entreprise » sentent le gabarit à trous (boutons sur deux lignes à 390 et 360). Une phrase propre par expertise ; libellé de bouton « Décrire votre besoin ». |
| 20 | F2 | usabilite | planche-expertises-normal : « en appui », gris et souligné sous la colonne « au registre », ne dit ni ce que c'est ni où cela mène. Libellé clair, non cliquable s'il n'y a rien à ouvrir. |
| 21 | F2 | design | planche-accueil-normal-pleine et planche-cabinet-normal-pleine : portraits minuscules aux fonds découpés inégaux, seule image du site. Les agrandir, les recadrer avec les yeux à la même hauteur sur un fond uni. |
| 22 | F2 | design | planche-etudes-de-cas-normal et planche-cabinet-normal : fil d'Ariane, « f° 0x », intertitre et H1 redisent le nom de la page et retardent le contenu à 390. Garder le H1 et un seul repère. |
| 23 | F3 | contenu | controle.json (phrases-copiees-accueil) : la page cession reprend des intitulés de l'accueil (registre filtré). L'enrichir d'un texte propre à la cession. |
| 24 | F3 | usabilite | planche-proposition-normal-pleine : la liste des expertises à côté du formulaire ressemble à un menu mais ne se choisit pas, et tombe orpheline sous le bouton à 768 et 390. La retirer ou la lier au champ « Votre besoin ». |
| 25 | F3 | contenu | planche-accueil-normal : « Les cas racontés, au nombre de 9 » est guindé ; écrire « 9 cas racontés ». |
| 26 | F3 | contenu | planche-expertises-transmission-familiale-normal-pleine : le bandeau « déroulé 2 temps » seul n'apporte rien ; le retirer. |
