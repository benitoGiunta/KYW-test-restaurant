# REVISION final2 · consultants-gestion-d11 (25/12/2026)

Entrée : `JURY-final2.md` (verdict calculé A_REVISER, note stricte 6,7). Preuves : port 5500, scripts
`<scratchpad>/consultants-gestion-d11-final2/` (`mesure.mjs`, `sonde.mjs`), journaux `.logs/consultants-gestion-d11f2-*.log`.
Fin : rebuild `scripts/build-site.mjs gabarits/consultants-gestion-d11`, **controle-gabarit 0 FAIL**, 7 WARN
(`qa/controle-revision.json`) ; 0 pageerror ; scrollWidth = largeur sur toutes les pages mesurées (1440, 390).

| # | Niveau | Correction | Statut | Preuve |
|---|---|---|---|---|
| 1 | F1 design | « 23 » sous le h1 | fait | `clamp(2rem, 1rem + 3.6vw, 4rem)` : 64/82 px à 1440, 64/73 à 1366, 62/68 à 1280×720, 53/63 à 1024, 32/34 à 390 et 360 ; plus grand texte mesuré = h1 partout |
| 2 | F1 contenu | Namur dans le h1 | fait | « À Namur, une transmission en cinq temps, du premier contact au closing » (commune des données ; d06 = « Conseil en transmission… à Namur ») ; la question fixe devient « Où en est votre projet ? » |
| 3 | F2 contenu | acquisition, levée ≥ 350 mots | fait | contrôle : plus de WARN sur ces deux fiches (≥ 300 visibles ; 360/363 mots mesurés dans `main`). Ajouts tirés des données : premier temps des cas (contexte, suite), places dans les cinq temps, articles du cabinet liés (table vérifiée) |
| 4 | F3 usabilité | /etudes-de-cas/ à 390 | fait (via #11) | trois cas en avant, six résumés repliés : 10 422 px à 390 |
| 5 | F3 contenu | « forte valeur ajoutée », « de vive voix » | en partie | « de vive voix » → « lors de notre premier échange » ; « forte valeur ajoutée » est une phrase du `contexte` Solidfog (données), désormais dans un résumé replié, laissée telle quelle |
| 6 | F3 technique | FICHE.md, cahier | en partie | FICHE.md récrit (Cinq temps) ; le cahier (directions.json, consigne 17) n'est pas touché par un réviseur de gabarit : à reprendre par la clôture |
| 7 | F1 contenu | bloc « Des transactions du cabinet » sur cinq fiches | fait | bloc retiré ; remplacé par « Ce que recouvre le métier » (énumération du `resume`, table vérifiée) et par la place du métier dans les cinq temps (#9). Livrables, déroulé, durée : `null` au dossier, non inventés |
| 8 | F1 contenu | page-pauvre, situation, livrable, question | en partie | évaluation et reporting diffèrent désormais (recouvre, places, phrase hors-temps du reporting) ; contrôle 152-189 mots (WARN, plus de FAIL). Situation de départ, livrable, FAQ par métier : absents du dossier (`livrables`, `faq`, `duree_type` vides), non inventés ; déjà inscrits dans `client/a-demander-au-client.md` (révision 2) |
| 9 | F1 créativité | « Où cela s'inscrit » qui ne situe rien | fait | `data/temps.ts` (table vérifiée sur `deroule`/`resume`) + `components/Frise.astro` : cession 01110, acquisition/levée/transmission/évaluation/montage 00110, conseil 01000, reporting 00000 avec phrase « hors opération » ; une phrase par temps allumé ; repère compact repris sur les trois cas en avant |
| 10 | F1 design | rail des cinq temps dominant | fait | rail 12 px, chiffres 54 px (1440), nom de chaque temps franchi affiché (encre), courant en vert, futurs muets ; à 5/5 le rail entier passe au vert et « Bouclage » s'inverse (aplat vert). Mesuré 0/50/97 % : actif 0/2/4, noms v h h h h → v v v h h → v v v v v, est-fini à 97 %, à 1440×900, 1366×768, 1280×720 (volets conservés). Capture `planche-accueil.jpg` (scratchpad) |
| 11 | F2 contenu | études de cas : gabarit identique | fait | trois cas en avant (Omega Group, Groupe SI-HBEL, Brasserie Houppe : un par type, source avec enjeu et suite), « Le mandat » → « Notre rôle », repère des temps ; six « autres mandats » en grille, départ visible, rôle et suite repliés (ancre #client ouvre le repli). Aucun chiffre ajouté : le dossier n'en a pas |
| 12 | F2 design | proposition : vide à gauche | fait | `.saisie-haut { grid-template-rows: auto 1fr }` ≥ 900 : la hauteur du formulaire va à la dernière rangée, l'aide suit le chapeau (capture `p_proposition_1440.png`) |
| 13 | F2 usabilité | proposition 390 : aucun champ | fait | formulaire avant l'aide dans le DOM ; premier champ à 500 px à 390×844 (510 sur /contact) ; 4 champs facultatifs repliés derrière un bouton (aria-expanded, tout visible sans script) |
| 14 | F2 design | accueil : trou à 1024, question collée à 1440 | fait | 1440 : 49 px entre h1 et question (≥ 48) ; 1024-1279 : groupe question + rail sous le bouton (marge 32 px). À 1024×768 la section dépasse la fenêtre (797 px) : la signature passe en liste (repli prévu par `atouts.ts`), volets à 1024×900 |
| 15 | F2 design | cabinet : huit biographies identiques | fait | associés en grand format (rangée de trois, portrait 360 px max), autres membres en grille de deux (portrait 160 px) ≥ 900 ; 96 px à 390 |
| 16 | F2 design | registre : libellés au bord droit | fait | cases de largeur fixe (2,5 rem) et colonne `auto` : le libellé suit sa barre ; sous 900 px, libellé au-dessus de la barre (un FAIL débordement @768 corrigé en cours) |
| 17 | F2 contenu | Cinq atouts en fragments | fait | cinq intertitres capitalisés + une preuve chacun, tirée des données (fondation 2009, 9 mandats ; 11 personnes, ICCF/ACCF, CFA ; 28 opérations dont 12 cessions côté cédant, Houppe ; Solidfog → Devea, 7 bureaux ; Omega Group, transition) ; plus de crans ni de compteur |
| 18 | F2 design | « Deux temps » : 2/2 grisé, grand compteur | fait | `data-motion="crans"` et grand compteur retirés des fiches ; les deux temps à la même intensité (h3 vert, texte encre) |
| 19 | F2 contenu | 23 / 28 contradictoires | fait | une phrase : « 23 transactions en 2025 au classement FUSACQ, 28 opérations au registre de 2026 : voir le registre » |
| 20 | F3 design | « Bouclage » sur deux lignes | fait | colonnes 7fr/6fr et titre sans retour ≥ 1280 (une ligne à 1440 et 1280) |
| 21 | F3 design | associés 2 + 1 à 390 | fait | trois colonnes sous 600 px (`sizes` 30vw) |
| 22 | F3 contenu | accroche du montage | non fait | la question est `problemes[0]` des données ; « Ce que recouvre le métier » nomme maintenant la modélisation juste dessous |
| 23 | F3 technique | bande sombre en mouvement réduit | vérifié, rien à corriger | réduit 1440 : hauteur du document 6048 = bas du pied (aucune bande) ; effet de capture |

WARN restants : page-pauvre des cinq fiches peu documentées (152-189 mots, admises courtes par le cahier) et de
/proposition (188 mots visibles pour un seuil de 200 : les champs facultatifs repliés ne comptent plus) ; texte-petit-13
sur /etudes-de-cas/ à 390 (étiquettes du repère compact à 12 px).
