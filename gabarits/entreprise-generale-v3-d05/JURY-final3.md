# Jury final 3 · entreprise-generale-v3-d05 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.1 < 7.2","6 F0/F1 (dont 1 des règles v3)","7 F2 design/usabilité > 2"],"note_stricte":6.1,"notes":{"design":6,"usabilite":6,"creativite":6,"contenu":7},"lecture_5s":{"que_fait":"Construit et rénove à Malonne ; entreprise générale (H1).","services":"Gros œuvre, extensions, transformations, toiture et façade, aménagements intérieurs et extérieurs (sous-titre du héros).","contact":"0479 25 26 16 et « Demander un devis » dans l'en-tête, « Demander un devis » dans le héros.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"defaut","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"defaut"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** ; note stricte 6,1 (seuil 7,2).
- Motifs : note stricte 6.1 < 7.2 ; 6 F0/F1 (dont 1 des règles v3) ; 7 F2 design/usabilité > 2.
- Notes : design 6 · usabilité 6 · créativité 6 · contenu 7. Étalon : en dessous (gabarit 6,5 / 6 ; étalon 8 / 7).
- Grille : hiérarchie, interaction utile, finition pro et segment équilibré en défaut ; services visibles et pages structurées ok.
- Signature image fixe : tenue.

## Corrections (ordre du verdict)

1. F1 design : fiche « Transformation d'un bâtiment en pierre », h1 coupé dans un mot (« Transformati / on ») de 900 à 1024 px ; colonne du titre trop étroite.
2. F2 technique : photos agrandies en cover. Têtes de fiche x1,3 à 1,54 à 1440 et 1024 (sizes 50vw ignore le format) ; /services/ à 768 x1,5 à 1,6 (sizes 45vw pour une carte pleine largeur).
3. F2 usabilité : séquence de la fiche pierre, photo de l'étape 3 jamais entière sous l'en-tête à 1440×900 et 1366×768 ; texte du parement lu avec la photo d'isolation.
4. F2 design : photo d'ouverture exterieur-01 douce, trottoir et caniveau, aucune construction lisible au premier écran.
5. F2 contenu : étape 1 de la fiche pierre « à transformer en habitation, abords compris » (d05.ts l. 67) : destination et périmètre absents des données.
6. F3 technique : au retrait du pointeur, « Suivant » montre ~0,3 s un texte encre sur aplat pierre (< 4,5:1).
7. F3 usabilité : menu à 390 sans les six services.
8. F3 design : séquences « Étape par étape » clairsemées.
9. F3 contenu : consigne du cahier « exterieur-04 sur 66 % » non mise à jour (arbitrage exterieur-01 sur 60 %).
10. F3 technique : controle-gabarit, 5 WARN page-pauvre et 15 WARN image-surdimensionnee.
11. F0 technique : fiche-tete-pierre-1024/900, H1 coupé dans un mot ; réduire le corps du H1 entre 768 et 1199 px ou élargir la colonne, interdire la coupure dans un mot, vérifier les autres titres longs.
12. F1 usabilité : au survol, « Suivant » prend un fond ardoise sous un texte noir ; passer le texte en clair avec le remplissage.
13. F1 technique : fiche-etapes 1366×768 et 1440×900, l'étape 2 reste active en fin de course, la photo du parement n'apparaît jamais ; abaisser le seuil ou allonger la section.
14. F1 contenu : héros = trottoir pavé seul, mou ; choisir un chantier net ou un héros à deux ou trois types de travaux.
15. F2 design : fiche-tete-combles 1440×900, photo arrêtée à mi-bandeau, aplat ocre dessous ; remplir toute la hauteur.
16. F2 design : chapô de Réalisations collé aux filtres ; 32 à 40 px d'espace.
17. F2 usabilité : filtre « Toiture, isolation et façade » montre des cartes d'autres familles ; afficher l'étiquette secondaire.
18. F2 créativité : colonnes Construire, Rénover, Aménager à filets noirs ; donner à chaque colonne la couleur de sa famille.
19. F2 design : garage et piscine, « Étape par étape » = petite photo paysage et quatre textes dans le vide ; agrandir le visuel, resserrer.
20. F2 contenu : bloc « Comment se passe le chantier » identique partout, fiches courtes (224 à 248 mots) ; adapter le bloc au service.
21. F3 design : fondu des réalisations en double exposition à mi-transition ; volet ou fondu plus court.
22. F3 design : accueil-services-915, vignettes plus étroites que leur colonne.
23. F3 usabilité : à 1024 le téléphone devient « Appeler » ; garder le numéro.
24. F3 usabilité : menu mobile à quatre liens et un grand vide ; lister les six services.
25. F1 design : R8 finition amateur (CRITIQUE.md).
26. F2 design : R2 hiérarchie, trop par écran (CRITIQUE.md).
27. F2 créativité : R4 interaction sans bénéfice ou mal placée (CRITIQUE.md).
28. F2 contenu : R10 un segment domine la page (CRITIQUE.md).
