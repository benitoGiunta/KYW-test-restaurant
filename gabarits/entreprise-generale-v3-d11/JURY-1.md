# JURY-1 · entreprise-generale-v3-d11 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.55 < 7.2","8 F0/F1 (dont 1 des règles v3)","4 F2 design/usabilité > 2"],"note_stricte":6.55,"notes":{"design":6.5,"usabilite":7,"creativite":6,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : construction, rénovation et aménagements jusqu'au Brabant wallon.","services":"Construction neuve et gros œuvre, extensions et annexes, rénovation et transformations, toiture-isolation-façade, aménagements intérieurs, aménagements extérieurs.","contact":"0479 25 26 16, info@entreprise-depasse.be, bouton « Demander un devis » au bas du cartouche, « Contact » dans la navigation.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** — note stricte 6,55 < 7,2 ; 8 F0/F1 (dont 1 des règles v3) ; 4 F2 design/usabilité > 2.
- Notes : design 6,5 · usabilité 7 · créativité 6 · contenu 6,5. Étalon : en dessous (gabarit 7 / 6,5 contre 8 / 7,5).
- Grille : finition_pro en défaut, le reste ok. Signature en image fixe : tenue.

## Corrections (ordre du verdict)
| # | Niveau | Nature | Quoi |
| --- | --- | --- | --- |
| 1 | F1 | design | /realisations/combles-amenages/ : photo de tête renovation-01 floue (largeur_max 600) affichée à 1184 px. |
| 2 | F1 | contenu | /realisations/batiment-en-pierre/ : « En cours » au-dessus de « La grange avant travaux ». |
| 3 | F2 | design | /realisations/batiment-en-pierre/ : photo de tête transformation-03 (largeur_max 500) agrandie à 1184 px. |
| 4 | F2 | usabilite | Progression de phases en grille au lieu de Sequence.astro (R5), garage et piscine à rebours. |
| 5 | F2 | contenu | Accueil : « Inscrite et déclarée » en pavé administratif. |
| 6 | F3 | design | Survol des services en bleu nuit au lieu du filet intérieur violet. |
| 7 | F3 | usabilite | Ordre mobile 390 : h1, pied, Travaux, photo. |
| 8 | F3 | contenu | Longueurs sous le cahier (page-pauvre 15). |
| 9 | F3 | contenu | « Sur nos chantiers » montre d'autres services sans le dire. |
| 10 | F3 | design | Case gauche du panneau devis presque vide (1440, 1024). |
| 11 | F3 | design | annexe-08 et annexe-01 floues en galerie (391 px). |
| 12 | F3 | contenu | /contact/ : phrases copiées de l'accueil (notes du formulaire). |
| 13 | F0 | contenu | Étiquettes d'état fausses (grange avant travaux « En cours », combles bruts « Terminé ») : état « Avant », ordre avant / en cours / terminé. |
| 14 | F1 | design | Héros : gravats et blocs nus, image molle ; mettre un chantier fini et net. |
| 15 | F1 | usabilite | En-tête de l'accueil sans téléphone ni devis. |
| 16 | F1 | design | Vitrine des réalisations en tableau à vignettes minuscules : grandes cartes photo + filtres. |
| 17 | F1 | design | Aucune photo sur l'index des services ni dans le héros des fiches service. |
| 18 | F2 | design | Grilles larges à une ou deux cartes ; FAQ d'une question en colonne étroite. |
| 19 | F2 | usabilite | « Préparer l'e-mail de ma demande » n'envoie rien : copie du texte et repli téléphone. |
| 20 | F2 | contenu | Bloc « Échange / Devis / Chantier » identique partout, bouton dans la séquence. |
| 21 | F2 | contenu | Pages de chantier maigres : commune, année, durée, contrainte, solution. |
| 22 | F2 | creativite | Registre limité à l'accueil : le porter dans les réalisations (trois verbes, séquence avant / en cours / terminé). |
| 23 | F3 | design | Photos principales sombres (combles, bâtiment en pierre). |
| 24 | F3 | design | Colonne « Type » redondante avec « Service ». |
| 25 | F3 | design | BCE dans le héros. |
| 26 | F3 | usabilite | Menu 390 : téléphone en lien texte, en faire un bouton « Appeler ». |
| 27 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs). |

Preuves : `jury/p1/PREUVES.md`, carte : `jury/p1/CRITIQUE.md`, contrôle : `jury/p1/controle.json`.
