# REVISION final 3 · consultants-gestion-d06 (25/12/2026)

Entrée : `JURY-final3.md` (A_REVISER, note stricte 6,65, étalon « proche », signature partielle). Mesures : scripts
Playwright maison (`launch` de browser.mjs) sur dist/ reconstruit par `scripts/build-site.mjs`, port 5490 ; captures
ciblées de la scène à 0 / 0,3 / 0,5 / 0,62 / 1 de la course (1440×900, 1366×768, 1280×720, 1024×768), mosaïque à 390,
360, 768 et 1440 réduit. Fin : `controle-gabarit` (voir dernière ligne), `qa/controle-revision.json`.

## Signature recomposée (corrections 1, 2, 3, 4, 8, 11, 12, 13, 20)
`src/motion/signature.ts` réécrit, `base.css` (bloc signature et mosaïque), ordre du DOM de `index.astro` :
- **A** mosaïque 6 × 3, rangées calées (`--rang`) pour que les trois rangées tiennent sous le titre au premier écran
  (portraits cadrés sur le visage, 0,62 à 0,9 de la largeur) ; plus de plafond de largeur : la mosaïque fait 1 200 px
  alignée sur le h1 à 1280 et 1366.
- **B** (tenu à 50 %) : la case 28 s'agrandit sur 2 × 2 (laiton, chiffre 57-61 px, toujours < h1), les quatre autres
  chiffres sortent (plus d'état à 30 % d'opacité), les visages déplacés prennent les cases libérées, la dernière reçoit
  « Les onze parcours → ».
- **C** (100 %) : les onze visages réunis sur deux rangées avec la case d'action (une case, appel + lien), les cinq
  chiffres alignés à part sur une bande de cinq colonnes séparée de 16 px, la 28 au centre.
- Or stable : seulement la case d'action et la 28, dans les trois états (bureaux n'est plus laiton) ; jamais côte à côte.
- Aucune traversée : chaque case qui change de place sort par un volet vers le haut, saute, entre par un volet ; course
  110 vh (≤ 150), aimantée sur 0 / 0,5 / 1 (`snap`, `directional: false`, `inertia: false`).
- Sous 1024 px : grille de trois colonnes dans l'ordre du DOM, chiffres et action intercalés parmi les visages.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F2 | Signature partielle (pas de 2 × 2, bande commençant par un portrait) | fait (ci-dessus) | 28 : 200×180 (A), 400×360 (B), 240×164 dans la bande (C) à 1440 ; bande = 5 cases de W/5 sous les deux rangées de visages |
| 2 | F2 | Chiffres à 30 % en B | fait : ils sortent en B, reviennent pleins en C | 14 cases visibles en B (11 visages, action, 28, parcours), opacité 1 |
| 3 | F3 | Croisements 58-72 % | fait : volets, plus de translation | 0 chevauchement de boîtes visibles à 0 / 0,3 / 0,5 / 0,62 / 1, à 1440, 1366, 1280, 1024 ; 0,3 et 0,62 aimantés vers 0,5 |
| 4 | F3 | Mosaïque 906 / 978 px à 1280 / 1366 | fait | largeur 1200 px, bord gauche = h1 (40, 83) |
| 5 | F3 | /cabinet/ vide à côté d'un parcours déplié | non fait (F3, plafond de réponses) | — |
| 6 | F3 | « ?. » sur /proposition/ | fait (voir 9) | grep du script |
| 7 | F3 | Fiches courtes, issues répétées | répétition : fait (voir 17) ; fiches : voir 15 | — |
| 8 | F1 | Cases qui se traversent | fait (voir 3) | idem |
| 9 | F1 | Note interne du repli | fait : « En option : téléphone, fonction, échéance, aide publique (chèques-entreprises). » (libellés raccourcis au script) | script de dist/proposition |
| 10 | F1 | Bios coupées sans antécédent | fait : phrase entière (plus de line-clamp), sujet nommé (« Il y a acquis » → « Olivier a acquis »), « également » retiré, phrases en « celle-ci » écartées ; regex acquisition corrigée (`reprise` attrapait « entreprise ») | extraits grep sur transmission familiale et acquisition |
| 11 | F1 | État final inachevé, or qui saute | fait (C ci-dessus) | capture 1440 / 1280 à 100 % |
| 12 | F2 | 3e rangée coupée à 0 % | fait | bas de la mosaïque : 885/900, 754/768, 708/720, 735/768 |
| 13 | F2 | Mobile : portraits puis liste | fait : 3 colonnes intercalées (390 : P 2009 P / P P 28 / action P / 7 P P / P 23 P / P 8 P) | captures 390, 768 ; scrollWidth = largeur à 360, 390, 768 ; 0 chevauchement |
| 14 | F2 | « Les étapes » en cinq mots | fait : bloc retiré (titres de la méthode de cession, sans rapport avec reporting ni conseil) | grep |
| 15 | F2 | Fiches creuses (reporting, transmission familiale, conseil) | **non fait** : `livrables`, `faq`, cas et opérations absents du dossier (règle 2) ; déjà au fichier client | mots en WARN page-pauvre |
| 16 | F2 | Murs de texte (études de cas, cession) | non fait (plafond de réponses) | — |
| 17 | F2 | Neuf dossiers recopiés à l'accueil | fait : trois dossiers + lien « Les 9 dossiers dans les études de cas → » | grep dist |
| 18 | F2 | Structure inégale des cases de /expertises | non fait (plafond de réponses) | — |
| 19 | F2 | Bio de Thierry Dehout sans photo | fait : portrait 96 × 128 + nom et rôle, filet de séparation, phrase « Après l'envoi : un premier entretien, sans engagement, pour voir ensemble la suite à donner. » (seule donnée publiée : « sans engagement » ; `honoraires.succes` null) | capture, 0 FAIL contraste |
| 20 | F2 | Légendes et noms trop petits | fait : légendes 15 px (14 px sous 800 px de haut), noms 15 px sur une ligne, fonction au survol ou au focus au bureau (consigne 20) | minimum mesuré 14-15 px |
| 21 | F3 | Bruxelles seule (1024) | fait : 4 + 3 de 900 à 1199 px, 7 colonnes au-delà | CSS |
| 22 | F3 | Voiles inégaux à 360 | non fait (F3) | — |
| 23 | F3 | Phrases génériques | non fait : `atouts_intro` est imposée par le cahier (consigne 8), l'invitation est le texte du client | — |
| 24 | F3 | Bande sombre sous le pied | non vérifié (artefact de capture probable) | — |

Autres : débordement de 4 px à 390 créé en cours de passe (chiffre agrandi de la 28 en colonne de droite) corrigé par
`align-self: flex-start` ; case d'action de l'accueil resserrée au bureau (débordait de 20 px en mouvement réduit).
`apercu.png` recopié (haut de l'accueil changé).
Fin : `controle-gabarit` **0 FAIL**, 4 WARN (3 page-pauvre des fiches sans données, 1 phrases-copiees-accueil), `qa/controle-revision.json`.
