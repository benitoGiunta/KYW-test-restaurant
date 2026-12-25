# JURY-2 · entreprise-generale-v2-d05 « Ton sur ton »

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.45 < 7.2","7 F0/F1","11 F2 design/usabilité > 2"],"note_stricte":6.45,"notes":{"design":6,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6,45 < 7,2 ; 7 F0/F1 ; 11 F2 design/usabilité > 2.
- Notes : design 6 ; usabilité 7 ; créativité 6,5 ; contenu 6,5 (note stricte 6,45).
- Étalon : en dessous (gabarit design 6,5 / créativité 7 ; étalon design 8 / créativité 7).
- Signature en image fixe : tenue.

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | technique | Le code « )} » s'affiche en texte sur /entreprise/, à toutes les largeurs, entre « L'entreprise en bref » et « Comment se passe un projet ». Reliquat en fin de bloc dans src/pages/entreprise.astro, vers les lignes 73 à 78. |
| 2 | F2 | design | Accueil, carrousel, vue « bois » : la photo (~330 px à 1440) est perdue dans un aplat plein écran, et le lien « Voir la réalisation » est hors de l'axe. |
| 3 | F2 | design | Accueil à 390 et 360, bande « Pierre » : le recadrage étroit ne montre presque qu'un pavage et les marches se lisent mal. |
| 4 | F2 | design | Fiches (annexe bois, combles, salle de bain) : sous « Pendant le chantier » et « Le résultat », vignettes petites et inégales, grille trouée dans de grands aplats. |
| 5 | F3 | design | Pages services, « Chantiers liés » : titres collés aux photos. |
| 6 | F3 | design | Accueil à 1440×900 : tuiles coupées par le pli, légendes non visibles. |
| 7 | F3 | contenu | « Pierre bleue » (devis, 404) ne correspond pas à la catégorie « Pierre » ; la 404 liste quatre matières pour cinq pastilles (« Blocs et béton » manque). |
| 8 | F3 | contenu | Pages services : blocs de conseil, « Avant de chiffrer » et méthode répétés sous de grands intertitres. |
| 9 | F3 | technique | WARN restants : image surdimensionnée (fiche combles), phrases de l'accueil reprises ailleurs. |
| 10 | F0 | technique | planche-entreprise : « )} » imprimé au bord gauche entre « L'entreprise en bref » et « Comment se passe un projet ». Retirer le reste d'expression et vérifier les autres pages. |
| 11 | F1 | design | Accueil : section « Annexe bardée de bois et terrasse » = grand aplat, petite image au milieu, flèches aux bords, vide ; la photo (sous-face) répète la carte « Bois ». Montrer la photo large de l'annexe en grand, ou deux ou trois chantiers côte à côte. |
| 12 | F1 | contenu | Fiches annexe bois, combles, garage et piscine : « Ce que comprennent ces travaux » recopie la liste complète des services et se lit comme ce qui a été fait. Récit avec les seules données avérées, sinon supprimer le bloc et garder un lien vers le service. |
| 13 | F1 | contenu | Accueil : rien sur Eric Depasse, les 25 ans, l'équipe ni le devis gratuit. Bloc court avant le formulaire : nom, présence quotidienne, équipe, lien. |
| 14 | F1 | design | Fiches salle de bain, terrasses, combles, annexe à 1440 : photo de tête réduite à une vignette, « Le résultat » une image seule à gauche avec deux tiers vides. Composer selon le nombre et le format des photos. |
| 15 | F1 | design | Accueil à 390, 360 et 768 : la carte « Pierre » recadre une bande de dalles méconnaissable. Image pleine largeur sous le titre, point focal sur les marches. |
| 16 | F2 | design | Réalisations à 1440 et 1024 : grille fixe pour un à trois chantiers par matière, grands vides à droite. Adapter au nombre de chantiers. |
| 17 | F2 | design | Pages services : un seul aplat, longue colonne de texte sans image ; tuiles « Les autres travaux » de même teinte invisibles. Couleur en tête et en fin, texte sur fond clair, gros plan de la matière intercalé. |
| 18 | F2 | contenu | Fiche bâtiment en pierre : « Avant travaux » sous « Pendant le chantier », grange « rénovée » légendée « en cours ». Trier Avant / Pendant / Résultat, accorder la légende. |
| 19 | F2 | contenu | Légendes qui répètent le titre puis le décrivent. Légendes courtes. |
| 20 | F2 | contenu | « Avant de chiffrer », « Comment se passe un projet », « Une demande de devis utile… » presque partout. Les réserver à /devis/, contenu propre à chaque page. |
| 21 | F2 | contenu | Code matière contradictoire (extensions « Brique » illustrée par du bois ; combles « Bois »). Vérifier, permettre deux matières. |
| 22 | F2 | design | Devis : « samedi et dimanche fermé » touche « Préparer votre demande ». Espace de section. |
| 23 | F2 | design | Fiches à 1440 : trois bords gauches. Une seule grille. |
| 24 | F2 | design | Services à 768 et vignette « Terrasses » à 1440 : photos plus étroites que leur colonne. Remplir la colonne. |
| 25 | F2 | design | Accueil : « Du gros œuvre aux abords » = liste nue de six liens. Lignes matière, service et photo. |
| 26 | F2 | design | Zone : sans carte, quatre boîtes numérotées 01 à 04. Dessiner la zone autour de Malonne, retirer les numéros. |
| 27 | F2 | design | Entreprise : « L'équipe » en trois lignes sans photo ; BCE, ONSS, capacités en petit gris au milieu. Photo d'équipe au travail, légal en bas. |
| 28 | F3 | design | Pastilles « Type de travaux » en 3 + 1 ; « Blocs et béton » seul à la ligne. 4 en ligne ou 2 × 2. |
| 29 | F3 | contenu | « Fermé, ouvre lundi à 8 h » le 24/12 : cohérent seulement si le 25 est férié. Préciser ou vérifier. |
| 30 | F3 | contenu | « En photos : photos prises pendant le chantier » n'apprend rien. Supprimer. |
| 31 | F3 | design | 390/360 : nom « Entreprise Depasse » sur deux lignes ; fil d'Ariane à la ligne avec « / » en tête. Nom sur une ligne, fil raccourci. |

Preuves et carte du critique : `jury/p2/PREUVES.md`, `jury/p2/CRITIQUE.md`. Suite : `REVISION-2.md`.
