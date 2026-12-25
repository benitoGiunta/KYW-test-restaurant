# JURY-2 · entreprise-generale-v2-d13 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.3 < 7.2","10 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":6.3,"notes":{"design":6,"usabilite":6.5,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"partielle"}
```

Verdict : **A_REVISER**. Note stricte 6,3 (design 6, usabilité 6,5, créativité 6,5, contenu 6,5). Étalon : en dessous.
Signature en image fixe : partielle.

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | « samedi et dimanche fermé » et « Fermé, ouvre lundi à 8 h » affichés alors que donnees.json ne donne que lundi-vendredi 8 h-19 h : n'afficher que la semaine (Demande.astro:30,67 ; lib/horaires.ts:105-115 ; pied, devis, zone). |
| 2 | F1 | design | /realisations/batiment-en-pierre/ à 1024 : titre coupé au milieu d'un mot (« Transformatio / n »). |
| 3 | F1 | design | Photos d'intérieur au-delà de largeur_max et 640 px (renovation-02 729/200, renovation-05 421/200, renovation-03 782/600, sanitaire-08 782/700, sanitaire-04 729/700) : plafonner à largeur_max. |
| 4 | F2 | design | Accueil et devis à 1440 : question et mosaïque tassées à gauche, photo de 552 px à droite ; photo en appoint ≤ 360 px, question et blocs recentrés et dominants. |
| 5 | F2 | design | Autres photos agrandies (transformation-03 782/500 et 552 à l'accueil, transformation-01 729/500, garage-piscine-04 636/600, terrasse-05 729/700). |
| 6 | F2 | contenu | /entreprise/ : « Qui répondra à vos questions » affirme un rôle absent des données ; titre factuel. |
| 7 | F2 | contenu | Accueil, « Quatre sortes de chantiers » : vignette sanitaire-04 illisible ; utiliser sanitaire-08 dans sa largeur_max. |
| 8 | F3 | design | Récapitulatif en erreur à 1440 : e-mail décalé ; à 768, dernière carte seule. |
| 9 | F3 | contenu | Fiche bâtiment en pierre : même photo en tête et dans « Après », encart qui répète « Pendant » ; BCE répété sur /entreprise/. |
| 10 | F0 | usabilite | Filtre des réalisations à 390 et 360 : un seul type visible, sans indice de défilement ; grille de deux colonnes. |
| 11 | F1 | usabilite | Sélecteur de travaux des services coupé à 390/360 (« Rénova ») : grille ou liste à la ligne. |
| 12 | F1 | design | Accueil et devis à 390/360 : titre, chapeau, photo passent avant la question, 4 choix sur 7 visibles ; question et choix avant la photo, chapeau raccourci. |
| 13 | F1 | design | Accueil 1440 : première image petite, sombre, chantier non fini ; photo en demi-écran à fond perdu, ouvrage fini et clair, titre agrandi. |
| 14 | F1 | usabilite | Succès « Votre demande est prête » alors que rien n'est parti (mailto) : dire en tête qu'il reste à envoyer l'e-mail. |
| 15 | F1 | contenu | Fiches : « Ce que montrent les photos » recopie les légendes : supprimer, raconter le chantier. |
| 16 | F1 | contenu | /entreprise/ : aucune photo, équipe en trois lignes : portrait et phrase de sa bouche. |
| 17 | F2 | contenu | Légendes rédigées comme des alt : écrire court, garder la description en alt. |
| 18 | F2 | contenu | Cartes des réalisations : type, résumé et légende redondants ; titre et une phrase. |
| 19 | F2 | design | À 768, photos en bandeaux : ratio 4/3 ou 3/2. |
| 20 | F2 | design | Services : liste maigre à gauche, photo petite à droite ; photo large et liste en regard, alignées en haut. |
| 21 | F2 | usabilite | Récapitulatif : « Ajouter » ne ressemble pas à un bouton ; souligner en ambre, « modifier ». |
| 22 | F2 | creativite | Réalisations et entreprise : l'idée du questionnaire disparaît ; conserver jauge et type, filtrer selon la réponse. |
| 23 | F2 | contenu | Zone : ni carte ni chantier situé ; carte sobre autour de Malonne et communes servies. |
| 24 | F2 | contenu | Entreprise et services : mentions du registre recopiées ; garanties pour le client, numéros repliés. |
| 25 | F3 | design | Parcours 1440, q2 à q6 : colonne question centrée en hauteur ; aligner en haut. |
| 26 | F3 | design | Récapitulatif en erreur 1440 : champ e-mail décalé ; aligner en haut. |
| 27 | F3 | design | Pages intérieures 390/360 : « Entreprise Depasse » sur deux lignes à cause de trois boutons. |
| 28 | F3 | design | Fiches à 1024 : titre sur trois ou quatre lignes dans la colonne étroite. |
| 29 | F3 | design | Fiches, « Le type de travaux » / « Les services liés » en petits caractères gris pâle. |
| 30 | F3 | design | Devis à 768 : libellés d'étapes qui se touchent ; masquer sous 900 px. |
