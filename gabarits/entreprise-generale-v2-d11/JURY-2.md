# JURY-2 · entreprise-generale-v2-d11 « Fiche à filets »

Verdict calculé par le workflow (recopié tel quel, non discuté) :

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.45 < 7.2","6 F0/F1","8 F2 design/usabilité > 2"],"note_stricte":6.45,"notes":{"design":6.5,"usabilite":6,"creativite":7,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"partielle"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.45 < 7.2 ; 6 F0/F1 ; 8 F2 design/usabilité > 2
- Notes : design 6.5, usabilité 6, créativité 7, contenu 6.5 (note stricte 6.45)
- Étalon : en dessous (gabarit design 6.5 / créativité 7 ; étalon 8 / 7.5)
- Signature sur image fixe : partielle

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | usabilite | /devis/ à 1024 : défilement horizontal de 41 px (scrollWidth 1065), la colonne latérale avec le bouton d'appel et l'e-mail sort du cadre. |
| 2 | F2 | design | À 360, nom de l'entreprise tronqué « Entrepri… » dans l'en-tête, sur toutes les pages. |
| 3 | F2 | design | Signature partielle sur image fixe : au chargement, des cases de services et de « Sur chantier » sont vides (lisibles comme des options non cochées) ; aux vues 50 % et 100 % de l'accueil aucun tampon à l'écran, TVA et ONSS étant relégués sous le registre des réalisations. |
| 4 | F2 | design | Fiches et services à 768-1440 : grand vide à droite de la photo principale ; sur les fiches, le cadre d'état flotte loin de la photo. |
| 5 | F2 | contenu | « Fermé, ouvre lundi à 8 h » (vu le jeudi 24/12 au soir) suppose une fermeture les jours fériés, absente des données (fermeJoursFeries null ; défaut du socle, déjà dans a-demander-au-client.md). |
| 6 | F3 | usabilite | Devis sans champ de pièces jointes (le socle retire tout champ fichier) : remplacé par un renvoi e-mail. |
| 7 | F3 | design | « Source : KBO Public Search » posée sous la légende de la photo d'ouverture : elle se lit comme la source de la photo. |
| 8 | F3 | design | Registre de l'accueil et de l'index très étiré à 1440, grand vide entre titre et vignette. |
| 9 | F3 | design | Numérotation des pièces avec un trou sur certaines fiches (« Pièce 01, 03, 04 »). |
| 10 | F3 | contenu | Page zone plus longue que prévu ; numéro d'entreprise répété trois fois sur la page entreprise. |
| 11 | F0 | technique | planche-devis-normal, rangée 1024 : la colonne de contact sort de l'écran (« Appeler le 0479 25 26… », « 5020 Malon… ») ; à 1440 le bouton dépasse aussi le filet de droite. Laisser la colonne se réduire (minmax(0, …)), autoriser le retour à la ligne du bouton, ou la placer sous le formulaire avant 1200 px. |
| 12 | F0 | usabilite | Toutes les planches à 360 : l'en-tête affiche « Entrepri… Depasse ». Réduire les marges des trois boutons ou le corps du nom ; ne jamais tronquer le nom du client. |
| 13 | F1 | design | planche-accueil-normal (et reduit), 1440 et 1024 : le tampon BCE recouvre le début de la légende de la photo principale ; le remonter dans l'image. La ligne « Source : KBO Public Search » sous la photo semble sourcer la photo : la rattacher à la rubrique BCE. |
| 14 | F1 | design | planche-realisations-batiment-en-pierre-normal-pleine, -combles-amenages-reduit-pleine, -salle-de-bain-sous-toiture-normal-pleine, 1440 à 768 : quand la photo est étroite, le tampon (« Avant travaux », « En cours ») flotte seul à l'extrême droite. L'ancrer au cadre de l'image. |
| 15 | F1 | creativite | planche-realisations-batiment-en-pierre-normal-pleine : la grange avant, en isolation puis rénovée est empilée comme trois pièces ordinaires. En faire le moment signature (avant/après côte à côte ou volet, tampons qui changent d'état) et le montrer dès l'accueil. |
| 16 | F1 | design | planche-accueil-normal-pleine et planche-realisations-normal-pleine, 1440 : neuf rangées identiques, texte à gauche, vignette à l'extrême droite, grand vide au milieu. Donner aux photos 45 à 55 % de la largeur et varier le rythme (une fiche pleine largeur toutes les trois). |
| 17 | F2 | design | planches services-renovation, -toiture-facade, -interieur, -construction-neuve et realisations-combles-amenages : photo principale petite, moitié droite ou plus vide à 1440 et 1024. Placer « Compris » à côté de la photo ou élargir celle-ci. |
| 18 | F2 | contenu | planche-realisations-garage-et-piscine (terrassement boueux), -maison-brique-baie-cintree (coffrage), planche-services-exterieur (perron jonché de feuilles) : ouvrir sur la photo finie ou la plus aboutie, puis dérouler le chantier. |
| 19 | F2 | contenu | planches realisations-salle-de-bain-sous-toiture et -maison-brique-baie-cintree : « Pièce 01, 03, 04 » sans 02 (la photo de tête), lu comme une pièce manquante. Numéroter la photo de tête ou renuméroter à la suite. |
| 20 | F2 | contenu | planche-entreprise-normal-pleine : numéro BCE trois fois (titre, phrase, tampon), TVA et ONSS deux fois ; planche-accueil-normal-pleine répète la liste des dix capacités BCE. Une occurrence par fait ; retirer la liste de l'accueil. |
| 21 | F2 | contenu | planche-accueil-normal : le titre colle deux phrases par une virgule et le chapeau explique la maquette (« rangés comme un bordereau »). Titre court, puis une phrase sur ce que le client obtient. |
| 22 | F2 | contenu | planches services-*-pleine, « Chantiers liés » : deux descriptions empilées par vignette, la première de type texte alternatif (« terre nue », « feuilles et outils sur le chantier »). Une seule légende utile (travaux faits, commune et année si connues) ; étoffer les 17 pages sous 250 mots signalées par controle.json. |
| 23 | F2 | design | planches realisations-batiment-en-pierre et -maison-brique-baie-cintree : « En cours » sur des bâtiments visiblement achevés ou presque, et des tampons violets partout qui ne signalent plus rien. Vérifier les états et distinguer avant, chantier et fini par deux teintes. |
| 24 | F2 | usabilite | planche-accueil-normal, planche-entreprise-normal-pleine, planche-devis-normal, 1440 : mentions, libellés de formulaire et sources en très petit gris à chasse fixe. Monter à 13 ou 14 px minimum et réserver la chasse fixe aux numéros et intitulés. |
| 25 | F2 | design | planche-accueil-normal, 360 et 1024 : le titre casse mal (« Depasse sur / le chantier / chaque jour »). Équilibrer les lignes (text-wrap: balance) et raccourcir. |
| 26 | F3 | usabilite | planches services : fil d'Ariane sans niveau « Services » ; planches realisations à 768 et 390 : « Accueil / Réalisations » sans la page courante. |
| 27 | F3 | design | planches realisations : la petite agrafe au coin supérieur gauche des photos se lit comme un onglet parasite. La dessiner franchement à cheval sur l'image ou la retirer. |
| 28 | F3 | contenu | planche-zone-normal-pleine : « Fermé, ouvre lundi à 8 h » au-dessus de « du lundi au vendredi ». Si un jour férié l'explique, le dire. |

Preuves et carte du critique : `jury/p2/PREUVES.md`, `jury/p2/CRITIQUE.md`.
