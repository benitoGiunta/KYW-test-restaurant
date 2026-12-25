# JURY-1 · consultants-gestion-d06 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.6 < 7.2","7 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":6.6,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER**. Motifs : note stricte 6,6 < 7,2 ; 7 F0/F1 ; 5 F2 design/usabilité > 2.
- Notes : design 6,5 · usabilité 7 · créativité 6,5 · contenu 6. Étalon : lecture « en_dessous » (gabarit design 7, créativité 7,5 ; étalon design 7,5, créativité 6,5). Signature sur image fixe : tenue.

## Corrections (verbatim du verdict)

1. F2 créativité — La signature ne s'active qu'à partir de 880 px de hauteur de fenêtre (src/motion/signature.ts, constante BUREAU) : sur les portables courants (1366x768, 1440x800, 1536x864), seules la mosaïque et la bande statiques sont visibles.
2. F3 design — Vers 75 % de la course épinglée, les cases en vol se chevauchent : chiffres et libellés se superposent aux portraits.
3. F3 design — À 100 %, la bande des cinq chiffres n'est pas pleine largeur : un portrait reste en colonne 6 et la case d'action reste dans la mosaïque des portraits (écart mineur au cahier).
4. F3 usabilité — Fiche cession : la case « Cas liés » forme un long bloc de petit texte dense dans une seule colonne, à 1440 comme à 390.
5. F3 contenu — /proposition : « Thierry est expert labellisé… » s'affiche sans nom de famille ni rôle (Thierry Dehout, fondateur).
6. F3 contenu — 404 : 35 mots visibles, le cahier en demande au moins 40.
7. F0 design — planche-cabinet-normal-pleine.png (1024) : la case « Demander un entretien » casse le mot en « Demande / r un / entretien ». Élargir la case (deux colonnes) ou réduire le corps, et interdire la coupure dans un mot.
8. F0 contenu — planche-etudes-de-cas-normal-pleine.png et planche-expertises-cession-normal-pleine.png : les 28 opérations et tous les cas sont datés « 2026 » pour un cabinet fondé en 2009, avec 23 transactions au classement 2025. La date paraît fausse. Mettre l'année réelle de chaque opération, ou retirer l'année.
9. F1 design — planche-accueil-normal-epingles.png (25 à 75 %) : voile gris sur toute la scène, bloc or « 28 » qui couvre des visages, puis cases qui se chevauchent avec des trous et « 2009 » translucide posé sur « Demander un entretien ». Déplacer les cases sans voile, transparence ni croisement, en laissant le bouton intact ; chaque image de la course doit tenir comme une composition.
10. F1 contenu — planche-accueil-reduit-pleine.png et planche-accueil-normal-pleine.png (768, 390, 360 ; 1440 et 1024 en mouvement réduit) : les cinq chiffres sont dans la mosaïque puis répétés dans « Le cabinet en cinq chiffres ». N'en garder qu'une occurrence.
11. F1 contenu — planche-expertises-montage-financier-normal-pleine.png, -levee-de-fonds, -cession, -evaluation : le bloc « Comment ça se passe » (deux paragraphes et cinq étapes, repris aussi du cabinet) est recopié de page en page et pèse plus que le propos propre. Le garder sur le cabinet et écrire pour chaque expertise son déroulé, ses questions fréquentes et l'associé référent avec photo (controle.json : 5 pages sous 300 mots).
12. F1 design — planche-expertises-montage-financier-normal-pleine.png (390, 360) : une liste de mots-clés finissant par « etc. » est composée en grand titre serif dans un aplat or qui remplit l'écran. Écrire une phrase courte en titre et passer la liste en corps de texte à puces.
13. F1 créativité — planches des expertises détaillées, contact et proposition : la mosaïque disparaît au profit d'aplats et de colonnes de texte interchangeables. Reprendre la grille à cases (visage du référent, chiffre du registre, cas lié) en tête de chaque expertise.
14. F2 contenu — planche-etudes-de-cas-normal-pleine.png : « Ouvrez une case pour lire l'histoire », mais les cases ne montrent qu'une phrase de communiqué (« a eu le plaisir », « est ravi »). Donner sur chaque case la situation, le repreneur et l'issue, en texte factuel.
15. F2 usabilité — planche-etudes-de-cas-normal-pleine.png (390, 360) et planche-expertises-cession-normal-pleine.png : registre de 28 (ou 15) lignes et cas en texte très dense, sur plusieurs écrans sans repère. Ajouter un filtre par type ou un repli « voir les autres opérations ».
16. F2 design — planche-accueil-normal-pleine.png et planche-cabinet-normal-pleine.png (768) : mosaïque et trombinoscope en retrait par rapport à la colonne de texte (double marge). Les aligner sur la grille de la page.
17. F2 usabilité — planche-accueil-normal.png (1440, 1024) : portraits sans nom ni fonction, alors que 768 et 390 les affichent. Afficher les noms aussi sur bureau.
18. F2 design — planche-contact-normal-pleine.png et planche-proposition-normal-pleine.png (1440, 1024) : colonne or presque vide sur toute la hauteur, lien perdu en bas, grand vide à droite des champs. Ramener l'aplat à sa hauteur utile ou le rendre collant, et remplir la colonne du formulaire.
19. F2 design — planches des expertises détaillées (1024, 768) : les cinq étapes tombent en 4+1 ou 3+2, avec une étape orpheline. Passer en liste verticale sous 1280 px ou en cinq colonnes égales.
20. F2 contenu — planche-cabinet-normal-pleine.png : « reconnue pour : » est suivi de fragments en minuscules (« notre connaissance... »). Rédiger des phrases avec majuscule et une preuve chacune, sans « reconnue » sans source.
21. F3 design — planche-404-normal.png (390, 768) : six grandes cases presque vides avec un petit lien dans un coin, la case manquante ressemble à un bogue. Agrandir le lien, rendre toute la case cliquable et tracer la case vide en pointillé.
22. F3 contenu — planche-cabinet-normal-pleine.png : lien « Parcours » absent pour Bethume, Pirotte et Peters, et liens désalignés. Compléter ou retirer partout.
23. F3 design — planche-expertises-normal-pleine.png : la question du client est en tête et blanche côté Transactions, en bas et grise côté Conseil ; cases « 15 » et « 4 » surtout vides. Harmoniser l'ordre et remonter le contraste.
24. F3 design — toutes les planches : signature « Closing » en petit texte sans dessin et pied de page très maigre (« linkedin » sans majuscule). Dessiner une signature et corriger « LinkedIn ».
25. F3 contenu — planche-proposition-normal-pleine.png : « Thierry est expert labellisé » sans nom ni fonction, et l'aide « Vous hésitez sur la bonne case » placée après le formulaire. Nommer Thierry Dehout et placer l'aide près du champ « Votre besoin ».

Preuves : `jury/p1/PREUVES.md` ; carte : `jury/p1/CRITIQUE.md` ; contrôle : `jury/p1/controle.json`.
