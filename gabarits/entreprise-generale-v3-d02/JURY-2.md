# Jury passe 2 — entreprise-generale-v3-d02 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","7 F0/F1 (dont 2 des règles v3)","10 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : maisons, annexes et abords (gros œuvre, transformations, aménagements).","services":"Construction neuve et gros œuvre, Rénovation et transformations, Aménagements intérieurs, Extensions et annexes, Toiture, isolation et façade, Aménagements extérieurs. À 1366×768, trois seulement sont entiers, les autres sont coupés sous la ligne.","contact":"Bouton « Demander un devis » (en-tête et héros) et téléphone 0479 25 26 16 en en-tête.","effort":["services"]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** — note stricte 6,65 (< 7,2) ; 7 F0/F1 (dont 2 des règles v3) ; 10 F2 design/usabilité (> 2).
Notes : design 6,5 · usabilité 7 · créativité 6,5 · contenu 6,5. Étalon : en dessous (gabarit 7 / 6,5 contre 8 / 7,5).
Grille : hiérarchie et finition pro en défaut ; le reste ok. Signature image fixe : tenue.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Tour de fin de chantier affiché comme engagement (fiches annexe-bois-terrasse, combles-amenages ; services intérieur, extérieur) alors que a-demander-au-client.md l.85 l'interdit sans réponse. À retirer. |
| 2 | F0 | contenu | Rénovation, mur porteur : « Sa faisabilité se vérifie sur le bâtiment avant le devis » (visite avant devis non publiée). À retirer. |
| 3 | F3 | technique | Cinq photos agrandies à 1440 (annexe-01, annexe-08, renovation-01, sanitaire-04, sanitaire-08) : revoir `sizes`. |
| 4 | F3 | design | /realisations/ : libellés du filtre sur deux lignes collés au soulignement actif. |
| 5 | F3 | design | Accueil, séquence garage et piscine : moitié basse vide sous la photo collante. |
| 6 | F3 | design | 390×844 : h1 sur six lignes ; résumé du premier service sous la ligne. |
| 7 | F3 | creativite | /realisations/ : la bordure d'aplat de catégorie autour de la grille filtrée n'est pas tenue. |
| 8 | F1 | design | Héros 1366×768 : trois photos de chantiers bruts ; montrer des ouvrages finis. |
| 9 | F1 | technique | Filtre /realisations/ : libellés écrasés, barre qui coupe « gros œuvre », puce orpheline à 1024. Hauteur auto, ~12 px de marge, texte centré. |
| 10 | F1 | usabilite | 1366×768 : trois services sur six entiers ; réduire photos et H1 pour tenir les six titres. |
| 11 | F2 | design | Troisième cadre et carré « Aménager » turquoise sur turquoise ; supprimer les carrés. |
| 12 | F2 | design | Séquence dans une colonne étroite à gauche à 1024/768 : photo et texte côte à côte ou grille pleine largeur. |
| 13 | F2 | design | Photo collée de la séquence trop petite, bas vide : ~60 % de largeur, 65vh, centrée. |
| 14 | F2 | design | « La sous-pente » en timbre-poste ; héros combles et bâtiment en pierre rétrécis à 768. |
| 15 | F2 | design | 390/360 : trois vignettes de héros illisibles ; une photo par famille au-dessus de son groupe. |
| 16 | F2 | usabilite | 390 : six boutons de filtre empilés ; rangée de puces défilante. |
| 17 | F2 | usabilite | « Demander un devis » dans la colonne « Échange » ; le placer sous les trois étapes. |
| 18 | F2 | design | Deux « Demander un devis » au premier écran ; bouton d'en-tête en contour tant que celui du héros est visible ; titres de service un cran plus bas. |
| 19 | F2 | contenu | Descriptions de services en mots-clés à points médians : une phrase par service. |
| 20 | F2 | contenu | « Ce chantier relève du service… Voici les postes » ; « Il appartient à la famille… », « Pour quels projets » : simple lien et texte propre. |
| 21 | F2 | usabilite | Formulaire qui ne fait que préparer un e-mail ; envoi réel ; bandeau de titre réduit à 900 px. |
| 22 | F3 | contenu | Héros toiture-façade : gros plan de sous-face ; façade bardée ou toiture entière. |
| 23 | F3 | design | Cartes de réalisations décalées ; une seule carte « chantiers voisins ». |
| 24 | F3 | creativite | Signature emboîtement : deux colonnes vides au départ, cadres gigognes muets. |
| 25 | F1 | usabilite | R12 lecture en 5 s : services pas lisibles sans effort au premier écran. |
| 26 | F1 | design | R8 finition amateur : un seul fond, pas de relief, sections indistinctes, schémas naïfs. |
| 27 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran. |

Preuves : `jury/p2/PREUVES.md`, carte du critique : `jury/p2/CRITIQUE.md`.
