# JURY-final2 · entreprise-generale-v2-d11 « Fiche à filets »

Verdict calculé par le workflow (recopié tel quel, non discuté) :

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.45 < 7.2","7 F0/F1","6 F2 design/usabilité > 2"],"note_stricte":6.45,"notes":{"design":6,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"partielle"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.45 < 7.2 ; 7 F0/F1 ; 6 F2 design/usabilité > 2
- Notes : design 6, usabilité 7, créativité 6.5, contenu 6.5 (note stricte 6.45)
- Étalon : en dessous (gabarit design 6.5 / créativité 7 ; étalon 8 / 7.5)
- Signature sur image fixe : partielle

Preuves et carte : `jury/final/PREUVES.md`, `jury/final/CRITIQUE.md`.

## Corrections (texte intégral dans le prompt du workflow, résumé ici)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Statut calculé « Fermé, ouvre lundi à 8 h » (accueil rubrique 03, /devis/, /zone/) : il affirme la fermeture du week-end alors que les données ne donnent que les horaires de bureau du lundi au vendredi. Retirer le statut et garder la ligne d'horaires. |
| 2 | F1 | design | Accueil : annexe-05 et neuf-01 à 320 px au plus (mesuré 599x449 et 1144x490 à 1440), sans ligne pleine largeur pour neuf-01. |
| 3 | F2 | contenu | h1 « Entreprise générale à Malonne » au lieu du h1 imposé par le cahier. |
| 4 | F2 | contenu | /entreprise/ : tampons « Inscrite à la BCE » et « Employeur ONSS » hors du texte de garanties[0].detail. |
| 5 | F2 | contenu | transformation-03 (phase en_cours) tamponnée « Fini ». |
| 6 | F2 | design | Signature partielle sur image fixe : à 50 % de l'accueil, ni case de fait ni tampon. |
| 7 | F3 | design | Photo d'ouverture peu parlante (pavage, porte coupée, pile de blocs). |
| 8 | F3 | contenu | Fiches sans commune, année ni durée ; « Qui suit nos chantiers » répété sur les fiches. |
| 9 | F1 | design | Photo d'ouverture faible : la remplacer, en grand, par l'annexe bois ou le pignon fini. |
| 10 | F1 | design | À 1440 et 1024 : H1 à peine plus fort que les intertitres ; registre aux largeurs d'image inégales (03 pleine largeur, 04 plus étroit). |
| 11 | F1 | contenu | Salle de bain : chantier FINI, pièces 02 à 04 EN COURS : distinguer l'état du chantier du moment de la photo. |
| 12 | F1 | contenu | Mentions « Source : KBO Public Search… », « Capacité enregistrée à la BCE », « Chaque case officielle renvoie à sa source » : une seule mention en pied de /entreprise/, avec un lien réel. |
| 13 | F1 | design | Tampons « Inscrite à la BCE », « Employeur ONSS », « TVA depuis », « BCE 0886.342.250 » : les retirer, réserver le tampon à l'état des chantiers. |
| 14 | F2 | creativite | /devis/ : formulaire ordinaire ; types de travaux en cases à cocher réelles, lignes numérotées, tampon « reçu » à l'envoi. |
| 15 | F2 | usabilite | Cases toutes cochées devant liens et listes (accueil, zone) : les remplacer par des numéros. |
| 16 | F2 | design | Avant / en cours / fini : même cadre et même hauteur, état dit une seule fois. |
| 17 | F2 | contenu | Services : chantiers liés renumérotés 01 à 04 ; garder le numéro du registre. |
| 18 | F2 | contenu | Services et fiches : mêmes trois questions, « Ce service comprend : » en longues listes ; ajouter du propre au chantier. |
| 19 | F2 | design | Fiche annexe bois (390) : paragraphes en machine à écrire grise ; linéale foncée pour les textes. |
| 20 | F2 | usabilite | /devis/ : pas d'envoi de photos ; contact éparpillé à 1024. |
| 21 | F2 | contenu | /zone/ : 150 mots, aucune carte. |
| 22 | F2 | design | /entreprise/ (768, 390, 360) : rôle du fondateur cassé en lignes à puces ; en faire une phrase. |
| 23 | F3 | technique | Fil d'Ariane à 390 et 360 : barre oblique orpheline. |
| 24 | F3 | contenu | Garage et piscine : aucun garage fini visible, résultat avant les travaux. |
| 25 | F3 | design | /entreprise/ (360) : case cochée seule à la ligne. |
| 26 | F3 | contenu | Index réalisations : « Une ligne par chantier photographié. Ouvrez la fiche » décrit l'interface. |
