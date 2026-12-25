# Jury passe 2 · consultants-gestion-d08 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.8 < 7.2","4 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":6.8,"notes":{"design":6.5,"usabilite":7,"creativite":7,"contenu":7},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7},"etalon":{"design":8,"creativite":6.5}},"signature_image_fixe":"partielle"}
```

- Verdict : **A_REVISER** — note stricte 6.8 < 7.2 ; 4 F0/F1 ; 5 F2 design/usabilité > 2.
- Notes : design 6.5 · usabilité 7 · créativité 7 · contenu 7. Étalon : en dessous (gabarit design 7 / créativité 7 ; étalon 8 / 6.5). Signature image fixe : partielle.

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | usabilité | Indications tronquées dans les champs en ligne : « ma fonction (facultatif) » et « téléphone (facultatif) » sur /proposition/, « son nom (facultatif) » et « téléphone (facultatif) » sur /contact/, à 768, 1024 et 1440 (ex. 322 px de texte pour 224 px de champ). |
| 2 | F2 | design | Signature partielle : à 1440 le résumé du besoin apparaît dans la colonne de droite et non sous la phrase ; à 390 il s'ouvre sous le bouton, hors fenêtre (vers 900 px pour 844), et le visiteur ne voit rien changer. L'afficher sous la phrase, au moins au téléphone. |
| 3 | F2 | contenu | Sous-titre du cahier masqué sur l'accueil à 1440 (hauteur 0) : le bureau ne dit plus que la phrase est une demande de proposition de mission. |
| 4 | F3 | usabilité | À 390×844 le bouton « Recevoir une proposition » du héros est coupé par le bas de la fenêtre (bas à 864). |
| 5 | F3 | design | À 1440, choisir un besoin allonge la colonne de droite et repousse l'avertissement et la mention RGPD d'environ 170 px : trou sous le bouton. |
| 6 | F3 | contenu | Titres qui commentent le procédé : « Neuf dossiers, neuf phrases » (/etudes-de-cas/) et « 4 questions, 4 phrases déjà commencées » (/expertises/). |
| 7 | F3 | contenu | Confirmation après envoi « Nous vous répondons à <e-mail> » : le cahier exclut toute promesse après l'envoi. |
| 8 | F3 | design | À 390, le troisième portrait de l'accueil reste seul sur sa ligne. |
| 9 | F0 | design | planche-contact-normal et planche-proposition-normal (1440, 1024, 768) : les invites « son nom (faculta », « téléphone (facult » et « ma fonction (facu » sont coupées. Dimensionner chaque champ sur son invite, ou raccourcir l'invite et sortir « facultatif » du champ. |
| 10 | F1 | contenu | controle.json, formulaires (/proposition/ et expertises) : la confirmation écrit « une structure en indépendant » et « à la tête de ..., en indépendant ». Prévoir une tournure par taille, comme l'accueil (« où je travaille seul »). |
| 11 | F1 | créativité | planche-accueil-interaction-390 : au téléphone, la phrase à trous devient six libellés et champs empilés et l'idée disparaît. Garder un texte courant avec des blancs en ligne, ou un blanc par temps, pour que la phrase se lise. |
| 12 | F1 | créativité | planche-accueil-interaction-1440, planche-expertises-cession-normal-pleine, planche-contact-normal-pleine et planche-proposition-normal-pleine : quatre grammaires de phrase différentes (« céder » et « vendre mon entreprise », « Je m'appelle », « Je souhaite », « Madame, Monsieur »), et la confirmation de contact est un tableau de champs (controle.json). Une seule phrase mère, mêmes verbes et libellés de besoin, confirmation en phrase partout. |
| 13 | F2 | design | planche-etudes-de-cas-normal-pleine, planche-expertises-cession-normal-pleine, planche-cabinet-normal-pleine : passé le hero, les pages sont des listes à deux colonnes et filets sans relief. Reprendre la phrase en grand corps comme image (un dossier = une phrase aux blancs soulignés), avec un chiffre ou un portrait à grande échelle par page. |
| 14 | F2 | contenu | planche-etudes-de-cas-normal-pleine : le premier dossier ouvert est un pavé de communiqué (« Closing a eu le plaisir d'accompagner »). Réécrire Contexte, Rôle et Ensuite en deux ou trois lignes chacun. |
| 15 | F2 | contenu | planche-accueil-normal-pleine et planche-etudes-de-cas-normal-pleine : « 23 transactions » (FUSACQ 2025) face à « Registre : 28 opérations » de 2026, sans lien expliqué. Dater et qualifier les deux chiffres. |
| 16 | F2 | contenu | planche-accueil-interaction-390-besoin-choisi-page et planche-expertises-normal-pleine : les extraits commencent par « D'abord, nous... », répété sur les quatre transactions, et semblent tirés d'une liste coupée. Rédiger un résumé autonome par besoin. |
| 17 | F2 | design | planche-contact-normal (1440) : grand vide entre « prénom et nom » et « et je souhaite », sans virgule, points et virgules détachés des champs. Ajuster la largeur des champs et coller la ponctuation. |
| 18 | F2 | usabilité | planche-etudes-de-cas-normal-pleine (390, 360) : les 28 lignes de registre affichées d'un bloc allongent fortement la page. En montrer 8 à 10, puis « Voir les 28 ». |
| 19 | F3 | design | planche-accueil-interaction-1440 : le titre laisse « à » en fin de ligne avant « Namur ». Lier « à Namur ». |
| 20 | F3 | design | planche-accueil-interaction-390 et -1440 : le champ société rempli garde un aplat plus clair que les autres. Harmoniser l'état rempli et le focus. |
| 21 | F3 | contenu | planche-accueil-normal-pleine : la colonne sous « Levées de fonds » mêle cession et MBO, et les « Ouvertures de capital » ne sont pas traitées comme des liens comme leurs voisines. Renommer « Opérations récentes » et uniformiser. |
| 22 | F3 | usabilité | planche-accueil-interaction-1440, 4e état : pas de point après le texte libre et aucun délai de réponse annoncé. Ajouter le point et un délai. |
| 23 | F3 | usabilité | planche-cabinet-normal-pleine (390) : douze portraits sur deux colonnes avec « Parcours et contact » répété. Vignettes plus compactes et portrait entier cliquable. |

Preuves : `jury/p2/PREUVES.md` ; carte du critique : `jury/p2/CRITIQUE.md` ; contrôle : `jury/p2/controle.json`.
