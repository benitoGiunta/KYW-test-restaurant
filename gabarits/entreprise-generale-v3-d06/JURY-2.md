# Jury 2 · entreprise-generale-v3-d06 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.5 < 7.2","7 F0/F1 (dont 1 des règles v3)","6 F2 design/usabilité > 2"],"note_stricte":6.5,"notes":{"design":6.5,"usabilite":6.5,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements, du gros œuvre aux finitions.","services":"Rénovation et transformations ; toiture, isolation et façade ; construction neuve et gros œuvre ; extensions et annexes ; aménagements intérieurs ; aménagements extérieurs.","contact":"Téléphone 0479 25 26 16 et bouton « Demander un devis » en haut à droite.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8.5,"creativite":8}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** ; note stricte 6,5 (seuil 7,2).
- Motifs : note stricte 6.5 < 7.2 ; 7 F0/F1 (dont 1 des règles v3) ; 6 F2 design/usabilité > 2.
- Notes : design 6,5 · usabilité 6,5 · créativité 6,5 · contenu 6,5. Étalon : en dessous (gabarit 7/6,5 contre 8,5/8).

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Cinq titres de déroulé annoncent une visite (« … de la visite au … ») sur /services/{renovation,construction-neuve,extensions,exterieur,interieur}/ ; aucune visite au dossier (visite_gratuite null), consigne « aucune visite promise ». Source : src/data/pages.ts l. 87. |
| 2 | F1 | design | /realisations/combles-amenages/ à 1440 : renovation-05 et renovation-02 (floues, largeur_max 200 px, la seconde exclure_grand_format) affichées à 420 px. |
| 3 | F1 | usabilite | Le premier aplat n'a plus de bouton « Demander un devis » (retiré en REVISION-1 au titre de R2) alors que premier_ecran et les consignes critique tours 1 et 2 le demandent : conflit à trancher. |
| 4 | F3 | design | À 390, flèche de « Construction neuve et gros œuvre » seule à la ligne dans l'index du premier écran. |
| 5 | F3 | design | /services/ à 768 : direct-2592 affichée à 721 px pour une largeur_max de 700. |
| 6 | F3 | technique | controle-gabarit : 10 WARN page-pauvre (/realisations/ 129 mots, fiches 184 à 225) et 1 WARN phrases-copiees-accueil /contact/ (socle). |
| 7 | F1 | usabilite | Le formulaire n'envoie rien (prépare un e-mail) : brancher un vrai envoi avec confirmation, garder la copie en repli. |
| 8 | F1 | design | À 768, image de héros et d'aplat calée à gauche sur ~60 % de la largeur, bande vide à droite : pleine largeur ou deux colonnes. |
| 9 | F1 | design | Photos : héros façade inachevée et sable ; équipe et terrasse floues ; combles très sombre ; héros extérieur fait de sol gris. Chantier fini et net en héros, exposition, recadrage. |
| 10 | F2 | design | Fiches garage-et-piscine, maison-brique : preuve en petite vignette au coin d'un aplat puis petites photos ; ouvrir sur une grande photo, agrandir la galerie. |
| 11 | F2 | contenu | « Pendant le chantier » répété sous chaque photo, même sur des ouvrages finis : légende propre (ou aucune). |
| 12 | F2 | design | Aplats en position intermédiaire : bande fantôme, titres tranchés, noms en double ; retirer la bande dès que l'aplat arrive. |
| 13 | F2 | usabilite | Héros vert sans « Demander un devis » ni appel téléphonique sous le sous-titre. |
| 14 | F2 | design | Quatre services sur six en fines bandes-onglets au bas du premier écran : poids plus égal aux trois familles. |
| 15 | F2 | contenu | Processus « Échange, Devis, Chantier » et questions identiques d'une page à l'autre ; fiches maigres : raconter chaque chantier. |
| 16 | F2 | usabilite | Menu 390 : trois liens, écran aux deux tiers vide ; y ranger les six services sous les trois familles. |
| 17 | F3 | design | Flèche d'un titre seule à la ligne (1024 réalisations, 390 accueil). |
| 18 | F3 | design | /services/interieur à 1440 : listes sur une moitié, deux cartes laissant un tiers vide. |
| 19 | F3 | contenu | « Extension » contre « Extensions et annexes » ; aucun chantier intérieur parmi les réalisations de l'accueil. |
| 20 | F3 | design | Mention d'accès à la profession et catégories des cartes en très petit gris. |
| 21 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md). |
| 22 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md). |
