# Révision final 2 · entreprise-generale-v2-d09 (suite de JURY-final2)

Build : `node scripts/build-site.mjs gabarits/entreprise-generale-v2-d09` OK. `qa/controle-revision.json` : **0 FAIL**,
27 WARN (page-pauvre 16, phrases-copiees-accueil 10, cliche-metier 1). Un FAIL debordement-horizontal @360 apparu en
cours (épinglage, voir 11) a été reproduit puis corrigé. Mesures : Playwright, port 6336, scratchpad `entreprise-generale-v2-d09r/`.
La hausse des phrases copiées (2 → 10) vient des légendes, désormais tirées du sujet de chaque photo : une même photo
porte la même légende sur l'accueil et sur sa page de service ou sa fiche (donnée identique, pas un texte recopié).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Horaires inventés | FAIT | `Horaires.astro` : statut supprimé, jours sans plage publiée retirés. grep « fermé / Fermé, ouvre » dans dist (accueil, devis, zone) : 0. Pied : « du lundi au vendredi / 8 h – 19 h ». |
| 2, 12 | F1 | Légendes « Fin de chantier » seules | FAIT | `sujetCourt()` + `legende()` (d09.ts), utilisés par Triptyque et Figure : chaque photo = ouvrage et matériau (début du sujet d'actifs.json) + étape. Ex. « Dalle de béton fraîchement coulée, chantier en cours ». |
| 3 | F1 | annexe-05 à 384 px | FAIT | Vignettes en colonnes de 320 px max (3 × 320 centrées à 1440, 320 à 390) ; mesuré : 9 × 320 px à 1440 et 390. |
| 11, 5 | F1/F2 | Ouverture lisible | FAIT | Départ à 60° (volets repliés, dos lisibles : « Pavage et dallage », « Terrasse en pierre… »), section du premier écran épinglée, ouverture sur 35 % de la hauteur de fenêtre : --a 60° / 120° / 180° à 0 / 17,5 / 35 % (1440 et 390), h1 immobile (top 158 px à 1440, 99 px à 390) pendant toute la course. |
| 14 | F1 | Hero hors grille | FAIT | En-tête du hero et triptyque sur `.enveloppe` / `--largeur` : x du h1 = x du triptyque = x du logo = 120 px à 1440. Triptyque 1200 px, bas à 780/900. |
| 15 | F1 | Lamelles à 390 | FAIT | Sous 768 px, premier écran : photo centrale pleine largeur en 4:3 (357 × 268 au lieu de 357 × 178), volets larges de sa moitié articulés aux bords de l'écran, repliés sur elle au départ (dos lisible), sortent du cadre en s'ouvrant (`overflow: clip`). Réserve de perspective 9cqi. scrollWidth 390. |
| 13 | F1 | Avant/après dans le désordre | FAIT | `ordre()` : avant, pendant, après de gauche à droite ; `data-chrono` garde cet ordre à l'empilement sous 768 px ; l'étape est écrite dans chaque légende. |
| 16 | F2 | Bouton « Voir les 3 photos » | FAIT | Libellé « Ouvrir les volets » (état réellement replié à 60°), masqué une fois les volets ouverts par le défilement ; nom flottant « Aménagements extérieurs » retiré du hero. |
| 22 | F2 | Pas de téléphone au premier écran | FAIT (partiel) | « Appeler le 0479 25 26 16 » à côté du bouton du hero. Pas dans l'en-tête (chevauchement à 390 déjà mesuré en révision 2) ; le bouton principal reste celui du cahier. |
| 6 | F2 | « Les chantiers se répartissent » | FAIT | « L'entreprise intervient à Malonne et environs, dans la province de Namur, en Hainaut et en Brabant wallon. » |
| 7 | F2 | Comptes de photos ; fiche pierre contradictoire | FAIT | grep « N photo(s) / ouvrages en photos / Voir les 3 photos » dans dist : 0. Ligne « Étapes » retirée ; « Ouvrages » devenu une phrase dans l'ordre du chantier : « Dans l'ordre du chantier : façade de la grange en cours d'isolation et grange rénovée. » |
| 18 | F2 | Énumération à points-virgules, « wc » | FAIT | Phrase unique (ci-dessus) ; inclus des services liés : seule la première lettre passe en minuscule (« couverture EPDM », « Eternit », « WC »). Le récit demande / travaux / résultat n'est pas écrit : la demande du client n'est pas au dossier (déjà dans a-demander-au-client.md). |
| 8 | F3 | Casse EPDM / Eternit | FAIT | voir 18. |
| 19 | F2 | « Autres vues du chantier » sur le tableau | FAIT | Tableau titré « La fiche » ; « Autres vues du chantier » au-dessus des photos ; vue unique en pleine colonne. |
| 21 | F2 | Ouvrage à une photo calé à gauche | FAIT | `.ouvrage--une` : texte et photo côte à côte dès 900 px. |
| 9, 25 | F3 | « 8 h – 19 h » coupé à 1024 | FAIT | `white-space: nowrap` sur les heures, ligne en bloc dans le pied. |
| 10 | F3 | « fin de chantier » jugée sur photo | NON FAIT | L'étape reste, mais chaque légende porte désormais le sujet qui la fonde (« abords en terre », « sol en panneaux bruts »). |
| 4 | F2 | Index sans triptyques | NON FAIT | Budget de la passe consacré aux F0/F1 ; à reprendre en finition (une rangée triptyque par type). |
| 17 | F2 | Rythme de l'accueil | PARTIEL | Grille des réalisations resserrée (320 px) ; un seul index des services et un triptyque dominant : non faits. |
| 20 | F2 | Forme mobile du volet hors hero | NON FAIT | Les fiches et ouvrages restent empilés sous 768 px. |
| 23 | F2 | Entreprise : portrait | NON FAIT | Aucun portrait au dossier (consigne : aucun visage) ; engagements non réécrits. |
| 24 | F2 | Schéma de zone | NON FAIT | Aucune commune de chantier au dossier ; un schéma des provinces reste possible en finition. |
| 26, 27 | F3 | Devis à 1440, vignettes faibles | NON FAIT | Hors budget (F3). |

`apercu.png` recopié (haut d'accueil changé). `dist/` non commité (rôle clôture).
