# JURY-1 · entreprise-generale-v2-d11 « Fiche à filets »

Verdict calculé par le workflow (recopié tel quel) :

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","6 F0/F1","6 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"tenue"}
```

## Corrections (verdict calculé)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | Accueil : le tampon BCE n'est pas au premier écran à 390 (haut à 1080 px pour un écran de 844) ni à 768 (948 px), alors que la consigne l'exige dès le chargement ; tenu à 1440 et 1024. |
| 2 | F2 | design | Menu mobile ouvert à 390 et 360 : le nom « Entreprise » est coupé au milieu du mot (« Entrepri / se Depasse »). |
| 3 | F2 | contenu | Légende contradictoire « Avant travaux : ancienne grange … · en cours » (fiche Transformation d'un bâtiment en pierre … -01). |
| 4 | F2 | usabilite | Devis : aucun champ de pièces jointes, pourtant prévu par devis.champs et par le cahier (case large) ; remplacé par un renvoi vers l'e-mail. |
| 5 | F2 | contenu | « samedi et dimanche fermé » affiché alors que donnees.json ne donne que lundi-vendredi (déduction ; ajoutée à a-demander-au-client.md). |
| 6 | F3 | design | À 1440, fiches et pages service : grand vide à côté des photos ; vignettes du registre (120 px) très petites. |
| 7 | F3 | contenu | Page Zone plus longue que le cahier : 6 rubriques au lieu d'un bordereau de 4 lignes, adresse et horaires. |
| 8 | F3 | design | Confirmation du devis : la coche est collée au titre. |
| 9 | F0 | contenu | Planches réalisations pierre, services toiture-façade, rénovation : « Avant travaux : [...] · en cours » contre « Toutes prises en cours de chantier ». Donner un état « avant travaux » distinct, sans suffixe « en cours ». |
| 10 | F1 | design | Accueil (1440, 390, 360) : seule photo du haut = vignette dans un coin à 1440, après services et équipe à 390. Grande photo de chantier dans le premier écran, à toutes les largeurs. |
| 11 | F1 | design | Fiches réalisation : aucune photo dans le premier écran à 1440, 1024 et 390. Ouvrir sur la photo principale, tableau « type, photos, services » dessous. |
| 12 | F1 | design | Index Réalisations et section Réalisations de l'accueil : vignettes illisibles. Vignettes ≥ 3× plus larges, ou grille. |
| 13 | F1 | contenu | Accueil : BCE, TVA, ONSS, dix intitulés BCE avant les réalisations ; numéro lu quatre fois. Monter les réalisations après les services, registre complet à la page Entreprise. |
| 14 | F2 | design | Fiches à 1440/1024 : photos cantonnées à la colonne centrale, tailles inégales sans intention. Élargir, composer un rythme. |
| 15 | F2 | contenu | Fiches page-pauvre : ajouter les faits quand le client les fournit ; couper « Photos : 6 / Toutes prises en cours de chantier ». |
| 16 | F2 | design | Services : photo principale en bande étroite en marge. La mettre en grand sous le titre. |
| 17 | F2 | contenu | Services : « Chantiers liés » répète les noms ; « Annexes et garages » redit. Garder les cartes, texte propre à chaque service. |
| 18 | F2 | usabilite | Zone, Entreprise, fiches : cases cochées partout. Réserver la coche à ce qui est vérifié. |
| 19 | F2 | usabilite | Pages filles : rubrique courante non marquée dans le menu. |
| 20 | F2 | creativite | Pages intérieures : l'idée s'éteint après l'accueil. Le bordereau porte des faits de chantier (tampon d'état, avant/en cours/fini reliés pour la grange). |
| 21 | F2 | contenu | Zone sans carte ni communes : carte dessinée dans le style du bordereau. |
| 22 | F3 | design | Sources et légendes en gris minuscule, « Vérifiable sur KBO » répété. Une mention par section, corps plus grand. |
| 23 | F3 | design | Ronds gris (perforations) en marge gauche à 1440 : les retirer ou les dessiner franchement. |
| 24 | F3 | design | Devis 1440/1024 : « Appeler le 0479 25 26 16 » coupé sur deux lignes. |
| 25 | F3 | usabilite | Devis 390/360 : e-mail et horaires deux fois de suite. |
| 26 | F3 | usabilite | Fiches 390/360 : fil d'Ariane sur deux lignes commençant par « / ». |
| 27 | F3 | design | 404 : titre barré peu lisible à 390, sixième case seule à 1024. |
| 28 | F3 | usabilite | Accueil 390/360 : bouton « Projet » peu clair, nom sur deux lignes. Écrire « Devis ». |

Preuves : `jury/p1/PREUVES.md` ; carte du critique : `jury/p1/CRITIQUE.md`.
