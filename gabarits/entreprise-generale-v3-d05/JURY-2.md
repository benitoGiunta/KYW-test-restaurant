# Jury 2 · entreprise-generale-v3-d05 (verdict calculé par le workflow)

- Verdict : **A_REVISER**
- Motifs : note stricte 6.8 < 7.2 ; 2 F0/F1 (dont 1 des règles v3) ; 6 F2 design/usabilité > 2
- Note stricte : 6.8 — design 6.5 · usabilité 7.5 · créativité 6.5 · contenu 6.5
- Lecture 5 s : que fait = Construire et rénover à Malonne, entreprise générale. ; services = Gros œuvre, extensions, transformations et aménagements (sous-titre du héros). ; contact = 0479 25 26 16 dans l'en-tête et « Demander un devis » (en-tête et héros). ; effort : aucun.
- Grille : services_visibles ok · hierarchie ok · interaction_utile ok · pages_structurees ok · finition_pro défaut · segment_equilibre ok.
- Étalon : lecture « en_dessous » (gabarit design 6.5 / créativité 5.5 ; étalon 8 / 7). Signature image fixe : tenue.
- Preuves : jury/p2/PREUVES.md, carte : jury/p2/CRITIQUE.md, mesures : jury/p2/controle.json.

## Verdict brut (JSON du workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.8 < 7.2", "2 F0/F1 (dont 1 des règles v3)", "6 F2 design/usabilité > 2"], "note_stricte": 6.8, "notes": {"design": 6.5, "usabilite": 7.5, "creativite": 6.5, "contenu": 6.5}, "lecture_5s": {"que_fait": "Construire et rénover à Malonne, entreprise générale.", "services": "Gros œuvre, extensions, transformations et aménagements (sous-titre du héros).", "contact": "0479 25 26 16 dans l'en-tête et « Demander un devis » (en-tête et héros).", "effort": []}, "grille": {"services_visibles": "ok", "hierarchie": "ok", "interaction_utile": "ok", "pages_structurees": "ok", "finition_pro": "defaut", "segment_equilibre": "ok"}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 6.5, "creativite": 5.5}, "etalon": {"design": 8, "creativite": 7}}, "signature_image_fixe": "tenue"}
```

## Corrections (26)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | contenu | Fiches réalisation : la ligne sous le titre est une légende qui décrit les matières visibles (« La brique rouge-brun des façades... », « Le bois du meuble vasque, posé contre le carrelage foncé ») : écart à R11. La supprimer ou dire ce que le client y gagne. |
| 2 | F2 | design | Fiche combles aménagés : photo de tête renovation-01 floue et sombre (une embrasure de porte), galerie réduite à une seule vue sombre ; la ligne « poutre ancienne laissée en vue » n'est pas montrée en tête. Prendre un cadrage qui montre la pièce et la poutre, affiché en petit. |
| 3 | F3 | design | Galeries « En photos » à 1 ou 2 vues (combles, annexe brique, annexe bois) et grilles de service à 2 cartes : grand vide à droite à 1440. |
| 4 | F3 | design | Fiche bâtiment en pierre sans photo d'en-tête, contrairement aux huit autres fiches. |
| 5 | F3 | design | h1 sur six lignes à 1440 et 1366 (« Construire » seul) dans la colonne de 34 %. |
| 6 | F3 | design | Liste des réalisations à 1440 : neuvième carte seule sur sa ligne ; carte « Abords et marches » dominée par la descente d'eau, sans les marches. |
| 7 | F3 | contenu | Texte alternatif « Longère en brique rénovée » sur transformation-08, classée en_cours. |
| 8 | F3 | contenu | « chiffrage poste par poste » (contact, fiches, FAQ) extrapole « devis clair et détaillé » : revenir au libellé des données. |
| 9 | F3 | contenu | Déroulé identique sur les six pages service ; « Pour quels projets » réduit à deux mots sur la page extensions. |
| 10 | F3 | usabilite | « Réalisations voisines » pas toutes du même service (consigne de fiche) ; liens « Dans nos services » présentés comme des étiquettes inertes. |
| 11 | F3 | technique | 7 WARN de controle.json : page-pauvre 6 (229 à 246 mots), phrases-copiees-accueil 1 (services/construction-neuve). |
| 12 | F1 | design | planche-realisations-batiment-en-pierre-normal.jpg : la fiche phare de rénovation n'a aucune photo dans le héros (carte de texte sur aplat ardoise), à toutes les largeurs. Y mettre la photo du parement fini, comme sur les fiches garage-et-piscine et annexe. |
| 13 | F2 | design | planche-services-renovation-normal-pleine.jpg (aussi construction-neuve, interieur, exterieur) : « Nos réalisations » montre une ou deux cartes dans une grille de quatre, le reste vide à 1440. Passer en grandes cartes pleine largeur, photo et texte. |
| 14 | F2 | design | planche-realisations-combles-amenages-normal-pleine.jpg et annexe-bois-terrasse-normal.jpg : « En photos » aligne une ou deux vignettes au quart de largeur, avec un grand vide. Les agrandir pour remplir la section. |
| 15 | F2 | design | accueil-haut-1440x900.jpg et 1366x768 : le H1 tombe en cinq lignes dans une colonne étroite (coupe « à / Malonne »). Élargir le panneau texte ou réduire le corps pour tenir en trois lignes. |
| 16 | F2 | design | planche-services-normal-pleine.jpg et accueil-ecran2-1440x900.jpg : les six services sont en texte seul, avec des inventaires séparés par des points médians. Ajouter une photo de chantier par service. |
| 17 | F2 | contenu | planche-services-*-normal-pleine.jpg : le bloc « Comment se passe le chantier » est identique sur toutes les pages, avec trois phrases très courtes (« Un devis clair et détaillé »). L'adapter à chaque service ou le réduire à une bande. |
| 18 | F2 | contenu | planche-services-extensions-normal.jpg : « Pour quels projets » se limite à « Annexes » et « Garages », et controle.json signale six pages sous 250 mots. Décrire chaque cas et ce qu'il demande. |
| 19 | F2 | usabilite | contact-envoi-1440.jpg : le formulaire prépare seulement un e-mail ; sans messagerie configurée, la demande est perdue. Brancher un envoi direct ou offrir « copier ma demande ». |
| 20 | F3 | design | planche-realisations-batiment-en-pierre-normal.jpg et fiche-etapes-1366x768-1 à 3 : photo petite et texte d'une ligne dans de grands vides. Agrandir la photo et resserrer les étapes. |
| 21 | F3 | contenu | accueil-haut-1440x900.jpg : le sous-titre du héros omet la toiture et la façade, pourtant un des six services. L'ajouter. |
| 22 | F3 | design | planche-services-renovation-normal-pleine.jpg : « Demander un devis » revient quatre fois (en-tête, héros, bloc méthode, fin). Retirer celui du bloc méthode. |
| 23 | F3 | design | planche-realisations-normal-pleine.jpg : la neuvième carte reste orpheline à 1440 et les filets de couleur n'ont pas de légende. Passer à trois colonnes et retirer les filets ou les nommer. |
| 24 | F3 | design | service-toiture-1366x768.jpg : dans le fil d'Ariane, la page courante n'est pas sur la même ligne de base que les liens. Aligner. |
| 25 | F3 | usabilite | accueil-realisations-390-etat1.jpg : « Précédent » désactivé est peu lisible sur l'aplat brique. Le poser sur fond crème avec une opacité lisible, ou le masquer. |
| 26 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
