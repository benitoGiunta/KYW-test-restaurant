# Jury final 3 · entreprise-generale-v2-d15

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.5 < 7.2","8 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":6.5,"notes":{"design":6,"usabilite":7,"creativite":7,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":8,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.5 < 7.2 ; 8 F0/F1 ; 5 F2 design/usabilité > 2
- Notes : design 6 · usabilité 7 · créativité 7 · contenu 6 (stricte 6.5)
- Étalon : en dessous (gabarit design 7 / créativité 7.5 ; étalon design 8 / créativité 6.5)
- Signature image fixe : tenue

## Corrections demandées

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | contenu | Fiches réalisations : niveaux de coupe faux, calculés par mot-clé (src/data/coupe.ts l. 226-231) : « Sous la dalle · Sous-pente avec fenêtre de toit » (combles) ; « Sous la dalle · Allée latérale en dalles de pierre bleue » (terrasses-et-allees) ; « En façade · Salle de bain sous toiture : baignoire… » ; « En fond de fouille · Gros œuvre d'annexe : élévation en blocs… » (annexe brique). |
| 2 | F1 | design | Accueil à 390 : le bloc titre recouvre l'arche, sujet du premier écran (le cahier mobile_390 demande l'arche entière). |
| 3 | F2 | design | Accueil à 1440 : le voile du titre masque le haut de l'arche coffrée. |
| 4 | F2 | design | Pages services et fiche combles à 1440 : colonne étroite, grands aplats vides, photos en petites vignettes. |
| 5 | F2 | design | /zone/ : la carte se réduit à trois rectangles schématiques (aucun contour au dossier). |
| 6 | F2 | contenu | Accueil : « Quatre chantiers, de la fouille aux finitions » sans fouille dans les vignettes. |
| 7 | F2 | contenu | /services/extensions/ : « fondations, murs et toiture sont faits par la même équipe » et « le devis détaille chaque poste » vont au-delà des données. |
| 8 | F3 | usabilite | /devis/ : pas de champ pièces jointes (prévu dans devis.champs). |
| 9 | F3 | design | Index des réalisations : 9 bandes en une seule colonne, page très longue. |
| 10 | F3 | contenu | Fiches sans commune, année ni durée (à demander au client). |
| 11 | F0 | contenu | Préfixes de profondeur faux dans les légendes (combles, terrasses-et-allees, annexe brique, maison brique baie cintrée) ; sans strate exacte, pas de préfixe. |
| 12 | F1 | contenu | Accueil : « En cours » sous des photos de « Garage et piscine », fini sur sa page ; écrire « Pendant les travaux ». |
| 13 | F1 | design | Accueil (1440, 1024, 768) : le cartouche opaque du héros couvre le sommet de la grande arche. |
| 14 | F1 | design | Services intérieur, rénovation, extensions, fiche combles : taille des photos dictée par le fichier ; fixer deux ou trois gabarits d'image et apparier les portraits. |
| 15 | F1 | contenu | Index réalisations : « Du gros œuvre aux finitions » ne suit pas l'ordre réel ; trier par avancement ou retirer le titre. |
| 16 | F1 | creativite | Jauge de l'accueil : libellés illisibles, pictogrammes incompréhensibles, simple filet sous 1280 ; en faire une vraie coupe lisible (matières, trait de sol, libellés ≥ 12 px) et changer franchement le fond d'une strate à l'autre. |
| 17 | F2 | contenu | Fiches garage-et-piscine, terrasses-et-allees, combles : « Pendant les travaux, puis fini » après une photo finie et en double de l'intertitre ; ordonner travaux puis fini, un seul titre. |
| 18 | F2 | creativite | Devis, entreprise, zone sans le concept ; services toiture-façade et index réalisations : la jauge devient un sommaire. Repère de coupe ou retrait de la jauge. |
| 19 | F2 | design | /zone/ : carte en trois rectangles et un cercle ; dessiner les provinces ou une liste composée. |
| 20 | F2 | contenu | 15 pages sous 250 mots ; fiches sans demande, difficulté, résultat ; valeurs génériques sur /entreprise/. |
| 21 | F2 | design | Accueil : photo « Les fondations » en petite vignette sombre ; la mettre en pleine largeur. |
| 22 | F3 | design | Accueil 1440 : vignette « Transformation d'un bâtiment en pierre » plus étroite que les trois autres. |
| 23 | F3 | usabilite | Accueil 390/360 : nom de l'entreprise sur deux lignes serré contre trois boutons. |
| 24 | F3 | design | 404 : « Page introuvable » à la taille d'un intertitre. |
