# JURY-1 · consultants-gestion-d11 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 5.6 < 7.2","8 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":5.6,"notes":{"design":5.5,"usabilite":6,"creativite":5,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | technique | Portraits : texte alternatif « Portrait de X » (avec « de Olivier », « de Oscar ») au lieu du sujet d'actifs.json avec le rôle en français, consigne de construction non tenue (src/components/Personne.astro). |
| 2 | F2 | contenu | Fiches /expertises/[id] : blocs « repères » génériques (conseils, listes de questions) et méthode répétée ajoutés, alors que le cahier demande des fiches courtes sans remplissage (src/data/reperes.ts, pages/expertises/[id].astro). |
| 3 | F2 | contenu | Glose « Mise en œuvre » : « Nous faisons avancer au même pas avocats, comptables et banques » attribue à Closing un engagement tiré d'une matière générique d'exemples.json ; revenir à une formulation non engageante. |
| 4 | F2 | design | /cabinet à 1440 : équipe en deux colonnes avec grands vides (biographies très inégales, trois fiches sans biographie). |
| 5 | F3 | contenu | Méthode : « Premier contact » s'affiche sans description alors que donnees.methode[0].description existe. |
| 6 | F3 | usabilite | Accueil à 1440/1024 : pas de bouton « Demander un entretien » sous le dernier atout (conversion du cahier) ; il reste à droite du sous-titre. |
| 7 | F3 | creativite | La liste des cinq atouts sous la phrase est visible dès 0 % et dévoile la bascule ; le cahier la réservait à l'état de repos. |
| 8 | F3 | usabilite | En-tête à 1024 et 390 : bouton « Appeler » sans numéro lisible. |
| 9 | F3 | design | Études de cas : contextes du client en pavés de texte serrés, surtout à 390. |
| 10 | F0 | contenu | cabinet-normal-pleine, cabinet-reduit-pleine, expertises-cession / evaluation-normal-pleine, expertises-reporting-normal : l'étape 1/5 « Premier contact » n'a aucun texte alors que les quatre autres en ont. Écrire la phrase. |
| 11 | F1 | contenu | cabinet-normal-pleine : Frédéric Bethume, Nathan Pirotte et Théo Peters n'ont qu'une photo et des liens, la fiche semble cassée. Ajouter une bio ou les passer en liste compacte nom, rôle, contact. |
| 12 | F1 | contenu | accueil-normal-pleine, etudes-de-cas-normal-pleine : « 23 transactions M&A réalisées, classement FUSACQ 2025 » jouxte « Voir les 28 opérations », et les entrées du registre lues portent toutes 2026. Vérifier les dates (sinon les retirer) et dire la période et le périmètre de chaque chiffre. |
| 13 | F1 | design | cabinet-normal-pleine, cabinet-reduit-pleine : à 1440 la grille d'équipe à deux colonnes laisse de grands trous entre des bios très inégales et une carte orpheline. Une personne par rangée comme à 1024, ou bio courte dépliable. |
| 14 | F1 | usabilite | expertises-normal-pleine, accueil-normal : les expertises sont des lignes de texte sans soulignement ni flèche, rien n'annonce les pages détail. Rendre chaque ligne visiblement cliquable avec un survol propre au site. |
| 15 | F1 | creativite | accueil-normal-epingles : la signature est un texte qui change dans un écran figé (145 %), doublé d'une rangée de cinq vignettes grises illisibles et d'un bas d'écran vide. Faire avancer un objet du métier (dossier de cession en cinq temps jusqu'au closing, une opération réelle par pas), sinon supprimer l'épinglage. |
| 16 | F1 | design | accueil-normal, etudes-de-cas-normal-pleine : hors trois portraits, aucune image ni composition, du texte sur noir partout. Donner un moment visuel par page (chiffre composé en grand, carte des bureaux, frise du registre). |
| 17 | F2 | usabilite | etudes-de-cas-normal-pleine : neuf blocs de prose sans repère puis 28 lignes, très long à 390. Fiche en tête de chaque cas (type, secteur, rôle, repreneur), contexte replié, sommaire ou filtre. |
| 18 | F2 | contenu | etudes-de-cas-normal-pleine, expertises-cession-normal-pleine : « Closing a eu le plaisir / est ravi d'avoir accompagné » répété et mis en grand en vert comme « Notre rôle », sans rôle précis. Réécrire en faits : mandat, actions, issue. |
| 19 | F2 | design | expertises-normal-pleine : le vert est la couleur de paragraphes entiers et dilue le signal des boutons. Texte en blanc cassé, vert réservé à l'action et au repère. |
| 20 | F2 | usabilite | contact-normal, proposition-normal-pleine : le formulaire commence sous le premier écran (1440 et 390), avec la moitié droite vide à 1440. Le monter à côté du titre. |
| 21 | F2 | contenu | controle.json et expertises-evaluation-normal-pleine : cinq pages d'expertise à 212 à 231 mots, et le même bloc « Où cela s'inscrit » recopié. Ajouter livrables, durée, cas lié ; condenser le bloc commun en frise située. |
| 22 | F2 | design | cabinet-normal, accueil-normal : à 1440 les textes secondaires (bios, registre, vignettes) sont très petits et gris sous des titres massifs. Corps à 17 ou 18 px avec mesure limitée. |
| 23 | F3 | design | accueil-normal (360) : trois boutons d'en-tête collés au nom. Passer « Appeler » en icône ou dans le menu. |
| 24 | F3 | technique | accueil-reduit-pleine : bande sombre sous le pied de page KYW à 1440 et 1024. Vérifier la hauteur résiduelle (possible effet de capture). |
| 25 | F3 | contenu | cabinet-normal-pleine et pied de page : « 0476767600 » ressemble à un numéro factice, formats de téléphone inégaux, « linkedin » sans capitales. |

Preuves et carte du critique : `jury/p1/PREUVES.md`, `jury/p1/CRITIQUE.md`.
