# Jury final 2 · entreprise-generale-v3-d05 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.6 < 7.2","2 F0/F1 (dont 1 des règles v3)","6 F2 design/usabilité > 2"],"note_stricte":6.6,"notes":{"design":6.5,"usabilite":7,"creativite":6,"contenu":7},"lecture_5s":{"que_fait":"Une entreprise générale qui construit et rénove à Malonne.","services":"Gros œuvre, extensions, transformations, toiture et façade, aménagements intérieurs et extérieurs (lus sous le titre du premier écran).","contact":"0479 25 26 16 et le bouton « Demander un devis », dans l'en-tête ; bouton repris sous le titre.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6,"creativite":5.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** ; note stricte 6,6 (seuil 7,2).
- Motifs : note stricte 6.6 < 7.2 ; 2 F0/F1 (dont 1 des règles v3) ; 6 F2 design/usabilité > 2.
- Notes : design 6,5 · usabilité 7 · créativité 6 · contenu 7. Étalon : en dessous (gabarit 6 / 5,5 ; étalon 8 / 7).
- Grille : finition_pro en défaut (R8), le reste ok. Signature image fixe : tenue.

## Corrections (ordre du verdict)

1. F1 design : photo d'ouverture direct-2593 = cadrage vertical de la même prise qu'annexe-05 (héros de d08) ; choisir une vue réellement différente (limite 2 accueils par chantier).
2. F2 technique : photos agrandies jusqu'à x2,07 (accueil 1024, galeries de fiches 1440, pages service 1024, liste des réalisations 768) ; `sizes` suit la largeur alors que le cadre 4:5 en cover exige la hauteur.
3. F2 contenu : R11, annotations d'étapes qui décrivent l'image.
4. F3 design : séquences « Étape par étape » clairsemées.
5. F3 contenu : contact « Plans et photos de l'existant se joignent à un e-mail, en réponse à la demande ».
6. F3 contenu : « Pour quels projets » généralise un chantier précis.
7. F3 usabilité : formulaire mailto « il reste à l'envoyer ».
8. F3 technique : 4 WARN page-pauvre.
9. F2 usabilité : planche services, vignette à côté du texte en trois colonnes → empiler, raccourcir les listes.
10. F2 usabilité : « Suivant » perd cadre et fond après un appui (390).
11. F2 usabilité : séquence de fiche, photo d'isolation affichée alors qu'« Avant les travaux » est lisible.
12. F2 design : héros de fiche = petite photo dans un aplat → moitié de page à fond perdu, éclaircir les combles, meilleur cliché en tête.
13. F2 design : accueil, H1 modeste, nom en simple texte → H1 56–64 px à 1440, signature du nom, couleur par matière visible au premier écran.
14. F2 contenu : filtres des réalisations sans « Toiture, isolation et façade » ; « Toutes ».
15. F2 design : contact, trois boîtes sur aplat brun + vide → une surface en deux colonnes ou photo sous les coordonnées.
16. F3 design : terrasses et allées, 3 + 1 sans légende → 2 × 2 avec légende.
17. F3 contenu : accroche de fiche qui redit le paragraphe ; remplacer par contrainte + solution.
18. F3 contenu : bloc « Échange, Devis, Chantier » identique partout.
19. F3 design : niveaux « Construire, Rénover, Aménager » et sous-titres « Pour quels projets » trop faibles.
20. F3 usabilité : menu 390 sans les six services ni la page active.
21. F1 design : R8 finition amateur, site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs).

Preuves : `jury/final/PREUVES.md`, carte : `jury/final/CRITIQUE.md`.
