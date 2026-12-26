# Jury final 2 · entreprise-generale-v3-d14 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.8 < 7.2", "3 F0/F1 (dont 1 des règles v3)", "8 F2 design/usabilité > 2"], "note_stricte": 6.8, "notes": {"design": 6.5, "usabilite": 7, "creativite": 7, "contenu": 7}, "lecture_5s": {"que_fait": "Entreprise générale à Malonne : travaux de construction et de rénovation.", "services": "Extensions et annexes ; construction neuve et gros œuvre ; rénovation et transformations ; toiture, isolation et façade ; aménagements extérieurs ; aménagements intérieurs.", "contact": "Téléphone 0479 25 26 16 en tête de page, « Demander un devis » en tête de page et dans le premier écran.", "effort": []}, "grille": {"services_visibles": "ok", "hierarchie": "ok", "interaction_utile": "ok", "pages_structurees": "ok", "finition_pro": "defaut", "segment_equilibre": "ok"}, "etalon": {"lecture": "proche", "gabarit": {"design": 7, "creativite": 7}, "etalon": {"design": 7.5, "creativite": 6.5}}, "signature_image_fixe": "tenue"}
```

## Corrections (copie du verdict, ordre du workflow)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | design | Fiches réalisation courtes (combles, grange, « Aussi sur ce chantier » du garage) : une photo ou une carte seule, ou deux petites photos, calées à gauche avec un grand vide à droite à 1440 et 1024. |
| 2 | F2 | design | Accueil à 390 et 360 : le téléphone du bloc devis (46/43 px) dépasse le h1 (43/40 px), contre la consigne « le h1 est le plus grand texte de la page ». Premier écran conforme ; classé F2 et non F1 car l'écart est d'environ 3 px, en bas de page. |
| 3 | F3 | usabilite | Formulaire par e-mail (« Préparer ma demande », « Copier ma demande ») : limite de maquette ; l'envoi réel reste une décision de la session mère (défaut commun n° 4). |
| 4 | F3 | contenu | Sous-titre du cahier « Devis gratuit, clair et détaillé. » absent du premier écran (écart déjà assumé). |
| 5 | F3 | contenu | « 25 ans de métier » (donnée experience_annees, validée par la revue) contredit la consigne du cahier « aucune ancienneté en années ». |
| 6 | F3 | contenu | Conseils « J'ai … » écrits en dur (src/data/recit.ts) : « c'est là que le drainage se prévoit », alors que seul l'égouttage est déclaré. |
| 7 | F3 | contenu | Service « Toiture, isolation et façade » : photo d'un toit en tuiles pour des « toitures plates » (photo à demander au client). |
| 8 | F3 | design | À 390, « J'ai » reste seul sur la première ligne pour la salle de bain ; à 1440 et 1366, vide réservé sous « un mur à ouvrir ». |
| 9 | F3 | usabilite | Filtre des réalisations à résultat unique : une carte seule à gauche. À 360×740, « Demander un devis » dépasse la fenêtre de 1 px. |
| 10 | F3 | technique | 8 WARN page-pauvre (index réalisations à 107 mots ; 3 fiches et 4 services entre 183 et 245 mots), limite des données. |
| 11 | F1 | design | accueil-1366x768-haut.jpg contre interaction-phrase-390-six-choix.jpg : le recadrage portrait du héros sur bureau coupe l'annexe et la maison. Passer en paysage (4/3), agrandir l'image (moitié de la largeur), vérifier les six photos et préférer un ouvrage fini à la coque sans menuiseries pour le premier état. |
| 12 | F1 | usabilite | interaction-phrase-1440x900-six-choix.jpg : les six cases ressemblent à des entrées de service mais changent seulement le héros ; le seul accès est la légende sous la photo. Ajouter à côté du devis un lien explicite qui suit le choix (« Voir : Toiture, isolation et façade ») et retirer le défilement automatique avec son bouton Pause. |
| 13 | F2 | design | services-normal-pleine.jpg, services-exterieur-normal-pleine.jpg, realisations-maison-brique-baie-cintree-normal-pleine.jpg à 768 : images à environ 60 % de la largeur, calées à gauche, avec un grand vide à droite. Les mettre en pleine colonne. |
| 14 | F2 | design | fiches-grange-combles-1440-1024.jpg et interaction-filtre-realisations-1440.jpg : une ou deux images laissent les deux tiers de la largeur vides. Prévoir une composition à 1 et 2 éléments (grande image, texte et lien à côté). |
| 15 | F2 | creativite | fiches-grange-combles-1440-1024.jpg : la grange a un avant, un pendant et un après, dispersés. En faire une comparaison avant/pendant/après en tête de fiche et sur l'accueil, comme moment fort qui manque. |
| 16 | F2 | usabilite | accueil-1366x768-haut.jpg et fiches-grange-combles-1440-1024.jpg : les phrases « J'ai … » roses et soulignées imitent des liens alors que le soulignement désigne les liens ailleurs ; à l'inverse, accueil-normal-pleine.jpg montre des noms de service sans aucun signe de lien. Distinguer les deux. |
| 17 | F2 | usabilite | envoi-contact-1440.jpg : après le formulaire rien n'est parti, il faut ouvrir sa messagerie ou copier la demande. Brancher un envoi réel avant la mise en ligne. |
| 18 | F2 | contenu | fiches-grange-combles-1440-1024.jpg : le bloc « Le service « … » comprend : …; …; … » est une concaténation mécanique. Le rédiger ou le remplacer par un lien vers le service. |
| 19 | F2 | contenu | controle.json (8 pages pauvres) et fiches : ajouter commune, durée, contrainte rencontrée et résultat, plus un avis client s'il est vérifiable. |
| 20 | F2 | contenu | accueil-normal-pleine.jpg, section « Qui vient chez vous » : aucun visage (ouvriers de dos) et la zone d'intervention en gros gras écrase la présentation. Montrer Eric Depasse et alléger ce paragraphe. |
| 21 | F2 | usabilite | interaction-sequence-garage-1440-1366.jpg : l'étape active n'est marquée que par un filet d'un pixel. Atténuer les étapes inactives et renforcer le repère. |
| 22 | F2 | usabilite | menu-ouvert-390.jpg : trois liens et un grand vide. Y lister les six services. |
| 23 | F3 | design | realisations-normal.jpg : la carte piscine montre surtout du ciel et une haie, la photo des combles est sombre. Recadrer et éclaircir. |
| 24 | F3 | design | realisations-maison-brique-baie-cintree-normal-pleine.jpg à 390 : grand écart entre « Ce qui a été fait » et sa liste, titres mal rattachés à leur contenu. Resserrer. |
| 25 | F3 | contenu | services-renovation-toiture-fiche-garage.jpg : « J'ai une dalle à couler » conclut une fiche piscine et garage ; les questions et la zone d'intervention se répètent d'une page à l'autre. Adapter par page. |
| 26 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
