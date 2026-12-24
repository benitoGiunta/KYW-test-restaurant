# JURY-1 · entreprise-generale-v2-d02 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 5.75 < 7.2","9 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":5.75,"notes":{"design":5,"usabilite":6,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

## Corrections (recopiées du verdict, numérotées pour REVISION-1.md)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| C1 | F1 | design | Mots coupés en plein milieu dans des h1 : « Aménagemen/ts » (/services/exterieur/ et /services/interieur/ à 1440, 1024, 360), « transformatio/ns » (/services/renovation/, mêmes largeurs), « Transformation » (/realisations/batiment-en-pierre/ à 390 et 360). |
| C2 | F2 | design | Le petit rectangle de la photo suivante, posé au repos sur les cartes du registre et des services, dans la colonne en mouvement réduit et au milieu des photos en fiche mobile, se lit comme un défaut d'image : pièce rapportée sans cadre ni repère sur une façade, une porte ou un miroir. |
| C3 | F2 | contenu | /services/renovation/ : légende « Avant travaux : ancienne grange…, en cours de chantier » (transformation-01, phase en_cours), contradictoire ; ne pas afficher de statut quand le sujet dit « avant travaux », y compris sur les cartes montrant cette photo. |
| C4 | F2 | contenu | Devis : « Photos ou plans : vous pourrez les joindre en réponse à notre premier e-mail » alors que l'e-mail est facultatif et qu'aucune donnée ne décrit cet envoi (Formulaire.astro). |
| C5 | F3 | design | Accueil à 768 : grand vide entre la vignette et « Garage et piscine » ; h1 sur 4 lignes à 390 et 5 à 360 (cahier : 3). |
| C6 | F3 | contenu | /entreprise/ : « Les données d'Entreprise Depasse » et « personne physique (Depasse, Eric) » reprennent le vocabulaire brut du registre. |
| C7 | F3 | technique | /realisations/combles-amenages/ : 2 images au ratio servi/affiché supérieur à 2. |
| C8 | F0 | design | planche-realisations, planche-realisations-batiment-en-pierre, planche-services-exterieur, planche-accueil-reduit : un rectangle à bords francs (la photo suivante en réduction) masque le centre des photos (pignon, ouvriers, meuble vasque, piscine), ce qui ressemble à une image corrompue. Montrer chaque photo intacte au repos, réserver l'emboîtement au passage d'une étape à l'autre, aucune vignette en mouvement réduit. Un aperçu éventuel se place hors de l'image, légendé « Étape 2/5 ». |
| C9 | F0 | design | planche-services-interieur, -exterieur, -renovation (1440, 1024, 360) et planche-realisations-batiment-en-pierre (390, 360) : titres coupés en plein mot. Interdire la coupure de mot, caler le corps du titre sur le mot le plus long ou laisser le titre occuper toute la largeur. |
| C10 | F1 | design | Fiches batiment-en-pierre, combles-amenages, salle-de-bain-sous-toiture : à 1440 la photo fait environ un quart de la largeur au milieu d'un grand aplat, mention et boutons loin dessous (200 px affichés pour 960 servis). Cadre large (~70 % de la hauteur d'écran, image entière), légende et flèches collées à l'image. |
| C11 | F1 | contenu | Fiche batiment-en-pierre : « en cours de chantier » sous « Avant travaux », et aussi sous des ouvrages posés (maison-brique-baie-cintree réduit). Donner un état vrai par photo (avant, en cours, terminé) ou retirer la mention. |
| C12 | F1 | contenu | Fiches abords-pierre-bleue, salle-de-bain-sous-toiture : « Travaux concernés » recopie toute la famille de services. Ne lister que les postes réalisés et ajouter trois lignes de récit : départ, travaux, résultat. |
| C13 | F1 | usabilite | Fiche maison-brique-baie-cintree (390, 360) : six pastilles de trois ou quatre lignes occupent plus d'un écran sous la photo, qui sort de la vue. Bande de miniatures ou points, une seule légende sous l'image, balayage au doigt. |
| C14 | F1 | design | Accueil : premier écran timide, petite photo de piscine reléguée dans un coin ; à 390 et 360 elle n'occupe que la moitié de la largeur. Composer l'arrivée autour d'une grande image. |
| C15 | F1 | design | /entreprise/ : fiche administrative dans trois boîtes emboîtées, sans visage ni photo. Ouvrir sur Eric Depasse et l'équipe au travail (photo), sortir les engagements des boîtes, données légales en bas en petit tableau. |
| C16 | F2 | contenu | Services : six pages identiques, 123 à 170 mots. Écrire ce qui est propre à chaque métier et montrer les photos de l'étape concernée. |
| C17 | F2 | usabilite | Accueil : « Le type de travaux, la commune et votre numéro suffisent » alors que « Nom » est obligatoire et que neuf champs s'affichent. Corriger la phrase ou rendre le nom facultatif, replier les champs facultatifs. |
| C18 | F2 | design | Registre : neuf bandes identiques texte à gauche, image à droite, sans filtre. Varier les formats, agrandir les photos, filtrer par type de travaux. |
| C19 | F2 | design | /zone/ : quatre bandes de couleur avec un seul nom chacune, sans carte ni exemple, blocs tassés. Liste de communes avec leurs chantiers, plus d'espace. |
| C20 | F2 | usabilite | Accueil : section épinglée sur 245 vh, à 768 la photo flotte entre de grands vides. Course vers 150-200 vh, photo plus grande sur tablette. |
| C21 | F3 | design | Accueil 390/360 : nom en 13 px à interlettrage négatif, écrasé par les trois boutons. |
| C22 | F3 | design | Fiche garage-et-piscine : « Photo précédente » désactivé en pointillés et sur deux lignes à 360. |
| C23 | F3 | design | Devis à 1440 : la moitié droite reste vide dès le deuxième écran. |

Preuves : `jury/p1/PREUVES.md` ; carte du critique : `jury/p1/CRITIQUE.md`.
