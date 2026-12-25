# JURY · passe final2 · consultants-gestion-d09 (verdict calculé par le workflow, recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 7 < 7.2","4 F0/F1","8 F2 design/usabilité > 2"],"note_stricte":7,"notes":{"design":7,"usabilite":7,"creativite":7,"contenu":7},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** — note stricte 7 < 7,2 ; 4 F0/F1 ; 8 F2 design/usabilité > 2.
- Notes : design 7, usabilité 7, créativité 7, contenu 7. Étalon : en dessous (gabarit design 7 / créativité 6,5 ; étalon 8 / 7).
- Signature en image fixe : tenue.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | contenu | /etudes-de-cas : R-Medic porte une rubrique « Issue » alors que references[].resultat est null et que le cahier interdit de lui en donner un (src/data/cas.ts) ; retirer la rubrique. Déjà relevé en p3, non traité. |
| 2 | F2 | design | 390 et 768 : le nom apparaît trois fois au premier écran (logo, grand CLOSING, petit mot vertical en marge) au lieu du bandeau horizontal collant de 48 px prévu au cahier. |
| 3 | F2 | design | Accueil, entrée du dernier chapitre : titre, texte et boutons restent à opacité 0 jusqu'au début de la course du pivot, l'écran est sombre et vide hormis le mot vertical ; les afficher dès l'entrée de la section. |
| 4 | F2 | contenu | Fiches cession et évaluation : manière de travailler affirmée sans source (src/data/reperes.ts, « Avant le premier contact… », « … échange franc… ») ; neutraliser ou rattacher à exemples.json. |
| 5 | F3 | design | Accueil, équipe : trois portraits seulement et large vide à droite à 1440. |
| 6 | F3 | design | Compteur de chapitres « 01/06 » sans libellé. |
| 7 | F3 | usabilite | À 1280x720, le bas du bouton principal est à 725 px, 5 px sous la fenêtre. |
| 8 | F1 | creativite | planche-accueil-normal.png et planche-expertises-cession-normal.png, 768/390/360 : le mot géant devient une étiquette verticale minuscule et l'idée disparaît ; sur l'accueil, « CLOSING » apparaît trois fois à l'écran (en-tête, titre, marge). Donner au mot une vraie taille sous 1024 (grand mot horizontal en tête de page, qui bascule ou se range au défilement) et retirer la vignette de marge sur l'accueil. |
| 9 | F1 | design | planche-expertises-normal.png, 1440 et 1024 à 0 % : « EXPERTISES » est coupé en violet et noir au milieu du R dès le premier écran, ce qui se lit comme un bug (même effet : planche-accueil-reduit.png et planche-contact-normal.png à 50 %). Garder une seule couleur par écran, ou caler la première section pour que la frontière ne traverse pas le mot à l'arrivée. |
| 10 | F1 | usabilite | planche-etudes-de-cas-reduit-pleine.png : huit blocs de texte identiques, sans tri ni repère ; à 390 la page est un mur. Grouper ou filtrer par type (cession, acquisition, levée), mettre l'issue en évidence, replier la situation sur mobile. |
| 11 | F2 | design | planche-accueil-normal-pleine.png et planche-etudes-de-cas-normal.png, 1440 : texte à gauche, un tiers à une moitié droite vide, portraits des associés en timbres-poste. Composer en deux colonnes (nom du cas à gauche, récit à droite) et agrandir les portraits sur toute la colonne. |
| 12 | F2 | contenu | planche-accueil-normal-pleine.png : « 23 transactions M&A, classement FUSACQ 2025 », la preuve la plus forte, est une petite citation au milieu d'une liste. La sortir en grand chiffre près du premier écran. |
| 13 | F2 | usabilite | planche-expertises-reduit-pleine.png et planche-etudes-de-cas-normal.png, 390/360 : environ 60 px de gouttière à gauche contre 16 px à droite pour loger une étiquette, et les titres se cassent sur trois ou quatre lignes (planche-expertises-transmission-familiale-normal.png). Supprimer la colonne de marge sur téléphone. |
| 14 | F2 | design | planche-accueil-normal-epingles.png : à 50 % et 75 % les images sont quasi identiques (course morte) ; à 0 % sur 768/390/360 le mot flotte en biais sous un grand vide. Raccourcir la course, finir la bascule au terme de l'épingle et partir d'une position ancrée. |
| 15 | F2 | design | planche-cabinet-reduit-pleine.png : le compteur « 01/04 » collé à « La méthode, en cinq temps » se lit comme l'étape 1 sur 4 alors qu'il y a cinq étapes, non numérotées. Numéroter les cinq temps et retirer ou nommer le compteur de sections. |
| 16 | F2 | contenu | planche-etudes-de-cas-reduit-pleine.png : « Intervention » répète « Closing accompagne… » sans rien dire du travail ; tous les cas et le registre (planche-expertises-cession-reduit-pleine.png) sont datés 2026, ce qui sent la date par défaut. Écrire le rôle réel et une difficulté par cas, vérifier les années ou les retirer. |
| 17 | F2 | design | planche-expertises-acquisition-reduit-pleine.png, planche-expertises-evaluation-reduit-pleine.png, planche-expertises-cession-reduit-pleine.png : même gabarit et mêmes listes « titre, flèche, une ligne » d'un bout à l'autre, aucune image ni schéma hors portraits. Donner à chaque expertise un objet propre (frise des cinq temps, fourchette de valeur, calendriers familiaux). |
| 18 | F2 | usabilite | planche-proposition-reduit-pleine.png, 390 : introduction et trois paragraphes « Avant d'envoyer » avant le premier champ, puis douze champs. Réduire l'avertissement à la ligne sur la confidentialité, placer le reste sous le bouton et grouper les champs facultatifs. |
| 19 | F3 | design | planche-cabinet-reduit-pleine.png, 390 : « Parcours de … + » passe à la ligne avec le « + » isolé, et les liens tombent à des hauteurs différentes d'une carte à l'autre. Libellé court « Parcours + », aligné en bas de carte. |
| 20 | F3 | design | planche-404-normal.png : compteur « 01/01 » sans objet et grand vide sous les boutons. Retirer le compteur quand il n'y a qu'une section. |
| 21 | F3 | design | planche-accueil-normal.png, 768/390 : le « CLOSING » du premier écran touche presque l'en-tête. Ajouter de l'air au-dessus. |
| 22 | F3 | design | planche-contact-normal.png, 1440 : le pied de page (adresse à environ 140 px) ignore la colonne de contenu (environ 350 px). L'aligner sur la grille. |

Preuves : `jury/final/PREUVES.md` ; carte du critique : `jury/final/CRITIQUE.md`.
