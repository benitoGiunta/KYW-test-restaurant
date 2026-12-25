# JURY-final2 · entreprise-generale-v2-d14 « Vous avez »

Verdict calculé par le workflow (recopié tel quel) :

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.7 < 7.2", "7 F0/F1", "7 F2 design/usabilité > 2"], "note_stricte": 6.7, "notes": {"design": 6.5, "usabilite": 7, "creativite": 7, "contenu": 6}, "etalon": {"lecture": "proche", "gabarit": {"design": 7, "creativite": 7}, "etalon": {"design": 7.5, "creativite": 6.5}}, "signature_image_fixe": "tenue"}
```

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | contenu | La réponse « un mur à ouvrir » montre transformation-08 (longère à toiture neuve, aucune ouverture de mur visible). La consigne du cahier demande transformation-04 seule, à 700 px au plus, dans la réponse ; aujourd'hui elle n'est que dans le cadre du haut. |
| 2 | F1 | contenu | La photo du cadre de réponse, en haut de l'accueil, n'a ni sujet ni statut alors qu'elle montre des chantiers en cours (sanitaire-05 au repos, renovation-01, annexe-03, transformation-04). Ajouter une légende courte qui porte l'état. |
| 3 | F1 | design | Largeurs maximales des photos non tenues : renovation-05 et -02 (max 200) affichées à 403 px sur la fiche combles ; transformation-01 et -03 (max 500) à 605-653 px ; renovation-03 (max 600) à 653 px. Au choix « grenier » à 1440, renovation-01 (544×305) est recadrée en 499×576, agrandie environ 1,9 fois et floue. |
| 4 | F2 | contenu | L'accueil ouvre sur sanitaire-05 (baignoire, chantier en cours) au lieu de sanitaire-04 (douche finie) prévue par le cahier ; écart relevé dans la section 2 de REVUE-COLLECTION.md et non repris. |
| 5 | F3 | contenu | Les légendes reprennent mot à mot les textes alternatifs des photos (défaut commun 6 de la revue de collection, non traité) : en écrire des courtes, distinctes. |
| 6 | F3 | design | neuf-01 occupe 403 px de large dans la vitrine de l'accueil, alors que la consigne la limite à une vignette de 320 px au plus. |
| 7 | F0 | contenu | planche-realisations-salle-de-bain-sous-toiture-normal-pleine, planche-services-interieur-normal-pleine : baignoire posée, vasque suspendue avec miroir et palier peint sont étiquetés « Pendant le chantier ». Étiqueter « Travail fini » photo par photo et vérifier toutes les fiches. |
| 8 | F1 | design | planche-realisations-batiment-en-pierre-normal-pleine, planche-realisations-salle-de-bain-sous-toiture-normal-pleine : à 1440 la photo principale occupe moins de la moitié de la largeur et les autres vues sont des vignettes. Donner à la photo finie une grande composition (pleine largeur, recadrage choisi) et varier les formats. |
| 9 | F1 | contenu | planche-realisations-batiment-en-pierre-normal-pleine et autres fiches (133 à 177 mots selon controle.json) : une ligne de description puis des photos. Ajouter la demande, les travaux faits, la contrainte et le résultat (commune et année seulement si connues). |
| 10 | F1 | creativite | planche-devis-normal-pleine : au moment de convertir, la phrase disparaît (titre sans choix, puis un select « Choisir… » ordinaire). Faire du type de travaux la fin de la phrase-titre, pré-remplie. Le formulaire pré-rempli annoncé par l'INDEX n'apparaît pas dans planche-accueil-interaction : le prouver. |
| 11 | F2 | design | planche-accueil-normal-pleine, planche-services-construction-neuve-normal-pleine : suites d'aplats prune presque identiques et listes à filets ; seule une bande rose pâle rompt le rythme. Alterner densités et fonds, donner à chaque type de page une composition forte. |
| 12 | F2 | usabilite | planche-accueil-interaction : la phrase passe de 2 à 3 ou 4 lignes selon le choix (à 390, « J'ai » reste seul) et le bouton se déplace. Réserver la hauteur et lier « J'ai » au mot suivant. |
| 13 | F2 | design | planche-accueil-interaction, planche-accueil-normal (390, 360) : le cartouche « Notre réponse » mange une grande part d'une photo déjà basse. Le placer sous la photo sur mobile. |
| 14 | F2 | design | planche-accueil-interaction (grenier), planche-services-toiture-facade-normal-pleine : photos sombres, ternes ou mal cadrées (plafond noir et velux ; gros plan de sous-face pour présenter l'annexe bardée). Choisir la vue d'ensemble, recadrer, harmoniser la lumière. |
| 15 | F2 | usabilite | planche-accueil-normal-pleine (768, 390, 360) : la seconde photo du chantier et sa légende sont coupées (« Meuble vasque en chêne susper », « Meuble miroir »). Empiler, ou laisser un débord sans légende tronquée. |
| 16 | F2 | design | planche-services-toiture-facade-normal-pleine, planche-entreprise-normal-pleine, planche-devis-normal-pleine : photo seule en demi-colonne, photo d'entreprise minuscule à 1440, grands vides à droite. Ajuster la grille au nombre d'images. |
| 17 | F2 | contenu | planche-zone-normal-pleine et section « C'est chez vous ? » de planche-accueil-normal-pleine : quatre noms en liste, sans carte ni communes. Ajouter une carte sobre du rayon d'action. |
| 18 | F2 | contenu | planche-entreprise-normal-pleine : tableau du registre avec des lignes sans service (menuiserie et vitrerie, électrotechnique), aucune photo de l'équipe. Réduire à ce qui est proposé et montrer les personnes si des photos existent. |
| 19 | F2 | usabilite | planche-services-exterieur-normal, planche-realisations-reduit (390, 360) : le chevron de la phrase devient minuscule et le soulignement épais se lit comme un lien. Agrandir le signe et la cible, et distinguer le style du choix de celui d'un lien. |
| 20 | F3 | contenu | planche-accueil-normal-pleine : horaires et coordonnées répétés avant puis dans le pied de page, « Horaires de bureau. » redondant. Dédoublonner. |
| 21 | F3 | contenu | planche-services-interieur-normal-pleine : phrases reprises mot pour mot de l'accueil (controle.json) et « J'ai… » accolé à chaque prestation, ce qui fait doublon. Réécrire ou retirer. |
| 22 | F3 | design | planche-devis-normal-pleine (768) : les trois étapes tombent en 2 + 1. Passer en une ou trois colonnes. |
| 23 | F3 | design | planche-accueil-normal (1024) et en-têtes : le nom est un simple texte, coupé en deux lignes. Composer une signature typographique tenue. |
