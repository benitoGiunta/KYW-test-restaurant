# JURY-final2 · consultants-gestion-d01 (verdict calculé par le workflow, recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.75 < 7.2","5 F0/F1","7 F2 design/usabilité > 2"],"note_stricte":6.75,"notes":{"design":6.5,"usabilite":7,"creativite":7,"contenu":6.5},"etalon":{"lecture":"proche","gabarit":{"design":7,"creativite":7},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** · note stricte 6,75 (seuil 7,2) · design 6,5, usabilité 7, créativité 7, contenu 6,5.
- Étalon : proche (gabarit design 7 / créativité 7 ; étalon 7,5 / 6,5). Signature en image fixe : tenue.
- Motifs : note stricte 6,75 < 7,2 ; 5 F0/F1 ; 7 F2 design/usabilité > 2.
- Preuves et carte du critique : `jury/final/PREUVES.md`, `jury/final/CRITIQUE.md`.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | contenu | /expertises/ : la colonne « au registre » affiche « pas de ligne à part » ou « conseil, sans ligne propre » sur 5 lignes, suivie d'un paragraphe qui explique le fonctionnement de la colonne. C'est un jargon interne au registre : laisser la cellule vide ou un tiret et retirer la phrase explicative (src/pages/expertises/index.astro l. 41 et 48). |
| 2 | F3 | technique | controle-gabarit : 6 WARN page-pauvre (fiches à 240-296 mots pour un seuil de 300). Ne pas remplir sans donnée. |
| 3 | F3 | design | Filtres du registre : à 768, « rachat par la direction 1 » reste seul sur une 2e ligne ; à 1024, un segment de filet orphelin suit le dernier onglet. |
| 4 | F3 | contenu | « Opérations 2026 · 15 opérations » répète le mot. Sur la fiche cession, « 4 des 15 lignes s'ouvrent sur le cas raconté » explique l'interface. |
| 5 | F1 | design | planche-accueil-interactions.jpg (filtre « cession », 1440, 1024, 390) : la bande citron de la ligne 03 est décalée, coupe l'intitulé et « conseil du cédant », sur une ligne sans « le cas » qui paraît sélectionnée ou cliquable. Caler le surlignage sur la hauteur réelle de la ligne (ou sur le texte, ligne par ligne) et ne le poser que sur une ligne qui s'ouvre. |
| 6 | F1 | contenu | planche-expertises-normal-pleine.jpg : « pas de ligne à part » et « conseil, sans ligne propre » sont des notes de base de données montrées au visiteur, cinq fois. Les supprimer (cellule vide ou lien pour en parler) et retirer la colonne « au registre » du tableau Conseil financier. |
| 7 | F1 | contenu | planche-etudes-de-cas-normal-pleine.jpg et planche-accueil-interactions.jpg : les cas sont des communiqués (« Closing est ravi… », « a eu le plaisir… ») et « Intervention » ne dit rien du travail mené. Écrire par cas la situation, la difficulté, le travail et l'issue, en marquant l'illustratif. |
| 8 | F1 | contenu | planche-etudes-de-cas-normal-pleine.jpg : la ligne 06 R-Medic n'a aucun résumé alors que les huit autres en ont un. Le rédiger. |
| 9 | F1 | contenu | planche-expertises-reporting-normal-pleine.jpg et controle.json (page-pauvre : six expertises de 240 à 296 mots) : la page reporting ne dit presque rien du reporting et se remplit avec le texte du conseil stratégique. Ajouter livrables, rythme, déclencheurs, exemple de tableau de bord et questions propres à chaque expertise. |
| 10 | F2 | design | planche-accueil-normal-pleine.jpg (1440, 1024, 768) : « 23 » est petit, aligné en bas d'un paragraphe qui commence plus haut, après un grand vide ; il se lit comme un numéro égaré. En faire un grand chiffre aligné sur la première ligne, rapprocher la section du registre et expliquer l'écart avec les 28 opérations 2026. |
| 11 | F2 | creativite | planches *-normal-pleine : après le premier écran, le registre cède à des sections empilées génériques (cabinet, contact, expertises conseil). Faire porter l'idée aux autres pages : lignes filtrées par expertise, associés reliés à leurs lignes, même état ouvert partout. |
| 12 | F2 | usabilite | planche-etudes-de-cas-normal.jpg : les compteurs « cas 9, cession 4… » ressemblent aux filtres de l'accueil sans état actif visible. Les rendre filtrants ou les écrire en une phrase. |
| 13 | F2 | design | planche-etudes-de-cas-normal-pleine.jpg (390, 360) : le cas ouvert pose un long paragraphe sur aplat citron qui remplit l'écran, sans intertitre « Résultat » alors que le panneau d'accueil en a un. Surligner la seule ligne de titre et reprendre le même gabarit de panneau. |
| 14 | F2 | usabilite | planche-accueil-normal.jpg et planche-expertises-cession-normal-pleine.jpg : « Demander un entretien » (noir), « Demander une proposition » (citron), « Décrire votre besoin » et « En parler avec un associé » se concurrencent. Une action principale avec un libellé et une couleur, la seconde en contour. |
| 15 | F2 | design | planche-cabinet-normal-pleine.jpg et planche-accueil-normal-pleine.jpg : portraits en vignettes, grille 2 + 1 orpheline à 1024 et 768, biographies en lignes très longues sous une petite photo. Portraits plus grands, trois colonnes, longueur de ligne limitée. |
| 16 | F2 | usabilite | planche-accueil-normal-pleine.jpg (390, 360) : trois boutons encadrés dans l'en-tête, six filtres en grille puis dix lignes de petit texte mono gris. Garder deux boutons, mettre les filtres sur une rangée défilante ou un sélecteur, agrandir et contraster secteur et rôle. |
| 17 | F2 | usabilite | planche-proposition-normal-pleine.jpg : dix champs, puis huit liens d'expertise qui font sortir du formulaire. Replier les champs facultatifs et retirer la colonne de liens. |
| 18 | F3 | design | planche-accueil-interactions.jpg (fiche cession 1440) : « Fermer » flotte au-dessus et à droite du tableau de métadonnées, hors grille. L'aligner sur l'en-tête du panneau. |
| 19 | F3 | design | planche-etudes-de-cas-normal.jpg et planche-cabinet-normal-pleine.jpg : le folio « f° 07 » répète le titre et le fil d'Ariane et sa numérotation ne renvoie à rien de visible. Lui donner un rôle (sommaire) ou le retirer. |
| 20 | F3 | contenu | planche-accueil-normal-pleine.jpg : « le cas + » dans le registre puis « lire le cas → » dans la liste des cas. Un seul libellé et un seul signe. |
| 21 | F3 | technique | controle.json (phrases-copiees-accueil) et planche-expertises-cession-normal-pleine.jpg : trois intitulés identiques à l'accueil. Acceptable pour un registre, à ne pas étendre. |
