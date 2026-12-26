# Verdict calculé · passe final3 (recopie du workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.8 < 7.2","3 F0/F1 (dont 1 des règles v3)","8 F2 design/usabilité > 2"],"note_stricte":6.8,"notes":{"design":6.5,"usabilite":7.5,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne, Namur et environs, du gros œuvre aux abords.","services":"Aménagements intérieurs et extérieurs ; construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade.","contact":"0479 25 26 16 ou « Demander un devis », dans l'en-tête et le héros.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** · note stricte 6,8 (seuil 7,2).

Motifs : note stricte 6.8 < 7.2 ; 3 F0/F1 (dont 1 des règles v3) ; 8 F2 design/usabilité > 2.

Notes : design 6,5 · usabilité 7,5 · créativité 6,5 · contenu 6,5. Étalon : en dessous (gabarit design 7 / créativité 6,5 ; étalon 8 / 6,5).

Grille : services visibles ok · hiérarchie **défaut** · interaction utile ok · pages structurées ok · finition pro **défaut** · segment équilibré ok.

## Corrections

### F1
1. design · interaction-sequence-1366x768.jpg, planche-realisations-annexe-brique-foncee-normal.jpg : la photo de la séquence flotte dans un cadre sombre avec deux grandes bandes. Ajuster le cadre au ratio des photos (ou cover avec point focal) et agrandir la photo.
2. usabilité · interaction-menu-390-et-envoi.jpg : le formulaire ne fait que préparer un e-mail, un visiteur sans messagerie configurée est perdu. Envoyer réellement la demande avec confirmation, garder « Copier ma demande » en secours.
3. design · R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md).

### F2
4. design · Séquences de chantier (accueil, annexe en brique, bâtiment en pierre) : le cadre collant a la hauteur de l'écran et la photo en contain n'en occupe que 56 à 69 % à 1024 et 1440 (47 % au plus bas sur le bâtiment en pierre), avec de larges bandes sombres au-dessus et au-dessous. Donner au cadre le rapport des photos.
5. contenu · planches services : sous « Déjà réalisé », chaque titre de chantier est écrit deux fois (cartes puis liste). Mettre la description dans la carte et supprimer la liste.
6. design · planches services rénovation, toiture-façade : deux cartes dans une grille de trois, tiers droit vide à 1440. Passer à deux colonnes pleine largeur.
7. usabilité · interaction-triptyque-survol.jpg : descriptions des services seulement au survol, détachées de leur nom. Les écrire sous chaque lien, comme en mouvement réduit.
8. usabilité · planche-accueil-normal.jpg (390 et 360) : quatre services sur six sous la ligne de flottaison. Réduire les photos ou placer la liste des six services avant elles.
9. design · étapes très espacées, long aplat prune pour quelques lignes. Resserrer la course d'environ un tiers.
10. design · héros toiture-façade : façade en chantier brute alors que la toiture finie est en vignette ; les intervertir. Redresser la terrasse délavée du volet gauche.
11. usabilité · réalisations (390 et 360) : filtres coupés sans indice de défilement. Les passer à la ligne ou en liste déroulante.
12. contenu · page-pauvre (10 pages), fiches maigres : demande, contrainte, solution, commune, durée à partir de faits fournis par le client.
13. contenu · salle de bain sous toiture : « Travail fini » à côté de « Finitions en cours ». Légender ce que l'on voit.
14. créativité · bloc « De la première discussion au chantier » identique sur les six pages services. Séquence propre à chaque service.
15. design · R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md).

### F3
16. design · mouvement réduit à 1440 : photos de la séquence centrées, textes à gauche, moitié droite vide.
17. usabilité · volet du triptyque élargi : résumés sans nom de service.
18. usabilité · réalisations à 390/360 : deuxième puce du filtre tronquée.
19. design · galerie des combles 2 + 1 à 1024 ; dernière vignette seule à 768.
20. contenu · « Chiffrage poste par poste » absent des données (« devis gratuit, clair et détaillé »).
21. contenu · fiche bâtiment en pierre : travaux proches d'autres services.
22. contenu · h1 différent de la consigne « exact » du cahier, arbitrage du jury p1 maintenu.
23. design · variantes de signature absentes (filtre en puces, pas de volets au-dessus du formulaire).
24. contenu · pages courtes, déroulé identique d'un service à l'autre ; ne rien inventer.
25. design · carte orpheline à 768 (réalisations, extérieur).
26. contenu · mention BCE en petit gris administratif, à reformuler en gage de confiance.
