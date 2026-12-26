# Jury final 2 — entreprise-generale-v3-d04 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.35 < 7.2","4 F0/F1 (dont 1 des règles v3)","8 F2 design/usabilité > 2"],"note_stricte":6.35,"notes":{"design":6,"usabilite":7,"creativite":6,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : elle construit, rénove et aménage des maisons.","services":"Construction neuve et gros œuvre, extensions et annexes, rénovation et transformations, toiture-isolation-façade, aménagements intérieurs, aménagements extérieurs.","contact":"Le 0479 25 26 16 et le bouton « Demander un devis », en haut à droite.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"defaut","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** — note stricte 6.35 (seuil 7.2).

Motifs : note stricte 6.35 < 7.2 ; 4 F0/F1 (dont 1 des règles v3) ; 8 F2 design/usabilité > 2.

## Corrections (dans l'ordre du verdict)

1. F2 design — Consigne 1 et premier_ecran non suivis à la lettre : suite du h1 sur la plaque bois et non dans un bandeau ivoire, sous-titre et action « Nos services » absents. Conflit avec les jurys p1 et p2, qui ont demandé la plaque et le retrait des redites : amender le cahier.
2. F2 design — Fiches bâtiment en pierre et combles à 1440 : la nouvelle tête est une plaque bois d'environ 400 px de haut en grande partie vide, avec une petite vignette reléguée à droite (R8). Resserrer la tête.
3. F2 technique — /realisations/ à 1024 : débordement horizontal (scrollWidth 1035), filtre « Extensions et annexes » coupé. Non corrigé depuis p3.
4. F2 technique — transformation-03 (largeur_max 500) affichée à 587 px sur l'accueil et les services rénovation et toiture, de 1280 à 1536. Non corrigé depuis p3.
5. F3 usabilite — Menu mobile à 390 : entrées collées au bord gauche (socle).
6. F3 usabilite — Formulaire : après l'envoi, « il reste à l'envoyer » (mailto). Aucune réception simulée ; décision commune à prendre au socle.
7. F3 design — Contact sans l'enseigne du nom, 404 sans « Pas d'enseigne ici », photo du héros à 58 % de la hauteur à 1440×900 (la consigne à 1366×768 est tenue : 51 %).
8. F3 contenu — Cartes de réalisations en « Extension » ou « Rénovation » alors que la navigation emploie les noms de service complets.
9. F3 technique — 15 pages sous le seuil de mots (WARN page-pauvre), du fait de la matière du dossier.
10. F1 technique — realisations-1024-haut.jpg : la puce de filtre « Extensions et annexes » sort de l'écran à droite. Laisser les puces passer à la ligne.
11. F1 design — planche-services-*-normal-pleine.jpg : les six pages service s'ouvrent sur un aplat brun sans photo. Mettre une photo de chantier du métier dans le héros.
12. F1 design — fiche-combles-amenages-1440-haut.jpg et fiche-batiment-en-pierre-1440-haut.jpg : plus de la moitié de la carte héros est un aplat vide et la photo est réduite à une colonne. Agrandir la photo et réduire l'aplat au titre.
13. F2 design — accueil-1440x900-haut.jpg et accueil-1440x900-ecran2.jpg contre les fiche-*-haut : l'accueil n'a pas le nom dans l'en-tête et la navigation passe de gauche à droite d'une page à l'autre. Faire un en-tête unique avec le nom, au moins après défilement.
14. F2 usabilite — planche-realisations-annexe-brique-foncee / garage-et-piscine / maison-brique-baie-cintree -normal-pleine.jpg (390, 768) : les étapes inactives sont grisées alors que toutes les photos sont visibles, ce qui n'apprend rien. Supprimer le grisage quand l'image n'est pas collante.
15. F2 contenu — planche-realisations-*-normal-pleine.jpg : fiches de 168 à 200 mots (controle.json). Ajouter commune, durée, contrainte du chantier, solution et résultat à partir des données du client.
16. F2 design — fiche-combles-amenages-1440-galerie.jpg et fiche-batiment-en-pierre-1440-galerie.jpg : galeries centrées en retrait de la grille, vignettes d'environ 200 px pour les combles. Aligner sur la colonne et agrandir.
17. F2 contenu — planche-services-*-normal-pleine.jpg : le bloc « Comment se passe le chantier » est identique sur les six pages. Écrire les étapes propres à chaque métier.
18. F2 usabilite — planche-realisations-normal.jpg (390, 360) : sept puces empilées repoussent la première photo sous le premier écran. Passer à une rangée défilante ou une liste déroulante et raccourcir l'intro.
19. F2 design — planche-accueil-normal-pleine.jpg (1440) : le bloc « L'entreprise » a une petite photo et une liste en tableau. Mettre une grande photo (Eric et l'équipe, si elle existe) et un texte suivi.
20. F2 usabilite — contact-envoi-1440.jpg : le formulaire ne fait que préparer un e-mail à envoyer soi-même. Brancher un envoi réel, ou offrir de copier la demande.
21. F2 contenu — fiche-combles-amenages-1440-haut.jpg et -galerie.jpg : photos sombres et molles. planche-services-toiture-facade-normal-pleine.jpg : aucune vue de toiture finie. Retoucher ou remplacer.
22. F3 design — fiche-batiment-en-pierre-1440-galerie.jpg : la ligne « Porte d'entrée en bois » a une cellule de métier vide. La relier à un métier ou fusionner les colonnes.
23. F3 usabilite — planche-services-*-normal-pleine.jpg : le lien « Demander un devis » est placé sous la seule étape « Échange ». Le sortir sous les trois étapes.
24. F3 design — menu-390.jpg : menu sans nom d'entreprise, deux tiers vides, téléphone en texte nu. Ajouter le nom et un bouton « Appeler ».
25. F3 design — accueil-1280x720-haut.jpg : titres de métiers en capitales soulignées sur deux lignes, lourds. Souligner au survol et au focus seulement, avec une flèche comme repère de lien.
26. F1 design — R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md).
27. F2 creativite — R4 interaction sans bénéfice ou mal placée (CRITIQUE.md).
