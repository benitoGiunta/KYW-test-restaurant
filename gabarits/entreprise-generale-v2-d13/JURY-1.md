# JURY-1 · entreprise-generale-v2-d13 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.25 < 7.2","7 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":6.25,"notes":{"design":5.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":6,"creativite":7},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"partielle"}
```

- Verdict : **A_REVISER** (note stricte 6,25 < 7,2 ; 7 F0/F1 ; 5 F2 design/usabilité > 2).
- Notes : design 5,5 · usabilité 7 · créativité 6,5 · contenu 6,5. Étalon : en dessous (design 6 contre 7,5).
- Signature en image fixe : partielle.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | 390 : dès Q2 les six segments sortent de l'écran ; seul le compteur reste. |
| 2 | F1 | contenu | Fiches : « N photos de ce chantier » alors que les photos sont regroupées (illustratif) : retirer « de ce chantier ». |
| 3 | F2 | design | 390 : encart photo 112 px au-dessus de la question, sort de l'écran ; cahier : bande 160 px sous la question. |
| 4 | F2 | contenu | /zone/ : « Les travaux menés là-bas » → offre (« Les travaux que nous réalisons »). |
| 5 | F2 | contenu | /entreprise/ : « C'est avec lui que se passe la conversation… » absent des données. |
| 6 | F3 | design | Même photo 3× sur /services/interieur/, 2× sur /services/toiture-facade/. |
| 7 | F3 | design | Cartes orphelines (engagements 4 + 1, dernière réalisation seule à 768). |
| 8 | F3 | contenu | BCE répété 3× sur /entreprise/ ; texte et légende redondants sur les cartes. |
| 9 | F1 | design | Accueil : premier écran sans photo ; grande photo de chantier livré près de Q1, qui change au survol / choix. |
| 10 | F1 | usabilité | Services et fiches : « 2 sur 6 » sans le type retenu écrit ; afficher « Travaux : …, modifier ». |
| 11 | F1 | contenu | Fiches trop maigres : commune, année, durée, demande, travaux, résultat (réels ou illustratifs). |
| 12 | F1 | design | Fiches à 1440 : photo principale large, galerie pleine largeur en mosaïque, agrandissement au clic. |
| 13 | F1 | usabilité | Succès : dépend d'une messagerie ; « copier la demande » et adresse visibles. |
| 14 | F2 | contenu | Couverture « bâtiment en pierre » = avant travaux ; mettre le résultat, avant / pendant / après. |
| 15 | F2 | contenu | Rappel « Un projet de ce genre ? » avec la photo d'un autre chantier ; douche 3× sur /services/interieur/. |
| 16 | F2 | contenu | Couverture « Salle de bain sous toiture » illisible : meuble-vasque ou baignoire. |
| 17 | F2 | design | Entreprise / zone : cartes d'info et boutons même aplat marine ; aplat réservé au cliquable. |
| 18 | F2 | design | Devis 1440 : en-tête grand à chaque étape, téléphone coupé, photo désaxée ; réduire l'en-tête dès Q2, grille à deux colonnes. |
| 19 | F2 | usabilité | 390 : tuiles de filtre (7) et des services (6) avant les photos / le H1 ; puces défilantes, H1 avant. |
| 20 | F2 | contenu | Entreprise : pas de portrait ; BCE et TVA répétés ; capacités en pavé. |
| 21 | F2 | design | Services extérieur / toiture : H1 à gauche, reste centré ; rangées incomplètes. |
| 22 | F2 | contenu | Zone : « Les travaux menés là-bas » répète la liste ; retitrer « Les travaux proposés ». |
| 23 | F3 | design | Orphelins zone 5 + 1 (1440), entreprise 4 + 1 (1024). |
| 24 | F3 | usabilité | 390 : progression hors écran dès Q2. |
| 25 | F3 | usabilité | Flèches natives, « Ce champ est obligatoire : nom. », champ e-mail décalé, deux titres « Votre demande ». |
| 26 | F3 | technique | Petits textes gris sur fond nuit : monter taille et contraste. |
| 27 | F3 | contenu | Bloc final « Ce que nous bâtissons » redondant ; « Un devis clair et détaillé » vide. |

Preuves : `jury/p1/PREUVES.md`, carte du critique : `jury/p1/CRITIQUE.md`.
