# Révision final 3 : consultants-gestion-d05 « Trois associés »

Verdict traité : A_REVISER, note stricte 6,6 (voir `JURY-final3.md`). Build OK (23 pages). `controle-gabarit` (port 5488) :
**0 FAIL**, 13 WARN page-pauvre (`qa/controle-revision.json`). Mesures : script Playwright du réviseur (1440×900, 1366×768,
1280×720, 1024×768, 390×844, 360×780, normal et réduit). apercu.png recopié (haut de l'accueil changé).

| # | Niv. | Correction | Fait / non fait | Preuve |
|---|---|---|---|---|
| 1 | F0 | Fiches de personne : « Dans l'un des 7 bureaux du cabinet » (lieu inventé) | **fait** : phrase retirée avec le paragraphe commun (n° 19) | grep dist « Dans l’un des » : 0 page |
| 11 | F1 | Pas de moment signature sur les personnes | **fait en partie** : la phrase de parcours et « Lire le parcours » montent dans un volet au bas de la colonne choisie (survol, focus, premier toucher) pendant qu'elle s'élargit ; la transition portrait → fiche part aussi des vignettes de l'équipe de l'accueil (`data-associe`, `data-vt-cadre`). **Relier chaque associé à ses opérations : non fait**, le dossier n'attribue aucun cas ni secteur aux associés (sauf les secteurs de David Franeau seul) : consigne 17 | focus colonne 2 : 720 px, volet visible 709-845 (1440) ; 390 : 195 px, volet 555-757 ; réduit identique, sans transition |
| 12 | F1 | Opérations en tableau sans hiérarchie | **fait** : chaque ligne de /etudes-de-cas dit l'opération en clair (qui cède à qui, `operationDuCas`, corps titre), les trois premiers cas en avant (client en `--t-l`) ; nouveau bloc `OperationsCabinet` (client + opération) | capture et grep `cas__operation` : 9 |
| 10, 5 | F1/F2 | Cas Fidusud ouvert : même paragraphe deux fois | **fait** : résumé et opération masqués quand le cas est ouvert | textes > 60 car. en double dans le cas ouvert : 0 (1440, 390) |
| 2, 13 | F2 | Accueil : portraits de 342/305/269 px, bustes coupés, bios qui repoussent | **fait** : tête resserrée (h1 2 lignes sur 8/13 colonnes, bouton et mention sur une ligne), nom et rôle sous les portraits sur une ligne, bio dans le volet | cadres 1440×900 : 342 → **540** (60 vh) ; 1366×768 : 305 → 452 ; 1280×720 : 269 → 405 ; 1024×768 : 310 → 429 |
| 3 | F2 | /expertises : bande des trois associés absente | **fait** : « Les trois associés du cabinet » en bande, sans spécialité | 3 colonnes `ta--bande` |
| 4, 21 | F2 | /proposition 390/360 : portrait calé en bas, titre collé | **fait** : sous 600 px photo puis légende empilées, alignées en haut ; marge avant le titre | img en haut de la figure (0 px) ; écart figure → « Comment se déroule une mission » 32-33 px |
| 14 | F2 | R-Medic sans résumé | **fait** : à défaut d'issue, première phrase de la situation | « Soutenu historiquement par Sambrinvest… » |
| 15 | F2 | Fiche d'expertise : mur de six cas, ouverture incohérente | **fait** : même forme partout, une ligne de résultat par cas (client, opération, issue), détail à la demande ; script d'ouverture au bureau retiré | /expertises/cession : 6 cas, 0 ouvert, 1440 et 390 |
| 16 | F2 | « Les cinq temps », « Ce que fait le cabinet », « Le cabinet en détail » : plan du site | **fait** : `LeCabinet` retiré des fiches de personne et d'expertise, remplacé (fiches de personne, fiches sans cas) par la preuve « Les 9 opérations récentes du cabinet » | grep `rappel__titre` dist : 0 sur ces pages |
| 17 | F2 | Fiches maigres (reporting, transmission familiale) | **fait en partie** : les fiches sans cas reçoivent les 9 opérations du cabinet. Associé référent, livrables : non au dossier (consignes 17 et 2 du rôle) | /expertises/reporting : 9 opérations ; WARN page-pauvre restants |
| 18 | F2 | Paragraphe « La première conversation » répété | **fait** : gardé sur /contact seul ; /expertises : phrase propre (« 8 expertises, une même équipe… ») ; retiré des fiches | grep dist : /contact seule |
| 20 | F2 | H1 en cinq lignes à 390/360, « à Namur » seul à 1024 | **fait** : `clamp(1.875rem, …, 3.25rem)`, chasse 112 % sous 600 px, 28 px sous 380 px | 390 : 4 lignes ; 360 : 4 lignes ; 1024 : 3 lignes (« d’entreprise à Namur ») |
| 6, 22 | F3 | Flèche de « Jean-Marc Seghers » seule | **fait** : dernier mot et flèche insécables, nom en bloc | flèche et dernier mot sur la même ligne (y égal), 1440/390/360, accueil et /cabinet |
| 7, 23 | F3 | 23 en 2025 contre registre (28) | **fait** : « Le registre des opérations annoncées par le cabinet en 2026 (28) » | grep dist |
| 24 | F3 | /cabinet : grille des huit sans titre | **fait** : « Le reste de l’équipe » | `.reste` présent |
| 25 | F3 | « +32(0)471561928 » | **fait** : « (0) » retiré avant mise en forme | « +32 471 56 19 28 » |
| 8 | F3 | « Chiffre déclaré par le cabinet » absent | **non fait** : retiré par la revue de collection (méta-discours) ; arbitrage requis | — |
| 9 | F3 | Écarts au cahier issus des révisions | **non fait** : choix des révisions précédentes, consignés | — |
| 19 | F2 | (doublon de 2) | voir 2 | — |

Numérotation : ordre de la liste du verdict (1 à 28 ; 19 et 26-28 = items 19, 25 de la seconde moitié). WARN page-pauvre :
fiches de personne et fiches minces, sans autre donnée réelle au dossier.
