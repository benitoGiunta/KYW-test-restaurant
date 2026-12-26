# Jury 1 · entreprise-generale-v3-d05 (verdict calculé par le workflow)

- Verdict : **A_REVISER**
- Motifs : note stricte 5.8 < 7.2 ; 8 F0/F1 (dont 1 des règles v3) ; 7 F2 design/usabilité > 2
- Note stricte : 5.8 — design 5.5 · usabilité 6.5 · créativité 5 · contenu 6.5
- Lecture 5 s : que fait = Entreprise générale qui construit et rénove, à Malonne (H1, accueil-haut-1366x768). ; services = Gros œuvre, extensions, transformations et aménagements, lus dans le sous-titre ; la photo ne montre qu'un perron en pierre bleue ; les six services nommés en grand n'arrivent qu'au deuxième écran. ; contact = 0479 25 26 16 et bouton « Demander un devis » dans l'en-tête, bouton repris dans le héros. ; effort : aucun.
- Grille : services_visibles ok · hierarchie défaut · interaction_utile défaut · pages_structurees ok · finition_pro défaut · segment_equilibre défaut.
- Étalon : lecture « en_dessous » (gabarit design 6.5 / créativité 6 ; étalon 8 / 7). Signature image fixe : non_tenue.
- Preuves : jury/p1/PREUVES.md, carte : jury/p1/CRITIQUE.md, mesures : jury/p1/controle.json.

