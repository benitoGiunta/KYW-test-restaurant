# Jury 2 · consultants-gestion-d05 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.65 < 7.2", "5 F0/F1", "6 F2 design/usabilité > 2"], "note_stricte": 6.65, "notes": {"design": 6.5, "usabilite": 7, "creativite": 6.5, "contenu": 6.5}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 7, "creativite": 6.5}, "etalon": {"design": 8, "creativite": 7}}, "signature_image_fixe": "tenue"}
```

- Verdict : **A_REVISER** — note stricte 6.65 < 7.2 ; 5 F0/F1 ; 6 F2 design/usabilité > 2.
- Notes : design 6.5, usabilité 7, créativité 6.5, contenu 6.5. Étalon : en dessous (gabarit design 7 / créativité 6.5 ; étalon 8 / 7). Signature en image fixe : tenue.

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F3 | design | /cabinet/david-franeau, remy-templier et maxime-claes à 1440 : sous le portrait, une demi-largeur reste vide pendant toute la suite de la biographie. |
| 2 | F3 | design | Accueil à 390 et 360 : le h1 tombe sur cinq lignes courtes (« cession » seul sur sa ligne) et repousse les portraits. |
| 3 | F3 | design | Bloc « Le cabinet en détail » des fiches à 390 et 360 : un séparateur « · » reste orphelin en bout de ligne. |
| 4 | F3 | usabilite | Fiches d'expertise : au survol, les colonnes changent de largeur et le texte se recompose pendant la lecture (reporting à 1440 : 808/568 puis 652/724 px). |
| 5 | F3 | contenu | Fiches reporting, montage financier et conseil stratégique : presque aucun contenu propre ; la colonne « Dans la même famille » (résumés des autres services) domine. Les 11 WARN page-pauvre (5 fiches, 6 pages de personne) viennent d'un choix assumé, faute de données. |
| 6 | F1 | design | planche-etudes-de-cas-normal-pleine.png (1440, 1024) : le cas Fidusud ouvert étire la première colonne et laisse deux colonnes blanches sur tout un écran. Faire occuper toute la largeur au cas ouvert (situation, rôle, issue côte à côte), les autres cas en dessous. |
| 7 | F1 | design | planche-expertises-cession-normal-pleine.png et -normal.png, planche-expertises-levee-de-fonds-normal-pleine.png (1440, 1024) : trois colonnes très inégales, la gauche n'a qu'un titre et un bouton, le milieu s'arrête au tiers, la droite court seule. Sortir « Ce que cela a donné » en bande pleine largeur et placer « Dans la même famille » en bas. |
| 8 | F1 | contenu | planche-expertises-reporting-, -conseil-financier-strategique-, -evaluation- et -transmission-familiale-normal-pleine.png : pages minces (175 à 255 mots pour celles signalées par controle.json), un paragraphe repris de l'index sur reporting et conseil financier, puis des listes de liens. Ajouter quand faire appel, les livrables, la durée, l'associé référent avec son portrait et un exemple. |
| 9 | F1 | contenu | planche-expertises-cession-normal-pleine.png et -levee-de-fonds-normal-pleine.png : « Closing a eu le plaisir / est ravi / est fier d'accompagner » remplace le récit. Donner à chaque cas le problème, ce que le cabinet a fait et le résultat, en trois lignes. |
| 10 | F1 | design | planche-accueil-normal-pleine.png, section « Qui vous allez rencontrer » : les trois noms reviennent sans photo, en trois pavés de diplômes. Fondre la section dans les portraits d'ouverture : une phrase par associé sur ce qu'il prend en main, puis « Lire le parcours ». |
| 11 | F2 | creativite | planche-etudes-de-cas-normal-pleine.png, planche-expertises-normal-pleine.png : l'idée des personnes s'arrête à une bande de portraits sans titre posée avant le pied de page. Signer chaque cas et chaque expertise de l'associé concerné, et retirer les bandes génériques. |
| 12 | F2 | contenu | planche-accueil-normal-pleine.png (encadré des 23 transactions), planche-etudes-de-cas-normal.png : « chiffre déclaré par le cabinet » se lit comme une réserve contre soi-même, et 23 transactions voisine 28 opérations sans explication claire. Afficher le chiffre en grand, la source en petite note, et dire la période de chacun. |
| 13 | F2 | design | planche-accueil-normal.png (390, 360) : le titre casse en cinq lignes avec « cession » seul. Réduire le corps mobile et équilibrer en trois ou quatre lignes. |
| 14 | F2 | usabilite | planche-accueil-normal.png (1440) : les noms et portraits d'ouverture ne montrent aucun signe de clic. Rendre chaque colonne cliquable, nom souligné, avec survol et focus propres. |
| 15 | F2 | usabilite | planche-contact-normal.png : la bande de portraits repousse le formulaire sous le pli (à 390, le premier champ arrive en bas d'écran). Mettre le formulaire en tête, les associés à côté ou en petit. |
| 16 | F2 | design | planche-cabinet-baptiste-de-roo-normal-pleine.png, planche-cabinet-thierry-dehout-normal.png (1440, 768) : largeur des portraits différente d'une fiche à l'autre, avec un trou dans la colonne. Imposer un même cadre et un même ratio qui remplit la colonne. |
| 17 | F2 | design | planche-expertises-reporting-normal-pleine.png et autres pages d'expertise (390, 360), bloc « Le cabinet en détail » : points séparateurs orphelins en fin de ligne et au bord droit. Empiler les liens sans séparateurs au mobile. |
| 18 | F2 | contenu | planche-cabinet-normal-pleine.png : « professionnels expérimentés et attentifs à vos besoins », « Ensemble, nous bouclons votre projet ! » et la liste « reconnue pour » en minuscules sont génériques. Remplacer par des faits : secteurs, tailles de dossiers, relais en Flandre. |
| 19 | F2 | contenu | planche-cabinet-baptiste-de-roo-normal-pleine.png : sur les fiches courtes (237 à 335 mots), les sept bureaux et les liens communs pèsent plus que la personne. Ajouter ses dossiers et son rôle, réduire les bureaux à une ligne. |
| 20 | F2 | contenu | planche-proposition-normal-pleine.png : le seul visage proposé est le fondateur « expert externe », alors que le site met en avant trois associés. Montrer qui lit la demande. |
| 21 | F2 | usabilite | planche-expertises-cession-normal-pleine.png (390, 360) : les cas puis quinze lignes de registre font une page interminable. Montrer cinq lignes et replier le reste. |
| 22 | F3 | design | planche-accueil-normal-pleine.png (1024, 1440) : « Le reste de l'équipe » laisse deux portraits orphelins à 1024, et les trois personnes sans lien ni filet vert semblent oubliées. Grille de quatre et traitement identique, ou mention explicite. |
| 23 | F3 | technique | planche-expertises-cession-normal-pleine.png et -levee-de-fonds-normal-pleine.png (1440, 1024) : le logo KYW manque après « Réalisé par » sur la page entière (probable chargement différé, à vérifier). Charger ce logo sans différé. |
| 24 | F3 | contenu | planches accueil et études de cas : « Demandez un entretien individuel » et « Demander un entretien » alternent comme titres, « linkedin » est sans majuscules. Harmoniser. |
| 25 | F3 | creativite | planche-404-normal.png : page correcte mais sans visage, alors que son texte parle de l'équipe. Y placer les trois portraits. |
