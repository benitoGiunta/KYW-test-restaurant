# JURY-2 · consultants-gestion-d06 (verdict calculé par le workflow, recopié sans discussion)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","7 F0/F1","6 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"proche","gabarit":{"design":7,"creativite":7},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"partielle"}
```

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | Signature et consigne 20 non tenues à 50 % : la case « 28 opérations » ne s'agrandit pas sur 2 x 2 (196 x 261 px inchangés à 1440, seul le chiffre passe de 53 à 64 px en fin de course) ; les cinq cases passent seulement au laiton. États 0 % et 100 % tenus. Couvre aussi la signature « partielle ». |
| 2 | F3 | design | Accueil à 768 : mosaïque calée à gauche, environ un quart de largeur vide à droite. |
| 3 | F3 | design | Accueil, état 100 % : bande des chiffres pas pleine largeur (portrait en colonne 6, case d'action au-dessus). |
| 4 | F3 | design | Cabinet : case « Demander un entretien » grand aplat laiton presque vide, lien tout en bas. |
| 5 | F3 | usabilite | Fiche cession : « Cas liés » garde un long paragraphe (Fidusud) en petit texte dans une colonne. |
| 6 | F3 | contenu | « Ce qu'il faut savoir » (src/pages/expertises/[id].astro) extrapole un peu le dossier (« vente, donation ou les deux », « avec votre équipe »). |
| 7 | F3 | contenu | 7 fiches d'expertise sous le seuil de mots (WARN page-pauvre) : matière publiée limitée, admise par le cahier. |
| 8 | F1 | design | planche-accueil-normal-epingles.png, 75 et 100 % : chiffres qui quittent les visages et s'entassent dans un bandeau or plein, légendes minuscules, Théo Peters isolé. À 25 % (1440), « 23 » et « 8 » grisés illisibles, rangée basse hors écran. Garder chaque chiffre dans sa case, tenir la mosaïque sous la hauteur d'écran moins l'en-tête, raccourcir ou supprimer la course de 110vh. |
| 9 | F1 | design | Planches pleines accueil, cabinet, expertises-cession à 768 : la grille ne remplit pas le conteneur (~120 px vides à droite). Théo Peters seul, tuile d'appel soudée à « 28 ». Colonnes 1fr et placement propre à 768. |
| 10 | F1 | contenu | Fiches transmission-familiale, evaluation, conseil-financier-strategique, montage-financier, reporting : grande tuile « 4 expertises en transactions / en conseil financier » inutile et répétée. Remplacer par un fait propre ou retirer. |
| 11 | F1 | contenu | conseil-financier-strategique : puces « Support du Board », « CEO », « CFO pour… » = phrase découpée par erreur. Réécrire en éléments complets. |
| 12 | F1 | contenu | controle.json page-pauvre : sept fiches d'expertise (156 à 269 mots), mêmes portraits et même paragraphe de méthode. Ajouter pour qui, durée, livrables et un exemple propre. |
| 13 | F1 | design | études de cas : neuf blocs égaux sans accroche, page interminable en 390. Issue en une phrase en grand, situation repliée, filtre par type d'opération. |
| 14 | F2 | usabilite | Accueil 390/360 : onze portraits sur deux colonnes repoussent les services. Trois colonnes ou regrouper les chiffres. |
| 15 | F2 | contenu | Accueil : « 28 opérations publiées au registre » à côté de « 23 transactions M&A réalisées » sans explication. Préciser ou n'en garder qu'un. |
| 16 | F2 | design | Cabinet : grand aplat or presque vide sous l'équipe. En faire la douzième case ou un bandeau pleine largeur. |
| 17 | F2 | design | Expertises 768 à 360 : tuiles « 15 » et « 4 » en barres or qui ressemblent à des titres. Les intégrer à la carte de l'expertise. |
| 18 | F2 | design | Accueil réduit, « Ils nous ont confié leur dossier » : Omega Group en or sans raison, cartes presque vides. Retirer la mise en avant ou la justifier, ajouter l'issue et un lien. |
| 19 | F2 | design | « Ce qu'il faut savoir » et questions au dirigeant en gris atténué. L'éclaircir. |
| 20 | F2 | design | En-tête : la marque « Closing » est un petit mot sans dessin. Lui donner une signature visible. |
| 21 | F3 | design | 404 (768, 390, 360) : case vide pleine largeur, ressemble à un bug. Réduire ou annoter. |
| 22 | F3 | usabilite | Proposition : onze champs d'affilée. Replier les facultatifs. |
| 23 | F3 | contenu | Pieds de page : « linkedin » → « LinkedIn ». |