## Verdict brut (JSON du workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 5.8 < 7.2", "8 F0/F1 (dont 1 des règles v3)", "7 F2 design/usabilité > 2"], "note_stricte": 5.8, "notes": {"design": 5.5, "usabilite": 6.5, "creativite": 5, "contenu": 6.5}, "lecture_5s": {"que_fait": "Entreprise générale qui construit et rénove, à Malonne (H1, accueil-haut-1366x768).", "services": "Gros œuvre, extensions, transformations et aménagements, lus dans le sous-titre ; la photo ne montre qu'un perron en pierre bleue ; les six services nommés en grand n'arrivent qu'au deuxième écran.", "contact": "0479 25 26 16 et bouton « Demander un devis » dans l'en-tête, bouton repris dans le héros.", "effort": []}, "grille": {"services_visibles": "ok", "hierarchie": "defaut", "interaction_utile": "defaut", "pages_structurees": "ok", "finition_pro": "defaut", "segment_equilibre": "defaut"}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 6.5, "creativite": 6}, "etalon": {"design": 8, "creativite": 7}}, "signature_image_fixe": "non_tenue"}
```

## Corrections (30)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | technique | Accueil à 900 px et plus : Précédent / Suivant le plus souvent masqués (visibles 0/8 chargements à 1440, 1024 et 1920, 1/8 à 1280, 4/8 à 1366) ; 5 réalisations sur 6 inatteignables depuis l'accueil. Cause probable : RangeeRealisations.astro l.105 (hidden si scrollWidth <= clientWidth), toujours vrai en mode pile de ChampTeinte, selon l'ordre des scripts. |
| 2 | F0 | contenu | Fiche bâtiment en pierre : étape « Le bâtiment rénové » posée sur transformation-03, classée en_cours dans actifs.json (d05.ts l.68) : chantier présenté comme fini. |
| 3 | F1 | design | Signature non tenue au bureau : seule la réalisation en pierre bleue est visible, la bascule de teinte vers brique et bois n'est pas accessible (consignes R4 et R7 non tenues). Elle fonctionne à 390 et avec les boutons forcés. |
| 4 | F2 | contenu | Affirmations absentes des données sur la fiche bâtiment en pierre : « La pierre du parement, retrouvée une fois la façade isolée » et « comme avant les travaux » (d05.ts l.59 et 62). |
| 5 | F2 | design | Réalisation « Transformation d'un bâtiment en pierre » (accueil, index, service) sur transformation-02 : isolant et bâche, aucune pierre visible sur le champ teinté pierre ; choisir une photo où la matière se voit. |
| 6 | F3 | contenu | Combles : « La poutre ancienne laissée en vue » alors que la photo de tête (renovation-01, floue) ne montre pas de poutre. |
| 7 | F3 | contenu | Texte alternatif « Longère en brique rénovée » sur transformation-08, classée en_cours (service toiture et façade ; libellé venu d'actifs.json). |
| 8 | F3 | design | Carte abords (exterieur-05 en 4:5) dominée par la descente d'eau, sans les marches du titre ; à 1440, neuvième carte seule sur sa ligne dans l'index des réalisations. |
| 9 | F3 | usabilite | Fiches : les « Réalisations voisines » ne sont pas toutes du même service, contrairement au cahier. |
| 10 | F3 | technique | 4 WARN page-pauvre (229 à 248 mots) : fiches annexe bois, combles, salle de bain et service extensions. |
| 11 | F0 | usabilite | accueil-realisations-1440x900, accueil-realisations-1366x768, planche-accueil-normal-pleine (1440 et 1024) : un seul chantier, sans Précédent/Suivant ni vignettes, alors qu'à 768 et moins il y en a six. Rendre les six accessibles sur bureau (contrôles visibles ou trois à six cartes côte à côte). |
| 12 | F1 | contenu | accueil-haut-1366x768 : héros et chantier vedette ne montrent que du pavage en pierre bleue ; on peut croire à un paveur. Mettre en héros la maison en brique ou l'annexe bardée et ouvrir les réalisations sur au moins trois types de travaux. |
| 13 | F1 | design | Colonnes 768 de planche-services-renovation-normal-pleine, des blocs « En chantier », de planche-accueil-normal-pleine et de planche-realisations-batiment-en-pierre-normal-pleine : les photos s'arrêtent vers les trois quarts de la largeur et laissent un vide à droite. Les faire remplir leur cadre (100 % de large, ratio fixé, recadrage). |
| 14 | F1 | design | accueil-realisations-1440x900 : moitié gauche vide au-dessus de la carte, carte crème presque vide, aucun lien visible vers le chantier (seule la catégorie est soulignée). Aligner la carte sur la photo, ajouter deux lignes sur les travaux et un appel « Voir ce chantier ». |
| 15 | F2 | design | accueil-ecran2-1440x900 : le titre « Services » fait figure de légende, plus petit que les noms de services, et « Réalisations » flotte dans une étiquette crème. Donner aux H2 une taille nettement supérieure à celle des H3, sans boîte. |
| 16 | F2 | usabilite | accueil-ecran2-1440x900 : les six services ne ressemblent pas à des liens (ni soulignement, ni flèche, ni image). Ajouter un signe cliquable, au mieux une vignette par service. |
| 17 | F2 | contenu | planche-accueil-normal-pleine : le bandeau « La qualité du travail / Des finitions soignées et durables » ne prouve rien et redit « finis avec soin ». Le remplacer par le fait concret déjà écrit ailleurs (Eric Depasse présent chaque jour sur le chantier) ou le supprimer. |
| 18 | F2 | contenu | planche-services-extensions-normal-pleine et autres pages service : « Comment se passe le chantier » est identique partout (« Un devis clair et détaillé ») et « Pour quels projets » est une liste nue (« Annexes », « Garages »). Écrire pour chaque service ce qui lui est propre : points à décider, ordre des travaux, permis. |
| 19 | F2 | usabilite | service-choix-realisation-et-menu et planche-services-construction-neuve-normal-pleine (390) : carte, Précédent/Suivant, « Toutes les réalisations » puis vignettes aux mêmes titres ; contrôles présents de façon inégale à 1440 selon la page. Remplacer par deux cartes photo côte à côte liées à leur fiche. |
| 20 | F2 | contenu | planche-services-extensions, -interieur, -exterieur-normal-pleine : l'intertitre « En chantier » coiffe des ouvrages terminés. Titrer par exemple « Nos réalisations en extensions ». |
| 21 | F2 | design | fiche-etapes-1366x768 : photo étroite, texte isolé à droite, très grands vides. Porter la photo à 55 ou 60 % de la largeur et resserrer les étapes. |
| 22 | F2 | usabilite | planche-contact-normal-pleine : « Préparer l'e-mail de ma demande » impose un second envoi depuis la messagerie (controle.json, formulaires). Envoyer la demande directement depuis la page. |
| 23 | F3 | design | accueil-haut-1366x768 : le H1 tombe sur cinq lignes dans une colonne étroite. Élargir la colonne ou raccourcir le titre. |
| 24 | F3 | contenu | planche-realisations-salle-de-bain-sous-toiture-normal-pleine : le photographe se voit dans le miroir sur la troisième photo. Recadrer ou changer de photo. |
| 25 | F3 | usabilite | planche-realisations-normal-pleine : aucun filtre ni chantier « Toiture, isolation et façade », et une carte orpheline à 1440. Ajouter un chantier de toiture. |
| 26 | F3 | contenu | controle.json : quatre pages sous 250 mots visibles (annexe-bois-terrasse, combles-amenages, salle-de-bain-sous-toiture, services/extensions). Les étoffer avec du contenu propre au chantier ou au service. |
| 27 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 28 | F2 | design | R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md) |
| 29 | F2 | creativite | R4 interaction sans bénéfice ou mal placée (CRITIQUE.md) |
| 30 | F2 | contenu | R10 un segment domine la page (CRITIQUE.md) |
