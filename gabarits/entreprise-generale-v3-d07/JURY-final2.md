# Jury final 2 — entreprise-generale-v3-d07 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 7 < 7.2","5 F0/F1 (dont 1 des règles v3)","8 F2 design/usabilité > 2"],"note_stricte":7,"notes":{"design":7,"usabilite":7,"creativite":7,"contenu":7},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements, devis gratuit.","services":"Rénovation et transformations ; toiture, isolation et façade ; construction neuve et gros œuvre ; extensions et annexes ; aménagements intérieurs ; aménagements extérieurs.","contact":"Téléphone 0479 25 26 16 et bouton « Demander un devis » en haut à droite.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":8}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** — note stricte 7 < 7,2 ; 5 F0/F1 (dont 1 des règles v3, R8) ; 8 F2 design/usabilité > 2.

## Corrections (dans l'ordre du verdict)

1. F0 contenu — Récits des fiches (« Le projet », src/data/travaux.ts, bloc R) : contraintes et intentions inventées alors que contrainte est null partout. Ne garder que le texte des données et les sujets des photos.
2. F1 contenu — Chantiers entièrement en_cours présentés comme finis (annexe-brique-foncee « Le résultat… », grange « Avant le résultat »).
3. F1 design — Sections « En photos » disparates (R8) : grille à ratio unique ou retrait des vues trop petites.
4. F2 design — Séquence de la fiche grange en mouvement réduit à 1440 : colonne étroite, moitié droite vide.
5. F3 design — Fiche combles : quatre vignettes de tête inégales, petites à 390.
6. F3 design — Accueil épinglé à 1440×900 : quart bas vide.
7. F3 contenu — « Réalisations voisines » mêle les services.
8. F3 usabilité — Formulaire par e-mail (limite commune).
9. F3 contenu — 11 pages sous le seuil de mots.
10. F1 design — Combles : dessin axonométrique en visuel principal, photos en vignettes sombres.
11. F2 design — Accueil : bas d'écran vide pendant la course épinglée de 149 vh, bande vide avant « Réalisations ».
12. F2 design — Accueil 1366×768 : services en trois colonnes étroites.
13. F2 usabilité — Mobile : panneau ouvert qui étale les services sur trois écrans.
14. F2 design — Pages service : héros sans photo.
15. F2 design — Bâtiment en pierre : « Avant le résultat » avec grand vide central.
16. F2 contenu — Fiches : « Avant un chantier semblable » sans résultat.
17. F2 usabilité — Registre mobile : sept filtres empilés, aucun chantier au premier écran.
18. F2 usabilité — Formulaire qui prépare un e-mail.
19. F2 contenu — « Qui suit le chantier » : trois lignes sans image.
20. F3 design — Mini-dessins de 30 à 70 px illisibles.
21. F3 design — FAQ en retrait de la grille.
22. F3 design — Pages service : deux chantiers sur trois colonnes.
23. F3 technique — Mouvement réduit 1024 : « Aménagements extérieurs » sélectionné au repos.
24. F1 design — R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs).
