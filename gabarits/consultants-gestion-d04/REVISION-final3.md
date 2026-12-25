# Révision finale 3 · consultants-gestion-d04 (25/12/2026)

Verdict recopié dans `JURY-final3.md` (A_REVISER, note stricte 7). Build : `scripts/build-site.mjs gabarits/consultants-gestion-d04`.
Contrôle : `qa/controle-revision.json`, **15 pages, 0 FAIL, 0 WARN** (avant : 0 FAIL, 5 WARN page-pauvre).
Sondes : script Playwright maison (accueil à 5 tailles et course 25/50/75 %, études de cas à 1440/1024/390/360, fiche
cession, contact), captures ciblées en planche ; 0 pageerror.

## F0 / F1
| # | Correction | État | Preuve |
|---|---|---|---|
| F0 contenu | « Votre interlocuteur » sur évaluation, montage, reporting, transmission familiale | **Fait** : bloc retiré, `interlocuteurs` supprimé de `contenu.ts` (aucune affectation au dossier) ; l'équipe reste sur /cabinet. `a-demander-au-client.md` (l. 93) mis à jour. | grep « Votre interlocuteur » dans dist : 0 |
| F1 design | Études de cas : verbe posé sur le filet entre deux opérations | **Fait** : en-tête de paire `.paire-tete` (sur-titre, nom, témoin) ; en bureau le verbe se pose au bas de la ligne des noms, à cheval sur la ligne de partage (gouttière 7,5rem de part et d'autre, boîte 13rem) ; colonne droite ouverte par « Après » pour aligner les deux noms. Même chose pour le cas des fiches. | Sonde 1440/1024 : verbe entre y = 18 et 52 px du haut du nom (nom 52 px), repreneur à y = 19 ; 0 recouvrement texte/verbe (bord droit du texte 174-385 px, verbe à 407-471 px à 1024) |
| F1 usabilité | Filtres coupés à 390/360 | **Fait** : défilement horizontal retiré, les filtres passent à la ligne | Sonde : bords droits 107-345 px à 390, 107-240 px à 360 ; scrollWidth = largeur |
| F1 contenu | « Avant » = description du service (conseil, levée, reporting) | **Fait** : `avant` dans `contenu.ts` pour les 8 fiches : situation du dirigeant avant d'agir + « Les questions qui se posent » (cession, acquisition, levée, conseil ; les 4 autres gardent leur liste de questions existante). L'ancien texte descriptif passe dans « Avec Closing ». | Capture levée de fonds et reporting 1440 |

## F2
| Correction | État | Preuve / raison |
|---|---|---|
| Accueil : repreneur sous le pli à 1366×768, 1280×720, 1024×768 | **Fait** : sous 860 px de haut, prénom et nom sur une ligne, corps lié à `svh` | Bas du nom du repreneur : 685/768, 667/720, 682/800, 646/768 ; 896/900 à 1440 (inchangé) |
| « D'autres opérations » sans verbe ni repreneur | **Fait** : chaque ligne « entreprise, verbe (bloc framboise), repreneur » puis nature · secteur | Capture ; contraste du verbe repris en bloc framboise à texte ivoire (FAIL contraste au premier essai) |
| Épinglés 25/75 % : repreneur à demi effacé | **Fait** : la passation qui devient active joue sa transition en 1,1 s jusqu'à l'état complet (`passations.ts`), plus d'état intermédiaire figé au défilement | Sonde 25/50/75 % (1440×900, 1280×720) après 1,5 s : --t = 1, opacité du repreneur 1, « Le rôle après » 1 |
| Contact : moitié gauche vide à la 3e vue | **Fait** : colonne des coordonnées en `.collant` (comme /proposition) | Sonde 1440×1024 : colonne visible aux vues 1, 2, 3 (haut 495, 108, 43 ; bas ≤ bas du formulaire) |
| Cabinet : « reconnue pour : » coupée de sa liste | **Fait** : bloc `.atouts` en `column-span: all`, liste en deux colonnes sous sa phrase, majuscule initiale | Capture 1440 |
| Fiches : « Avant » court face à la colonne encre | **Fait** par la situation + questions | Fiche cession 1440 : colonnes 674 / 674 px |
| Études de cas : société à gauche, personne à droite | **Fait** pour 5 cas où la source nomme le cédant (`casCedants` : famille Legrain, Pascale Azzam, Yves Dauginet, Petros Ioannou, Fabrice Nibus) avec un verbe dont il est le sujet ; l'entreprise passe en sur-titre, le rôle du cabinet en légende (petit, discret) sous la paire. R-Medic, SI-HBEL, Houppe, Solidfog gardent l'entreprise comme sujet (pas de cédant unique nommé). | Capture 1440 et 390 |
| « la main passe » entre Avant et Avec Closing | **Fait** : témoin retiré des fiches, réservé aux paires de noms réelles | grep dist |
| Huit fiches au même gabarit | **Non fait** : donner « son opération réelle en grand » demande un cas par fiche, absent du dossier pour évaluation, montage, reporting et transmission familiale (déjà demandé au client, l. 93 et 123) ; fusionner les fiches changerait l'arborescence du cahier. Les fiches se distinguent désormais par leur situation et leurs questions propres. | — |
| Cinq fiches sous 300 mots | **Fait** : situation + questions, et « Le bon moment » (conseil générique, sans délai, livrable ni prix) sur évaluation, montage, reporting, transmission. Livrables et durée type restent à demander (déjà listés). | Contrôle : 0 WARN page-pauvre |
| « Lire la suite : l'entreprise » | **Fait** : « Lire le cas Yvelec » (nom du cas) | grep dist |

## F3
| Correction | État |
|---|---|
| Scène à 25 % : repreneur gris pâle | Fait (même correction que les épinglés) |
| Fiche cession : « Avant » de trois lignes | Fait (situation + questions) ; bas des pans de la scène : non traité |
| Filtres à 360 | Fait (F1) |
| Trois passations au lieu de cinq ; publications sans lien | Non fait : écart connu, URL déjà demandées au client (l. 82) |
| Portrait de l'interlocuteur à 390 | Sans objet (bloc retiré) |
| Portraits orphelins (11) | Non fait : 11 portraits, rangée orpheline inévitable sans hiérarchie d'associés (plus d'une ligne) |
| Encadré « Au registre » gris-vert | Fait : tableau à filets sur le fond de page |
| Compteur « 1 / 3 » minuscule | Fait en partie : agrandi (t-m, traits 3,5rem × 6 px) ; non rapproché des noms |
| 404 : « de l'autre côté » deux fois | Fait : phrase retirée du chapeau |

apercu.png non recopié : le haut de l'accueil à 1440×900 est inchangé (seuls les écrans de moins de 860 px de haut changent).
