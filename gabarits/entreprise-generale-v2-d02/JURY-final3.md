# Jury final 3 · entreprise-generale-v2-d02 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.6 < 7.2","7 F0/F1","6 F2 design/usabilité > 2"],"note_stricte":6.6,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"partielle"}
```

Preuves et carte du critique : `jury/final2/PREUVES.md`, `jury/final2/CRITIQUE.md`.

## Corrections (dans l'ordre du verdict)

1. **F1 contenu** — SuitePhases (/entreprise/, /zone/, pages services) numérote 1-2-3 des photos de chantiers différents (/entreprise/ et /zone/ : grange « avant travaux », puis annexe en cours, puis annexe finie), sans titre de réalisation : on lit un même chantier (consigne 5 non tenue). Retirer numéros et progression, ou n'utiliser qu'une réalisation avec son titre.
2. **F1 contenu** — « Ouvrage fini » posé sur des photos en_cours dans actifs.json : maison à baie cintrée neuf-01 (registre, service construction neuve) et grange transformation-03 (registre). Consigne 14 non tenue : lire le statut dans actifs.json ou ne rien afficher.
3. **F2 contenu** — Salles de bain et combles étiquetés « Gros œuvre, chantier en cours » (registre, fiches, service aménagements intérieurs) : libellé faux pour de la finition intérieure. Prévoir un libellé neutre ou rien.
4. **F2 design** — À 360, menu ouvert, le nom se coupe au milieu d'un mot dans l'en-tête (« Entrepris / e Depasse »).
5. **F2 design** — Signature partielle : photos, légendes et aplats lisibles à 0, 50 et 100 %, mais aucune image au repos ne montre une phase s'ouvrant dans la précédente (volet latéral au lieu de l'emboîtement).
6. **F3 design** — Accueil, « Les huit autres chantiers » : annexe-05 et neuf-01 sont affichées entre 328 et 467 px hors 1440 (consigne 12 : 320 px au plus ; 291 px à 1440).
7. **F3 design** — Fiches réalisation : petites photos au milieu d'un large aplat (bâtiment en pierre en portrait, environ 220 px à 1440). Composer en deux colonnes.
8. **F3 contenu** — « en cours de chantier » redouble la légende « Mur en blocs en cours d'élévation » (accueil).
9. **F0 contenu** — planche-services-construction-neuve-, -renovation-, -toiture-facade-, planche-entreprise- et planche-zone-normal-pleine.jpg : le triptyque 1-2-3 (avant, gros œuvre, fini) assemble trois bâtiments différents et se lit comme l'évolution d'un seul chantier, alors que l'accueil promet « un même chantier, dans l'ordre de ses photos ». Ne numéroter que des photos d'un même chantier ; sinon retirer les numéros et nommer le chantier sous chaque photo.
10. **F0 contenu** — planche-realisations-normal-pleine.jpg (Salle de bain, Combles), planche-realisations-salle-de-bain-sous-toiture-normal-pleine.jpg, planche-realisations-combles-amenages-normal.jpg, planche-services-renovation-normal-pleine.jpg : des pièces peintes et équipées portent « Gros œuvre, chantier en cours » (fond gris). Les passer en « Ouvrage fini » et vérifier l'état de chaque photo.
11. **F1 design** — planche-realisations-garage-et-piscine-normal.jpg, -batiment-en-pierre-normal-pleine.jpg, -combles-amenages-normal.jpg : à 1440 et 1024, la photo de la visionneuse n'occupe qu'environ la moitié de la largeur (un quart pour la photo en hauteur), au milieu d'un grand aplat. Lui donner 75 à 80 % de la hauteur d'écran, avec légende et vignettes collées à elle.
12. **F1 créativité** — planche-realisations-garage-et-piscine-normal-pleine.jpg et autres fiches : le système d'étapes de l'accueil disparaît (simple carrousel, pastilles minuscules). Reprendre sur chaque fiche les étapes nommées et la couleur qui change ; pour la grange (batiment-en-pierre), un avant/après superposé à curseur.
13. **F1 contenu** — controle.json : fiches de 103 à 142 mots ; planche-realisations-batiment-en-pierre-normal-pleine.jpg répète la même phrase en chapeau, « Au départ » et « Le résultat ». Ajouter commune, année, durée, contrainte et solution, obtenues du client ou signalées comme illustratives.
14. **F2 design** — planche-realisations-normal-pleine.jpg : la photo « Transformation d'un bâtiment en pierre » est deux à trois fois plus petite que ses voisines. À 768 (planche-services-toiture-facade- et planche-zone-normal-pleine.jpg), « Avant travaux » laisse un tiers vide. Imposer un même cadre (recadrage) ou obtenir une photo plus grande.
15. **F2 créativité** — planche-accueil-molette-1440-1024.jpg : le moment fort est un diaporama encadré (environ 60 % de la largeur à 1440) sur de larges marges. Passer la photo en pleine largeur, avec un volet qui fait monter l'étape suivante plutôt qu'un glissement latéral.
16. **F2 contenu** — planche-accueil-normal.jpg : le titre « Maçonnerie et construction neuve » est posé sur une piscine sans maçonnerie visible, et la même photo revient en étape 4 juste dessous. Ouvrir sur une construction (maison en brique à baie cintrée). « Garage et piscine » ne montre aucun garage identifiable : ajouter la photo ou renommer.
17. **F2 design** — planche-accueil-normal-pleine.jpg, « Par où commence le vôtre ? » : six boîtes filaires presque vides, interchangeables avec n'importe quel gabarit. Mettre une photo de chantier par service.
18. **F2 usabilité** — planche-realisations-normal-pleine.jpg : abords et terrasses sont classés « Rénovation » et aucun filtre « Extérieur » n'existe, alors que le service « Aménagements extérieurs » existe. Ajouter la catégorie.
19. **F2 contenu** — planche-zone-normal-pleine.jpg : page de zone sans carte, avec le même triptyque que l'entreprise ; ajouter une carte dessinée (Malonne, Namur, Hainaut, Brabant wallon). planche-entreprise-normal-pleine.jpg : « Sur nos chantiers » est une liste numérotée sans image ; y mettre les vignettes.
20. **F2 design** — planche-realisations-garage-et-piscine-normal-pleine.jpg et toutes les fiches : le titre « Les services de ce chantier » est collé au tableau qui précède. Rendre l'espacement de section.
21. **F3 usabilité** — planche-accueil-normal-epingles.jpg : à 390 et 360, les étapes ne sont plus que des chiffres 1 à 4 ; garder au moins le nom de l'étape active.
22. **F3 design** — Planches à 390 et 360 (ex. planche-accueil-normal.jpg) : « Entreprise Depasse » passe sur deux lignes dans l'en-tête ; réduire le corps du nom.
23. **F3 usabilité** — planche-services-renovation-normal-pleine.jpg : « Services » n'est pas marqué comme rubrique courante, contrairement à Réalisations, Entreprise et Zone.
24. **F3 design** — Champs numérotés 1 à 5 sur l'accueil et 01 à 05 sur planche-devis-normal-pleine.jpg : harmoniser. Sur la même page à 1440, le formulaire étroit laisse la moitié droite presque vide.
25. **F3 contenu** — planche-entreprise-normal-pleine.jpg : « 25 ans d'expérience » à côté de « Début de l'entreprise 2010 » demande une phrase de liaison ; grouper la liste brute des métiers enregistrés.
26. **F3 technique** — planche-accueil-reduit-pleine.jpg, largeur 768 : les photos des étapes 2 et 3 sont vides. Probablement un chargement différé à la capture, à vérifier en direct.
