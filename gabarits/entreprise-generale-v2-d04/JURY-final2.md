# Jury final 2 — entreprise-generale-v2-d04 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.6 < 7.2","6 F0/F1","7 F2 design/usabilité > 2"],"note_stricte":6.6,"notes":{"design":6.5,"usabilite":7,"creativite":6,"contenu":7},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.6 < 7.2 ; 6 F0/F1 ; 7 F2 design/usabilité > 2
- Notes : design 6.5, usabilité 7, créativité 6, contenu 7 (note stricte 6.6)
- Étalon : en dessous (gabarit design 7 / créativité 6.5 ; étalon 8 / 7) ; signature image fixe : tenue

## Corrections (dans l'ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | « samedi et dimanche fermé » (pied de toutes les pages, /devis/, /zone/) et « Fermé, ouvre lundi à 8 h » (suppose le jour férié fermé) : les données ne donnent que les horaires du lundi au vendredi (comportement du socle). |
| 2 | F0 | contenu | /entreprise/ : « quatre personnes en tout, qui font elles-mêmes les travaux » (entreprise.astro:46) ; l'absence de sous-traitance n'est pas dans les données. |
| 3 | F0 | contenu | Accueil : « Trois photos du même chantier, prises par l'équipe » (index.astro:54) ; l'auteur des photos est inconnu et les regroupements sont faits par ressemblance. |
| 4 | F0 | contenu | /realisations/ : méta-discours « Photos publiées par l'entreprise, certaines prises pendant le gros œuvre. Chaque chantier ouvre sa page, avec toutes ses vues et les travaux concernés. » |
| 5 | F2 | contenu | Grange : « Après » / « Le résultat » sur transformation-03, marquée en_cours (abords en terre). |
| 6 | F2 | contenu | Fiche grange : les mêmes trois textes apparaissent deux fois (« Avant, pendant, après » puis « Le chantier en trois temps »). |
| 7 | F2 | contenu | Fiche Terrasses et allées : des photos de lieux différents (actifs.json) sont racontées comme « Le chantier en deux temps ». |
| 8 | F2 | design | Séquence de la grange à 1024 et 1440 (accueil et fiche) : petite photo face à trois étapes presque vides, plus d'un écran de fond nu. |
| 9 | F3 | design | En-tête d'accueil posé sur le toit de la photo ; tête de /realisations/ sur une photo de gros œuvre. |
| 10 | F3 | contenu | Encart « TVA réduite en rénovation » non prévu au cahier (conditionnel, repris d'exemples.json). |
| 11 | F1 | creativite | planche-accueil-normal-pleine et planche-accueil-reduit-pleine : « Une grange, du début à la fin » occupe plusieurs écrans pour une petite photo et trois intertitres seuls, les inactifs en gris pâle, alors que c'est la meilleure preuve du client. Passer la photo à 55-60 % de la largeur, ajouter une ligne de texte par étape (elle existe sur la page du chantier) et réduire la hauteur de chaque pas. |
| 12 | F1 | contenu | planche-realisations-normal : le héros est une annexe sans menuiseries sur terre nue. Ouvrir sur un ouvrage fini (annexe bardée et terrasse, ou piscine). planche-services-renovation-normal : le héros montre la grange en friche ; montrer l'« après ». |
| 13 | F2 | design | planche-realisations-maison-brique-baie-cintree-normal (1440) : la photo de héros ne remplit pas la largeur et laisse de larges bandes brunes des deux côtés ; liserés bruns plus fins sur annexe-bois-terrasse et garage-et-piscine. Pleine largeur partout, ou cadre assumé avec la même marge sur toutes les pages. |
| 14 | F2 | design | Héros des pages chantiers/travaux incohérents (grande photo, simple bandeau brun, triptyque de vignettes illisibles). Fixer une règle : chaque page de chantier et de travaux ouvre sur une image lisible. |
| 15 | F2 | creativite | planche-services-construction-neuve-normal-epingles : la carte active change mais la photo reste la même aux cinq états, l'épinglage (17vh) se sent à peine. Faire changer la photo et sa légende avec le poste, ou retirer l'effet. |
| 16 | F2 | usabilite | planche-accueil-normal-epingles (768) : la rangée du bas se lit 06, 05, 04. Remettre l'ordre 04, 05, 06. |
| 17 | F2 | usabilite | services construction-neuve et exterieur : « En photos : Garage et piscine » en texte gris sans lien. En faire des liens vers les chantiers. |
| 18 | F2 | usabilite | À vérifier : « Services » dans la nav, le fil d'Ariane et le pied de page, mais aucune page /services/ mesurée. Vérifier la destination ; sinon créer la page. |
| 19 | F2 | contenu | terrasses-et-allees et abords-pierre-bleue : « Le résultat » recopie les légendes bout à bout avec des points-virgules. Écrire deux phrases : problème, solution, bénéfice. |
| 20 | F2 | contenu | « Qui suit le chantier ? » et les encadrés reviennent à l'identique sur des pages courtes. Remplacer par un fait propre au chantier (commune, durée, matériaux) à demander au client. |
| 21 | F2 | contenu | combles-amenages et services/interieur : photos très sombres, deux vues de combles en timbres. Éclaircir et recadrer, ou retirer les vues faibles et demander de meilleures photos. |
| 22 | F2 | design | /zone/ : des noms de zones et des listes de texte, aucun visuel. Ajouter une carte simple de la zone centrée sur Malonne. |
| 23 | F3 | design | Accueil (1440, 1024) : « Ce que l'équipe prend en main » laisse un grand vide sous la photo face aux six cartes. Agrandir la photo, la rendre collante ou passer les cartes sur deux colonnes. |
| 24 | F3 | technique | services construction-neuve et maison-brique (360, 390) : le fil d'Ariane passe à la ligne en commençant par « / ». |
| 25 | F3 | contenu | /zone/ et /devis/ : « Fermé, ouvre lundi à 8 h » à côté d'horaires du lundi au vendredi, sur une capture du 24/12. Si c'est le jour férié, le dire. |
