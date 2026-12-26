# JURY-2 · entreprise-generale-v3-d11 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.2 < 7.2", "5 F0/F1 (dont 1 des règles v3)", "9 F2 design/usabilité > 2"], "note_stricte": 6.2, "notes": {"design": 6, "usabilite": 6.5, "creativite": 6, "contenu": 6.5}, "lecture_5s": {"que_fait": "Entreprise générale à Malonne : construction, rénovation et aménagements, de Malonne au Brabant wallon.", "services": "Construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade ; aménagements intérieurs ; aménagements extérieurs.", "contact": "0479 25 26 16, info@entreprise-depasse.be, bouton « Demander un devis ».", "effort": []}, "grille": {"services_visibles": "ok", "hierarchie": "defaut", "interaction_utile": "ok", "pages_structurees": "ok", "finition_pro": "defaut", "segment_equilibre": "ok"}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 7, "creativite": 6.5}, "etalon": {"design": 8, "creativite": 8}}, "signature_image_fixe": "tenue"}
```

- Verdict : **A_REVISER** — note stricte 6,2 < 7,2 ; 5 F0/F1 (dont 1 des règles v3) ; 9 F2 design/usabilité > 2.
- Notes : design 6 · usabilité 6,5 · créativité 6 · contenu 6,5. Étalon : en dessous (gabarit 7 / 6,5 contre 8 / 8).
- Grille : hierarchie et finition_pro en défaut, le reste ok. Signature en image fixe : tenue.

## Corrections (ordre du verdict)
| # | Niveau | Nature | Quoi |
| --- | --- | --- | --- |
| 1 | F1 | contenu | Étape « Devis » des six fiches service : « à relire avec vous avant de signer » (src/data/fiches.ts, ligne 111). La relecture et la signature ne figurent pas dans les données. Remplacer par « Un chiffrage clair et détaillé, poste par poste. » |
| 2 | F2 | design | Photo d'ouverture de l'accueil visiblement molle : annexe-05 est servie en 480 px (sizes 420px) dans un cadre portrait en cover, soit 1,6 fois agrandie, alors que la source permet 1400 px. Même cause sur les photos de tête des fiches service (1,35 à 1,8 fois) et les cadres des étapes de chantier (jusqu'à 1,66). Corriger sizes ou la largeur servie. |
| 3 | F2 | usabilite | /services/ à 390 et 360 : le mot « transformations » est coupé et la colonne de texte est écrasée par la vignette. Réduire la vignette ou la placer au-dessus du nom. |
| 4 | F2 | design | R2 : au premier écran de l'accueil (1440 et 1366), « Demander un devis » et le téléphone apparaissent deux fois (en-tête et pied du panneau). Le cahier l'interdit, mais le jury de la passe 1 avait demandé cet en-tête. Ne l'afficher qu'après défilement au-delà du panneau satisfait les deux. |
| 5 | F3 | usabilite | Le registre des réalisations est en cartes à filtres, pas en tableau à colonnes nommées comme le demande le cahier (arbitrage du jury de la passe 1). Le tri par service et le filtre fonctionnent. |
| 6 | F3 | design | Galeries « En images » et « Autres vues » en vignettes inégales et flottantes. La vignette « Aménagements intérieurs » de /services/ (un chambranle) est illisible. |
| 7 | F3 | design | Numéro BCE absent de la case bleu nuit et photo d'ouverture différente d'annexe-07, contre le cahier (arbitrages du jury de la passe 1). |
| 8 | F3 | contenu | Pages sous la longueur prévue au cahier (12 WARN page-pauvre, données null). Quelques légendes décrivent la photo (R11). La phrase « Certains de ces chantiers sont rangés sous un autre service » explique le classement du site. Phrases copiées de l'accueil sur /contact/ (notes du formulaire du socle). |
| 9 | F0 | usabilite | services-normal-pleine.jpg et services-normal.jpg (390, 360) : « Rénovation et transformation / s » et « transformati / ons » sont coupés au milieu du mot, et la colonne de texte est étranglée à côté de la vignette. Sous 600 px, empiler la vignette puis le titre et la description en pleine largeur, et interdire la coupure arbitraire. |
| 10 | F1 | design | accueil-1366x768.jpg : une seule photo, d'environ 395 px et molle ; le premier écran est un tableau de texte. Fournir une source nette, agrandir l'image et montrer un deuxième type de travaux. |
| 11 | F1 | usabilite | envoi-390-accueil.jpg et envoi-390-contact.jpg : après validation, le visiteur doit encore envoyer l'e-mail depuis sa propre messagerie. Envoyer réellement la demande et confirmer la réception. |
| 12 | F2 | contenu | realisations-maison-brique-baie-cintree, -batiment-en-pierre et -garage-et-piscine (normal-pleine) : « étape par étape » montre en partie des vues sans chronologie, presque toutes « En cours », y compris une façade finie. Libeller Avant, Pendant, Après, et titrer « En images » quand ce n'est pas une suite. |
| 13 | F2 | design | realisations-annexe-bois-terrasse (« En images » : un seul recadrage du héros dans une bande vide), -combles-amenages et -garage-et-piscine (vignettes de tailles inégales) : grille à ratio unique, et supprimer la section si elle ne montre rien de neuf. |
| 14 | F2 | contenu | services-*-normal-pleine.jpg : « Les étapes » sont quasi identiques partout, « Chantier » recopie la liste « Comprend », et « Avant de commencer » aligne des cartons sans intertitre. Écrire par service, titrer chaque carton et retirer la redite. |
| 15 | F2 | contenu | realisations-garage-et-piscine et -combles-amenages : « Ce chantier relève de notre service… » puis « Le service… comprend aussi » alourdissent « Les travaux ». Garder un seul lien vers le service. |
| 16 | F2 | contenu | services-renovation (« rangés sous un autre service », « La demande s'ouvre sur… ») et 404 (« registre ») : texte de coulisses. Réécrire pour le client. |
| 17 | F2 | design | services-normal-pleine.jpg, services-interieur et services-extensions : la vignette intérieure est illisible (porte de douche à bandes blanches) et les extensions sont illustrées par une ossature en chantier. Choisir des ouvrages finis et bien cadrés. |
| 18 | F2 | design | interaction-sequence-garage-33-1366x768.jpg : la photo change de taille d'une étape à l'autre, il y a beaucoup de vide et l'étape active n'est marquée que par un filet. Cadre à ratio fixe, étapes plus courtes, titre actif accentué. |
| 19 | F2 | design | accueil-1366x768.jpg : « Demander un devis » et le téléphone sont en double, et le libellé « Travaux » est superflu. Un appel primaire et un secondaire dans le héros. |
| 20 | F2 | usabilite | realisations-normal-pleine.jpg (390) : neuf boutons de filtre occupent le premier écran avant toute photo ; interaction-filtre-renover : une carte seule dans un grand vide. Replier la ligne « Service », afficher les compteurs par filtre et compléter avec les chantiers liés. |
| 21 | F2 | contenu | accueil-normal-pleine.jpg : « Inscrite et déclarée » se lit comme un extrait BCE. Résumer en preuves utiles au client (ancienneté, assurances, présence du patron), à partir de données vérifiées, et renvoyer les numéros au pied de page. |
| 22 | F3 | design | realisations-combles-amenages et -batiment-en-pierre (768) : héros en portrait avec des bandes latérales beiges. Recadrer en pleine largeur. |
| 23 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 24 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |
