# REVISION final 2 · consultants-gestion-d02 (25/12/2026)

Verdict recopié dans `JURY-final2.md` (A_REVISER, note stricte 7). Build OK (`dist/gabarits/consultants-gestion-d02/`, 15 pages).
Contrôle `qa/controle-revision.json` : **0 FAIL**, 7 WARN (phrases-copiees-accueil 3, page-pauvre 2, image-surdimensionnee 1, texte-petit-13 1).
Preuves : `qa/revision-final2/` (captures 1440/1024/390/360) ; sonde : scrollWidth = largeur partout, 0 filtre ni intercalaire coupé.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 9, 6 | F1/F3 contenu | Cession : dossiers contre « Cession (4) » | FAIT : chaque chemise du petit tiroir porte nature · rôle (« Cession · conseil du cédant », « Rachat par la direction », « Rapprochement ») et le décompte « 4 cessions, 1 rachat par la direction, 1 rapprochement » (même fonction `nature()` que les filtres) | cession-1440.png |
| 10 | F1 usabilité | Filtres et onglets coupés à 390/360 | FAIT : grille de 2 colonnes sous 600 px, libellés à la ligne, onglet courant pleine largeur soudé au corps | levee-390.png, dossiers-390/360.png, sonde « coupes 0 » |
| 1, 22 | F2/F3 design | Fiche cession déséquilibrée | FAIT : petit tiroir passé dans la colonne gauche (question + dossiers | déroulé + questions) | cession-1440/1024.png |
| 2, 16, 8 | F2/F3 contenu | Communiqués recopiés, résultat Fidusud = CV, « valeur ajoutée », « SI-HBEL ! » | FAIT : table `AU_FAIT` (data/metier.ts) qui réduit au fait intervention/résultat de 9 dossiers (rôle tiré du registre, noms et suites tirés de la référence, rien d'ajouté) ; titres Omega (« rachat par la direction ») et SI-HBEL sans « ! » ; contexte Solidfog sans « valeur ajoutée » | grep « plaisir\|ravi » dans dist : 0 |
| 11 | F2 design | Accueil 1024 en bande plate | FAIT : deux colonnes à 1024-1199 (texte | tiroir de 40rem, deux couloirs), H1 à 2,5rem sur trois lignes | accueil-1024.png |
| 12, 4 | F2/F3 design | Secteurs 12-13 px | PARTIEL : 14 px, graisse 500 en bureau (≥ 40rem) et registre 14 px ; le couloir unique du téléphone garde 12 px (la bande de 44 px et le secteur le plus long ne tiennent pas en 13-14 px sans recouvrement, leçon du tiroir) : reste 1 WARN texte-petit-13 | controle-revision.json |
| 13 | F2 créativité | Tiroir en tableau à 390 | FAIT : onglets à 94 %, alternés gauche/droite (chemises décalées empilées) ; consigne « soulevez un onglet, ou touchez une chemise » | accueil-390.png |
| 14 | F2 usabilité | Mur kraft de /etudes-de-cas à 390 | FAIT : extrait limité à 3 lignes sous 600 px | dossiers-390.png |
| 15 | F2 contenu | Fiches courtes sans preuve | PARTIEL : évaluation (3 dossiers où la valorisation/évaluation figure au déroulé du cabinet) et montage financier (SI-HBEL, « financement » au déroulé de l'acquisition) reçoivent « Où elle entre dans un dossier » ; transmission familiale et reporting : aucun dossier au dossier client (Yvelec est une reprise par deux tiers, pas une transmission familiale) → rien inventé, page-pauvre 2 WARN | evaluation-1440.png |
| 17 | F2 design | « Cinq étapes » sans texte | FAIT : frise numérotée (5 colonnes ≥ 900 px), une ligne par étape, sur /expertises et /proposition | expertises-1440.png |
| 20 | F2 usabilité | Cabinet 390 en une colonne | FAIT : deux colonnes compactes sous 600 px, chemise ouverte pleine largeur | cabinet-390.png (hauteur 5584) |
| 21 | F3 design | Rectangles « 2026 » | FAIT : secteur + nature + flèche de lien | cession-1440.png |
| 24 | F3 technique | Fil d'Ariane commençant par « / » | FAIT : séparateur en `::after` de l'élément précédent | montage-360.png |
| 25 | F3 usabilité | Deux liens empilés | FAIT : « Ouvrir le registre » retiré quand « Voir les N opérations » existe | cession-1440.png |
| 18 | F2 créativité | Registre en intercalaires filtrables | NON FAIT (plafond de réponses) : à reprendre en finition |
| 19 | F2 contenu | Accueil recopié sur cession et dossiers | NON FAIT en tant que tel : 3 WARN phrases-copiees-accueil restent (titres et registre) |
| 3, 5, 7, 23 | F3 | Rognage à mi-bascule, étiquette flottante, bandeaux sans onglet, 404 | NON FAITS (F3 hors coût d'une ligne) |
