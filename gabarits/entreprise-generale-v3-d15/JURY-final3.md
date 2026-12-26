# Verdict du jury · entreprise-generale-v3-d15 · passe finale 3 (calculé par le workflow, 26/12/2026)

Verdict recopié tel que calculé par le workflow ; il n'est pas discuté ici. Preuves : `jury/final2/PREUVES.md`,
carte du critique : `jury/final2/CRITIQUE.md`.

- **Verdict : A_REVISER**
- Motifs : note stricte 6.7 < 7.2 ; 3 F0/F1 (dont 1 des règles v3) ; 6 F2 design/usabilité > 2
- Note stricte : 6.7 — design 6.5, usabilité 7, créativité 6.5, contenu 7
- Étalon : en dessous (gabarit design 6.5 / créativité 6.5 ; étalon design 8 / créativité 7)
- Signature (image fixe) : tenue

## Lecture en 5 s
- Que fait-elle : Entreprise générale à Malonne, du terrassement à la toiture (H1).
- Services : Construction neuve, extensions, rénovation, toiture et façade, aménagements intérieurs et extérieurs (phrase sous le H1, en texte courant).
- Contact : 0479 25 26 16 et « Demander un devis » dans l'en-tête, second bouton « Demander un devis » dans le héros.
- Effort : aucun.

## Grille
services_visibles ok · hierarchie ok · interaction_utile ok · pages_structurees ok · finition_pro **defaut** · segment_equilibre ok

## Corrections
| # | Niveau | Nature | Quoi |
| --- | --- | --- | --- |
| 1 | F0 | contenu | /realisations/ affirme « chaque fiche montre le chantier, du gros œuvre aux finitions », ce qui est faux : la fiche annexe bois ne montre qu'une photo finie, et les fiches combles et salle de bain n'ont aucune vue de gros œuvre. Retirer ou corriger la phrase (src/pages/realisations/index.astro). |
| 2 | F2 | contenu | Détails sans source : fiche annexe bois, « la sous-face et l'angle du bardage ont été fermés avant les finitions » (src/data/chantiers.ts) ; /services/renovation/, « Grange en cours de transformation en maison » (ni les données ni le sujet de la photo ne disent « en maison »). |
| 3 | F2 | contenu | Fiche annexe bois : plus aucune galerie (une seule photo, le cahier en demande une), et « Les détails qui comptent » redit « Le projet » en commençant par « Ce qui a été fait ». |
| 4 | F2 | design | Images agrandies au-delà du fichier servi. Héros d'accueil (sizes à 50vw dans un cadre portrait en cover) : x2,07 à 768, x1,71 à 390 en DPR 1, environ x3 sur un téléphone DPR 3. Vignettes « Dans le même service » en 576x432 servies en 480 px : x1,44 à x1,71. Séquences en mouvement réduit à 1440 : x1,57. |
| 5 | F2 | design | Têtes de fiche petites à 1440 et photo ou carte unique entourée de grands vides (combles aménagés : « En photos » et « Dans le même service » ; chantier unique de la page toiture et façade). |
| 6 | F3 | design | Photos des combles presque noires (tête de fiche, galerie, registre, page rénovation). |
| 7 | F3 | design | Panneau des services : environ 30 % d'aplat vide sous les photos à 1440x900 (bien plus à 1024x1366) ; section épinglée de 240 vh (WARN epinglage-trop-long). |
| 8 | F3 | design | Ouverture en deux photos au lieu d'une ; nom de l'entreprise sur deux lignes à 390. |
| 9 | F3 | contenu | /services/renovation/ liste « Combles aménagés » (aménagement intérieur) parmi « Des chantiers de ce service ». |
| 10 | F3 | usabilite | Formulaire en mailto (« il reste à l'envoyer ») : limite de maquette, sans réception simulée. |
| 11 | F3 | contenu | Trois pages sous le seuil de mots (WARN page-pauvre) : /realisations/ 122, annexe bois 244, terrasses et allées 243. |
| 12 | F1 | technique | interaction-panneau-1440.jpg, -1366.jpg, -1280.jpg (vue 5) et planche-accueil-normal-epingles.jpg (1024, vue 5) : au dernier service, les photos (à 1024 aussi le titre « Nos services ») passent sous l'en-tête. Libérer les deux colonnes en même temps et garder le dernier état entier. |
| 13 | F2 | design | interaction-panneau-*.jpg : le bas de l'écran reste vide (environ un quart à un tiers) et l'épinglage dure 240 vh (controle.json). Donner aux photos la hauteur disponible sous l'en-tête et raccourcir la course. |
| 14 | F2 | design | accueil-haut-1366x768.jpg : les deux photos du héros viennent du même chantier (garage et piscine), ciel gris, bétonnière et gravats ; la piscine suggère un pisciniste. Associer un ouvrage fini (maison à baie cintrée ou annexe bardée) à un chantier d'un autre type. |
| 15 | F2 | creativite | interaction-sequence-fiche-1440.jpg : la meilleure idée n'est pas sur l'accueil. Y porter une séquence fouilles, dalle, murs, fini, à la place des trois colonnes « Comment se passe le chantier ». |
| 16 | F2 | contenu | planche-accueil-normal-pleine.jpg : ni visage du fondateur, ni ancienneté, ni assurances, ni avis. Ajouter un bloc de confiance court (données marquées illustratives). |
| 17 | F2 | design | planche-realisations-combles-amenages-normal-pleine.jpg (« En photos », une petite photo sombre), planche-realisations-annexe-brique-foncee-reduit-pleine.jpg (« Aussi sur ce chantier » et « Dans le même service », une carte seule), planche-services-extensions-normal-pleine.jpg (deux cartes sur trois colonnes) : adapter la grille au nombre d'images et corriger l'exposition des combles. |
| 18 | F2 | contenu | planche-services-extensions-normal-pleine.jpg : « Annexes et garages. » est redit dans « Les travaux compris » ; « Votre projet, à la suite » ne veut rien dire et titre une zone d'intervention. Détailler la liste, intituler « Où nous travaillons », fondre les trois colonnes. |
| 19 | F2 | usabilite | menu-contact-envoi.jpg : après validation, le visiteur doit encore envoyer l'e-mail depuis sa messagerie. Envoyer directement depuis le site. |
| 20 | F3 | usabilite | planche-realisations-normal-pleine.jpg (390, 360) : sept filtres empilés repoussent la première photo. Les mettre sur une rangée défilante. |
| 21 | F3 | design | planche-accueil-normal.jpg (390, 360) : le nom passe sur deux lignes dans l'en-tête et il n'y a aucun signe de marque. Composer un logotype court. |
| 22 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
