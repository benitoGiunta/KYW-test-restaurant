# Jury final 3 · entreprise-generale-v3-d14 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.8 < 7.2", "5 F0/F1 (dont 1 des règles v3)", "8 F2 design/usabilité > 2"], "note_stricte": 6.8, "notes": {"design": 6.5, "usabilite": 7, "creativite": 7, "contenu": 7}, "lecture_5s": {"que_fait": "Entreprise générale à Malonne : construction et travaux sur la maison.", "services": "Extensions et annexes ; construction neuve et gros œuvre ; rénovation et transformations ; toiture, isolation et façade ; aménagements extérieurs ; aménagements intérieurs.", "contact": "Téléphone 0479 25 26 16 et « Demander un devis », dans l'en-tête et sous le choix des services.", "effort": []}, "grille": {"services_visibles": "ok", "hierarchie": "ok", "interaction_utile": "ok", "pages_structurees": "ok", "finition_pro": "defaut", "segment_equilibre": "ok"}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 6.5, "creativite": 7}, "etalon": {"design": 7.5, "creativite": 6.5}}, "signature_image_fixe": "tenue"}
```

## Corrections (copie du verdict, ordre du workflow)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | Photos floues ou agrandies en grand (consigne « actifs flous jamais en grand format ») : renovation-01 (floue, fichier 600 px) affichée à 810 px sur la fiche combles à 1440 et 1366, garage-piscine-04 (fichier 600 px) à 810 px sur la fiche garage (colonne 2fr de vues--court), renovation-03 (floue, sombre) en tête de la fiche combles et sur le service intérieurs. Borner à largeur_max et remplacer les floues en grand. |
| 2 | F2 | design | Héros : « Voir :Extensions et annexes », espace manquante après les deux-points, dans les six états et à toutes les largeurs. |
| 3 | F2 | design | Fiches à 1440 : « Dans le même esprit » avec une seule carte étroite à gauche et bloc « J'ai … » (fiches et services) sur la moitié gauche, avec un grand vide à droite. |
| 4 | F2 | contenu | R11 : légendes qui décrivent l'image sur les fiches (« Deux ouvriers sur les fondations, bétonnière et tas de sable » ; « porte ouverte sur une salle de bain à double vasque, sol brut » à côté de « Parquet posé »). |
| 5 | F2 | contenu | Les pages /services/[id]/ n'ont pas le déroulé Échange, Devis, Chantier (Deroule.astro, appel sur Échange) prévu au cahier ; il n'est que sur /services/. |
| 6 | F2 | contenu | Récits écrits à la main (src/data/recit.ts) avec un usage absent des données : « devient un lieu à habiter » (grange), « devient une pièce de vie » (combles). |
| 7 | F3 | design | À 390, « J'ai » reste seul sur sa ligne pour la salle de bain et un vide est réservé sous les phrases courtes ; les trois états de la grange sont petits à 1024 (147 px) et 390 (114 px). |
| 8 | F3 | usabilite | Formulaire par e-mail (aucune réception simulée) : l'envoi réel reste à décider par la session mère. |
| 9 | F3 | usabilite | Filtre des réalisations à résultat unique : une carte seule à gauche. Au menu mobile, les six services viennent sous « Contact ». |
| 10 | F3 | contenu | Sous-titre « Devis gratuit, clair et détaillé. » absent ; « 25 ans de métier » contre la consigne « aucune ancienneté en années » ; toit en tuiles pour « toitures plates ». |
| 11 | F3 | technique | 7 WARN page-pauvre (index des réalisations à 107 mots, fiches et services entre 183 et 241 mots), limite des données. |
| 12 | F1 | technique | accueil-1366x768-haut.jpg et interaction-phrase-*.jpg : on lit « Voir :Extensions et annexes », l'espace après le deux-points manque à toutes les largeurs et dans les six états. Ajouter une espace avant le libellé variable. |
| 13 | F1 | design | services-toiture-facade-normal-pleine.jpg, services-exterieur-normal-pleine.jpg, realisations-garage-et-piscine-normal-pleine.jpg (768) : photos portrait étroites, calées à gauche, avec une large zone vide à droite. Les mettre pleine colonne avec un ratio recadré, ou les placer à côté des listes. |
| 14 | F1 | usabilite | envoi-formulaire.jpg : « Préparer ma demande de devis » n'envoie rien, le visiteur doit ouvrir sa messagerie puis envoyer. Envoyer réellement la demande, ou au moins annoncer l'envoi par e-mail avant la saisie. |
| 15 | F2 | creativite | fiches-grange-combles-1440.jpg : l'avant, l'isolation et le pignon du bâtiment en pierre, meilleure preuve du site, tiennent en trois vignettes dans le héros. Les montrer en grand dans une section propre, avec leurs légendes. |
| 16 | F2 | design | interaction-sequence-garage-1440-1366.jpg : à 50 % et 85 % de la course la photo reste sur « La dalle » ; « La maçonnerie » n'arrive que lorsque le bloc se détache (realisations-garage-et-piscine-normal.jpg 1440). Allonger la course collante et réduire le vide entre les étapes. |
| 17 | F2 | design | realisations-normal-pleine.jpg, realisations-combles-amenages-normal-pleine.jpg : photos sombres, voilées ou sous ciel gris (combles, terrasse, piscine). Corriger l'exposition, recadrer et choisir de meilleures vues principales. |
| 18 | F2 | design | accueil-normal-pleine.jpg (1440, 1024) : la carte « Qui vient chez vous » est à moitié vide ; les trois cartes Services ont des hauteurs inégales, sont détachées de leur photo et n'ont qu'une photo pour deux services. Ajuster la carte au texte et donner à chaque service son image. |
| 19 | F2 | usabilite | accueil-1366x768-haut.jpg : les six boutons de service changent la phrase et la photo mais ne mènent pas à la page ; le seul accès est le petit lien « Voir : ». En faire un bouton secondaire net avec flèche. |
| 20 | F2 | usabilite | interaction-filtre-realisations-1440.jpg : le vocabulaire diffère du héros (pas de « un mur à ouvrir », « une grange à rénover » à la place) et ce filtre ne donne qu'une fiche. Reprendre les six mêmes phrases que sur l'accueil. |
| 21 | F2 | contenu | services-renovation-normal-pleine.jpg et services-interieur-normal-pleine.jpg : FAQ générique et répétée (« Quels travaux réalisez-vous ? » sur une page de service) ; controle.json signale sept pages pauvres. Écrire des questions propres à chaque service (délais, permis, habiter pendant les travaux). |
| 22 | F2 | design | realisations-salle-de-bain-sous-toiture-normal-pleine.jpg (768, 390) : l'intertitre « Ce qui a été fait » colle au paragraphe précédent et s'éloigne de sa liste. Augmenter l'espace au-dessus et le réduire en dessous. |
| 23 | F3 | design | accueil-normal.jpg (768) : la rangée de choix des services est coupée par le bas de l'écran. Réduire la hauteur de la photo du héros. |
| 24 | F3 | contenu | services-exterieur-normal-pleine.jpg : « Nos chantiers : Malonne et environs… » figure comme un élément de la liste « Pour quels projets ». L'en sortir. |
| 25 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
