# REVISION-1 · consultants-gestion-d06 (après JURY-1, verdict A_REVISER, note stricte 6,6)

Build OK (`scripts/build-site.mjs gabarits/consultants-gestion-d06`). `controle-gabarit` : **0 FAIL**, 7 WARN page-pauvre
(fiches d'expertise, matière publiée limitée) → `qa/controle-revision.json`. Preuves : script Playwright ciblé
(port 5490, `launch` de browser.mjs), mesures ci-dessous, 0 erreur console sur toutes les pages capturées.

## F0
- **7 · F0 design, mot coupé « Demande/r » (cabinet 1024)** : FAIT. Case d'action du cabinet sur deux colonnes, `overflow-wrap/word-break: normal ; hyphens: none` (aussi sur `.case__appel`, accueil et fiches). Mesure 1024 : « Demander un entretien » sur 1 ligne, case de 323 px.
- **8 · F0 contenu, opérations toutes datées 2026** : FAIT. Toutes les années du dossier sont identiques (année de collecte) : `data/metier.ts` retire l'année des 9 cas et des 28 opérations quand elles portent toutes la même (une vraie année distincte serait gardée). grep « 2026 » dans /etudes-de-cas : 0. Années réelles demandées au client.

## F1
- **9 · F1 design, course épinglée (voile, 28 sur les visages, croisements, 2009 sur le bouton)** : FAIT, signature retravaillée dans le système. Plus de voile ni de transparence ; l'état 50 % n'agrandit plus le 28 sur 2 × 2 au-dessus des portraits (la grille est pleine, 18/18 : un 2 × 2 couvre forcément trois cases) : les cinq chiffres passent au laiton sur place et le 28 grandit dans sa case ; la réunion en bande est courte (0,78 → 0,92 de la course) et la course est aimantée vers 0 / 50 / 100 % (`directional: false, inertia: false`) ; la case d'action ne bouge jamais et passe au-dessus de tout (z-index 4). Mesure aux positions 0/25/50/75/100 % à 1440×900 et 1366×768 (après 1,6 s) : 0 chevauchement de cases, 0 case translucide, la course se pose sur 0, 50 ou 100 % (25 % → 50 %, 75 % → 100 %).
- **10 · F1 contenu, cinq chiffres répétés** : FAIT. Section « Le cabinet en cinq chiffres » supprimée : les chiffres n'existent plus que dans la mosaïque (libellés complets, FUSACQ « chiffre déclaré par le cabinet » gardé). La bande n'existe plus qu'en état 100 % de la signature.
- **11 · F1 contenu, « Comment ça se passe » recopié sur chaque fiche** : FAIT en partie. Le bloc (deux paragraphes + cinq étapes) est retiré des 8 fiches et reste sur /cabinet ; chaque fiche garde une phrase qui nomme les cinq temps avec un lien vers /cabinet/#methode. Propos propre ajouté : « Ce qu'il faut savoir » écrit pour conseil financier stratégique, montage et reporting (en plus d'évaluation et transmission familiale), sans chiffre ni promesse. NON FAIT : questions fréquentes et associé référent par expertise, absents du dossier (`faq` vide, aucun lien consultant → expertise) : non inventés, ajoutés à `client/a-demander-au-client.md`.
- **12 · F1 design, liste « …, etc. » en grand titre or (montage)** : FAIT. Plus d'aplat or sur le résumé ; un résumé en liste de mots-clés devient « Ce que couvre la mission » (titre court) + liste à puces (« etc. » retiré, fragments « de … » recollés). Vérifié dans dist (montage : 5 puces).
- **13 · F1 créativité, la mosaïque disparaît sur les fiches** : FAIT. Bandeau de cases en tête de chaque fiche (variante de la mosaïque, composants `CasePortrait` et styles `.mo`) : case d'action (2 col.), chiffre propre (opérations au registre, sinon dossiers publiés, sinon expertises de la famille), cas lié quand il existe, portraits des associés (nommés comme associés, pas comme référents). Mesure 1440 : action 400 × 267, chiffre 200 × 267 fond case, `case__lien` en flex (styles passés de index.astro à base.css). Contact et proposition : non recomposés en mosaïque (formulaires du socle) ; leur case laiton est corrigée (18).

## F2
- **1 · F2 créativité, signature absente sous 880 px de haut** : FAIT. `BUREAU` = largeur ≥ 1024 et hauteur ≥ 600 ; en signature, la mosaïque se réduit à `min(…, (100vh − en-tête − 2,5rem) × 1,5)` pour que ses trois rangées tiennent. 1366×768 : `html.signature` présent, mosaïque 978 px, bas à 728/768 ; 1440×900 : 1176 px, bas 860/900.
- **14 · F2 contenu, cases de cas en communiqué** : FAIT. Chaque case montre « Situation » (première phrase du contexte publié) et « Issue » (première phrase du résultat, souvent le repreneur) ; le dossier entier est dans le dépliant (« Au départ / Notre rôle / Ensuite »). Formules de communiqué ramenées au fait dans `metier.ts` (« a eu le plaisir d'accompagner », « est ravi d'avoir accompagné avec succès » → « a accompagné ») : grep dans dist, 0 « plaisir » / « ravi ».
- **15 · F2 usabilité, registre de 28 / 15 lignes** : FAIT. Registre : 8 lignes puis repli « Voir les 20 autres opérations » ; fiche cession : 5 opérations puis repli « Voir les 10 autres » ; cas liés de la fiche cession : 3 puis lien vers les études de cas.
- **16 · F2 design, mosaïque en retrait à 768** : FAIT. De 640 à 1023 px, mosaïque calée à gauche (`margin-inline: 0`, rangées `min(100cqi, 37,5rem)`) : bord gauche 23 px = bord du h1 (mesure à 768). Cases toujours ≤ 200 px (consigne 18).
- **17 · F2 usabilité, portraits sans nom au bureau** : FAIT. Légendes (nom, fonction) toujours visibles, le survol garde l'agrandissement 1,04. Écart assumé à la consigne 20 du cahier (« au survol sinon »), demandé par le jury.
- **18 · F2 design, colonne or vide (contact, proposition)** : FAIT. Case laiton à sa hauteur utile et collante (≥ 900 px) : contact 249 px pour une colonne de 1 099 ; lien de renvoi gardé près de l'appel. Champs en case sur toute la largeur de la colonne (règle globale, composant Formulaire intact).
- **19 · F2 design, étapes 4+1** : FAIT par 11 (les étapes ne sont plus sur les fiches ; sur /cabinet elles sont en liste verticale).
- **20 · F2 contenu, atouts en fragments** : FAIT en partie. Majuscule et point à chaque atout. NON FAIT : « reconnue pour : » est la phrase `atouts_intro` que la consigne 8 impose avant les atouts ; aucune preuve par atout au dossier (demandée au client).

## F3
- **2, 3 · F3 signature (75 %, bande à 100 %)** : 2 FAIT par 9 (aucune image en vol aux positions mesurées). 3 NON FAIT : 11 portraits + action (2) = 13 cases pour 12 places, un portrait reste en rangée 3 (coût d'une recomposition, F3).
- **4 · F3 cas liés denses (cession)** : FAIT par 15 (3 cas, une phrase chacun).
- **5, 25 · F3 Thierry sans nom, aide après le formulaire** : FAIT. « Thierry Dehout (fondateur, expert externe) : … » ; l'aide « Vous hésitez sur la bonne case… votre besoin » est au-dessus du formulaire.
- **6 · F3 404 sous 40 mots** : FAIT, 49 mots (controle-revision.json).
- **21 · F3 404** : FAIT. Toute la case est le lien, en titre serif avec flèche ; case vide déjà en pointillés.
- **22, 23, 24 · F3** : NON FAIT (Parcours absent de trois fiches faute de données ; ordre des questions de /expertises ; signature « Closing » dessinée : le logo n'est pas utilisé, consigne 13). « linkedin » minuscule non trouvé dans les sources du gabarit (libellé du pied socle, non modifié).

## Reste / notes
- `apercu.png` non recopié : la capture ciblée de l'accueil n'a pas été écrite (script), le haut de l'accueil ne change que par les légendes désormais visibles ; à recopier à la prochaine capture complète.
- 7 WARN page-pauvre : fiches d'expertise de 156 à 269 mots (seuil 300) après retrait du bloc commun ; FAIL évité par un texte propre à chaque expertise, sans donnée inventée.
