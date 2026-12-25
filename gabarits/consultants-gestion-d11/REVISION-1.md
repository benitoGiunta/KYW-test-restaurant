# REVISION-1 · consultants-gestion-d11 (jury p1, A_REVISER 5,6)

Build OK (`pnpm build:site gabarits/consultants-gestion-d11`). `controle-gabarit` : **0 FAIL**, 7 WARN page-pauvre
(fiches à 205-232 mots, seuil 300 ; le cahier veut des fiches courtes) → `qa/controle-revision.json`.
Preuves : script Playwright `<scratchpad>/consultants-gestion-r1/mesure.mjs` (port 5500), greps sur `dist/gabarits/consultants-gestion-d11/`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 10, 5 | F0/F3 | « Premier contact » sans texte | fait : `texteTemps()` lit `m.texte` (description du dossier) puis la glose | grep « Que vous soyez déjà » dans cabinet/ et expertises/evaluation/ |
| 1 | F1 | alt « Portrait de X » | fait : `Personne.astro` laisse `Photo` prendre le `sujet` d'actifs.json (rôle compris) | alt mesuré « Portrait noir et blanc de David Franeau, associé chez CLOSING… » ; 0 « Portrait de » dans dist |
| 11, 13, 4 | F1/F2 | équipe trouée à 1440, trois fiches sans bio | fait : une personne par rangée (portrait col. 1-4, parcours col. 5-12, 17 px, 64ch) ; les trois sans parcours en liste compacte « Aussi dans l'équipe » (nom, rôle, LinkedIn) | x des 8 portraits = 80 à 1440 ; liste = Bethume, Pirotte, Peters |
| 12 | F1 | 23 FUSACQ / 28 opérations / 2026 | fait : année retirée partout (date de collecte, non vérifiable) ; « 23 » libellé « classement FUSACQ 2025… ; chiffre déclaré » ; registre = « 28 opérations annoncées par le cabinet sur son site, sans date vérifiée » + décompte par type | 0 « 2026 » dans le HTML ; capture accueil-chiffre |
| 14 | F1 | expertises sans signe de lien | fait : flèche verte `→` après chaque `a.ligne__nom`, qui avance au survol/focus (en plus du filet vert existant) | `::after` content = « → » ; captures |
| 15, 7 | F1/F3 | signature : texte figé, cinq vignettes grises illisibles, bas vide | fait dans le système : l'index devient le dossier en cinq volets (grand chiffre slab, volets passés en encre, courant en vert), sans aucun texte d'atout (ne dévoile plus la bascule) ; le bouton « Demander un entretien » bascule sous la phrase à 5/5 | 0 % : `1* 2 3 4 5`, bouton caché ; 50 % : `1+ 2+ 3*` ; 100 % : `5*`, `est-fini`, bouton visible y 732-780 |
| 6 | F3 | pas de bouton sous le dernier atout | fait (voir 15) | idem |
| 16 | F1 | aucun moment visuel | fait : « 23 » composé en grand (slab vert 11 rem) à l'accueil ; frise du registre (28 cases par type) sur études de cas | captures accueil-chiffre, cas-frise |
| 17, 9 | F2/F3 | études de cas : prose sans repère, très long à 390 | fait : sommaire des 9 cas en tête, fiche (type, secteur, client) sous chaque titre, contexte replié (`details`) | 9 `details` ; 390 sans débord |
| 18 | F2 | « a eu le plaisir / est ravi » en grand vert | fait : `faits()` réécrit en « a accompagné » ; titre « Le mandat » ; texte en encre | 0 formule dans etudes-de-cas/ et expertises/cession/ |
| 19 | F2 | vert en paragraphes entiers | fait : `.bascule` et cran actif en encre ; vert = boutons, compteurs, titres repères | base.css § Révision 1 |
| 20 | F2 | formulaire sous le premier écran | fait : titre et formulaire dans une même grille (titre col. 1-5, formulaire col. 7-12) | form y = 167 à 1440 (contact, proposition) ; 446 / 469 à 390 |
| 2 | F2 | blocs « repères » génériques | fait : supprimés (`reperes.ts` ne garde que les gloses) | 0 « Les questions à poser » |
| 21 | F2 | fiches courtes, « Où cela s'inscrit » recopié | fait en partie : bloc condensé en frise des cinq titres + phrase du premier contact + lien vers /cabinet ; ajout des expertises voisines avec leur question et, pour les fiches sans cas, trois transactions du cabinet (une par type, présentées comme telles). **Livrables et durée non ajoutés : `null` au dossier** → `client/a-demander-au-client.md` | fiches 205-232 mots (0 FAIL) |
| 3 | F2 | glose « Mise en œuvre » engageante | fait : « Contacts, échanges et négociations, jusqu'aux conventions qui fixent l'accord. » | 0 « Nous faisons avancer » |
| 22 | F2 | textes secondaires petits | fait : `.ligne__detail` ≥ 17 px, corps 17 px ≥ 1280, bios 17 px / 64ch | base.css |
| 23 | F3 | 360 : trois boutons collés | fait : « Appeler » en icône ≤ 400 px (nom accessible gardé) | 360 : appel 144-188, nom finit à 96, sw 360 |
| 25 | F3 | formats de téléphone, « linkedin » | fait : `telAffiche()` au format national (0476 76 76 00, 081 41 29 23) ; réseaux en capitales | 0 « 0476767600 », 0 « >linkedin< » |
| 8 | F3 | « Appeler » sans numéro à 1024/390 | non fait : à 1024 le numéro tronquait le nom (choix de phase 2) ; à 390, icône (23) |
| 24 | F3 | bande sombre sous le pied en réduit | non fait : non reproduite ici, probable effet de capture (non prioritaire) |

Accueil : `phrases-copiees-accueil` évité en affichant le type d'opération (et non le secteur) dans la liste des clients.
`apercu.png` recopié (haut de l'accueil changé : index en volets).
