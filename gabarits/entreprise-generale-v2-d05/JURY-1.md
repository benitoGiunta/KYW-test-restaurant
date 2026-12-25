# Jury 1 — entreprise-generale-v2-d05 (verdict calculé par le workflow, recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.4 < 7.2","9 F0/F1","8 F2 design/usabilité > 2"],"note_stricte":6.4,"notes":{"design":6,"usabilite":7,"creativite":6.5,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"partielle"}
```

Verdict : **A_REVISER** — note stricte 6,4 < 7,2 ; 9 F0/F1 ; 8 F2 design/usabilité (> 2).
Notes : design 6 · usabilité 7 · créativité 6,5 · contenu 6. Étalon : en dessous (gabarit 6,5 / 7 ; étalon 8 / 7).
Signature en image fixe : partielle.

## Corrections (ordre du verdict)

1. F1 design — Accueil : annexe-05 (~960 px visibles à 1440, image de 1296 px) et neuf-01 (1200 px) en grand dans le carrousel, alors que la consigne les limite à des vignettes de 320 px au plus.
2. F1 contenu — Accueil : le sous-titre annonce « Une annexe en brique », mais la tuile Brique montre un volume de construction neuve (exterieur-08, chantier sans fiche) légendé « Construction neuve et gros œuvre ». Accorder texte et photo.
3. F1 contenu — Photos sans légende ni statut : en-têtes de groupe de /realisations/ (annexe-03, transformation-02, annexe-05, sanitaire-06) et 4 vignettes de /entreprise/, dont des chantiers en cours non signalés.
4. F1 technique — /realisations/ à 1440 : sanitaire-06 à 721 px dans l'en-tête Carrelage, au-dessus du plafond de 640 px.
5. F2 design — Signature : au milieu de la transition, fondu où la photo reste petite et où le h1 et « Pierre bleue » se superposent, au lieu de la tuile occupant deux tiers de l'écran. États 0 et 100 % tenus.
6. F2 design — Fiches et services : hiérarchie typographique confuse (listes et phrases en grands serifs, textes centrés, titres incohérents, mot de matière collé au début d'un paragraphe).
7. F3 contenu — Mention de TVA réduite (exemples.json, conditionnelle, sans taux) alors que la consigne exclut toute aide fiscale.
8. F3 design — Tuile Pierre bleue sans cadre visible ; à 390, photo recadrée en bande étroite dans une tuile très haute.
9. F3 design — Fiche à 390 : fil d'Ariane serré contre le mot de matière.
10. F3 contenu — Tuile Brique : un ouvrier de dos visible (silhouettes exclues).
11. F3 technique — WARN : images surdimensionnées sur /realisations/combles-amenages/ ; 3 phrases du formulaire reprises de l'accueil sur /devis/.
12. F0 contenu — Tuile « Bois » : gros plan d'une porte à chevrons légendé « Annexe bardée de bois et terrasse ». Photo du bardage ou légende corrigée.
13. F1 contenu — « Aménagements extérieurs » étiqueté « Bois » ; « Garage et piscine » sous « Carrelage » ; grange en moellons sous « Pierre bleue ». Reclasser selon la matière visible, ou plusieurs matières / catégorie neutre.
14. F1 design — /realisations/ : grande photo d'en-tête répétée dans la première carte, liste des noms avant retitrage. Supprimer ou fusionner sans doublon.
15. F1 design — L'idée « matière » reste faite d'aplats et petites vignettes, H1 modeste, titres timides. Gros plans de texture pleine largeur, échelle typographique plus grande, tuiles égales ou hiérarchie assumée.
16. F1 contenu — Fiches réduites à une phrase + générique. Par chantier : demande, travaux, matières, état ; retirer le générique ; avant/après en tête.
17. F2 design — Intertitres collés, longs paragraphes centrés, intertitres en ligne lus comme doublons. Espacer, aligner à gauche, vrais intertitres.
18. F2 contenu — Bloc « Enregistré à la BCE » avec codes d'activité : une ligne discrète sur /entreprise/, ôté des services.
19. F2 contenu — /entreprise/ : aucune image avant le bas, équipe en trois lignes, fiche administrative en tête. Ouvrir sur une photo de chantier.
20. F2 design — /realisations/ : photos portrait centrées plus étroites, grille trouée. Ratio de carte unique, grille complète.
21. F2 usabilité — Accueil 390/360 : le recadrage de la tuile Pierre bleue met la porte en bois au premier plan. Cadrer sur les marches.
22. F2 usabilité — Listes révélées au défilement laissent de grands vides : contenu visible par défaut, animation à l'entrée seulement.
23. F2 design — Fiches 390/360 : la matière en italique touche le fil d'Ariane.
24. F2 usabilité — Fiches : liens précédent/suivant entre photo et description ; les déplacer en fin de page.
25. F2 contenu — /zone/ pauvre (214 mots), cases 01-04 sans ordre, aucune carte : carte simple et chantiers par commune.
26. F3 design — « Les autres travaux » : carte fondue dans le fond ; filet ou ton, vignette.
27. F3 design — 404 : trois pastilles pour quatre matières.
28. F3 technique — /realisations/combles-amenages/ : images 648 px pour 200 px affichés ; largeur plus petite au srcset.

Preuves et carte du critique : `jury/p1/PREUVES.md`, `jury/p1/CRITIQUE.md`, `jury/p1/controle.json`.
