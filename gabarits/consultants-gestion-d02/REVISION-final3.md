# Révision final3 · consultants-gestion-d02 (25/12/2026)

Entrée : `JURY-final3.md` (verdict calculé A_REVISER, note stricte 6,65), `jury/final2/PREUVES.md`, `CRITIQUE.md`.
Preuves : `qa/revision-final3/` (captures ciblées), sondes `.logs/consultants-gestion-d02-f3-preuve.log` et `-f3-sonde.log`,
contrôle `qa/controle-revision.json`. Les 9 premières lignes du verdict reprennent les preuves (PREUVES) ; les 18 suivantes la carte du critique : traitées ensemble ci-dessous.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1, 10 | F0/F1 design | Frise « La suite du dossier » cassée en colonne latérale | **Fait** : `aside .frise` reste une liste verticale à toutes les largeurs ; la colonne est collante dès 1024 (F3 colonne vide, aussi sur /contact) | sonde : 0 mot coupé à 1440 et 1024 ; `proposition-1440.png`, `proposition-1024.png` |
| 2, 11 | F1 usabilité | /cabinet 390-360 : e-mails et noms coupés | **Fait** : une carte par ligne sous 480 px, portrait de 92 px à gauche, e-mail sur toute la largeur, plus de césure sur les noms | sonde : 0 e-mail sur deux lignes, 0 mot coupé à 360 et 390 ; `cabinet-360-equipe.png` |
| 12 | F1 créativité | L'idée s'arrête à l'accueil | **Fait en partie** : /etudes-de-cas devient un tiroir ouvert (fond acier creusé) ; filtrer tire les chemises du type choisi devant, les autres tombent au fond (onglet seul, kraft foncé) au lieu de disparaître ; sur les fiches, le dossier vedette est « sorti du tiroir » (soulevé, ombre, chant d'onglet). Non fait : un moment propre par page d'expertise (huit fiches gardent le même gabarit), trop lourd pour cette passe | `etudes-768-filtre.png` |
| 3 | F2 contenu | Questions « Avant d'en parler » hors exemples.json | **Fait** : les questions des fiches sont désormais tirées de `contact.faq` (matière d'exemples.json) par rang : cession (préparer, valeur), acquisition (reprise), transmission familiale, évaluation (valeur) ; les autres fiches : « À quoi sert un premier échange ? ». Les généralités prêtées au cabinet sont supprimées | grep dist : « rassure souvent », « rôle défini à l'avance » absents |
| 13 | F2 design | Index des expertises : deux boîtes de texte serré | **Fait** : par expertise, la question du client (taille m), le compte d'opérations et « Ouvrir la chemise → » ; préparation, action et résumé restent sur la fiche | `expertises-1440.png` (page de 2 451 px) ; WARN page-pauvre 244 mots, attendu |
| 14 | F2 design | Échelle typographique timide | **Fait** : h1 jusqu'à 72 px (67 px mesurés à 1440 dans le héros, 34 px à 390), titres de section 52 px à 1440 (44 avant), interlignage serré | sonde |
| 15 | F2 design | Chiffres Didone illisibles | **Fait** : chiffres des étapes et compteurs en grotesque grasse (`--f-texte` 700, chiffres alignés) | captures proposition, expertises |
| 16 | F2 usabilité | Filtres rognés à 768 | **Fait** : les filtres passent à la ligne à toutes les largeurs | sonde : 0 filtre hors écran à 768 |
| 17 | F2 usabilité | Résumés tronqués à 390 | **Fait** : plus de `line-clamp` ; le chapeau est la première phrase entière du résultat | capture etudes |
| 18 | F2 contenu | Classement du tiroir « Cession » | **Fait** : la fiche dit la règle (« Ce tiroir range tous les dossiers ouverts pour une cession, quelle que soit la forme de l'opération ; le filtre des dossiers et le registre les classent par type : 4 cessions, 1 rachat par la direction, 1 rapprochement ») ; le titre du registre précise « racontées en dossier ou non » (15 au registre contre 4 dossiers) ; Yvelec est lié à la fiche Transmission familiale (voir 19) | `cession-390.png` |
| 19 | F2 contenu | Transmission familiale et reporting sans dossier | **Fait** sans rien inventer : « Les dossiers liés » dit qu'aucun dossier publié ne porte sur ce sujet et montre les dossiers réels proches (Yvelec et Entreprises Denis : successeur préparé, retrait du dirigeant ; R-Medic et Brasserie Houppe : levées de fonds). Les fiches restent sous 300 mots (WARN admis) | `transmission-1440.png` |
| 20, 7 | F2/F3 contenu | Phrases reprises de l'accueil | **Fait** : l'accueil résume le registre en compteurs par type (15 cessions, 5…) avec « Voir les 28 opérations » ; le registre complet vit sur /etudes-de-cas (#registre) ; le secteur est retiré du petit tiroir des fiches. WARN phrases-copiees-accueil : 3 pages (41 phrases) → 1 page (6 phrases, /etudes-de-cas : titres et contexte des dossiers, que l'accueil porte dans le dialogue de la signature) | contrôle |
| 21 | F2 design | Onglets de fiche en grille 2 + 1 à 390 | **Fait** : rangée défilante, chemise courante en tête, amorce de la suivante visible | sonde : scrollWidth 498 pour 357 visibles, document 390 ; `cession-390.png` |
| 22, 5 | F2/F3 usabilité | Libellés du tiroir 12-13 px à 390 | **Fait** : nature à 14 px, secteur à 13 px en graisse 500 (14 px faisait déborder les secteurs longs de l'onglet) ; hauteur des chemises inchangée pour garder les neuf onglets dans le premier écran (bas du dernier : 812 à 390×844, 840 à 360×800). WARN texte-petit-13 levé | sonde : 0 débordement, 0 chevauchement |
| 8 | F3 technique | Portraits surdimensionnés | **Fait** : `sizes` 112 px sous 480 px, largeurs 120/240/320/640 ; WARN image-surdimensionnee levé | contrôle |
| 25 | F3 usabilité | Cartes « autres chemises » sans signe de lien | **Fait** : flèche et soulignement au survol | — |
| 26 | F3 contenu | « ! » dans le registre | **Fait** : retiré à l'affichage (Registre.astro) | — |
| 4 | F3 design | Onglet « Yvelec » rogné à mi-bascule | Non fait (F3, demande de reprendre la géométrie WAAPI) | — |
| 6, 23 | F3 design | Étiquette « Dossiers de transmission », onglets vides des bandeaux | Non fait (F3, plus d'une ligne) | — |
| 9 | F3 créativité | Tiroir peu profond, bandeaux sans onglet | Non fait (F3) | — |

## Contrôle
`controle-gabarit` : **0 FAIL**, WARN page-pauvre ×6 (index des expertises raccourci à la demande du critique, fiches courtes admises par le cahier) et phrases-copiees-accueil ×1. Build OK.

## Réserves
- À 360, les secteurs longs (« installations électriques tertiaires et industrielles ») touchent le bord de l'onglet (débordement visible, comme avant à 12 px).
- La signature n'a pas changé à l'accueil (repos, bascule, dialogue) ; `apercu.png` non recopié (le haut de l'accueil ne change que par la taille du h1 en bureau).
