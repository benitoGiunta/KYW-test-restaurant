# Révision final 2 · entreprise-generale-v3-d06 (jury final 2, 26/12/2026)

Entrée : verdict calculé (`JURY-final2.md`, A_REVISER, note stricte 7,1), `jury/final/PREUVES.md`, `jury/final/CRITIQUE.md`.
Contrôle final (`qa/controle-revision.json`, port 6370) : **0 FAIL**, 6 WARN (page-pauvre 5, phrases-copiees-accueil 1 :
socle) ; avant : 0 FAIL, 11 WARN (page-pauvre 10).

## Arbitrages
- **Récit des fiches (F1 #9)** : commune, année, durée, difficulté, solution sont `null` au dossier (règle 2 du rôle :
  ni réclamés ni inventés). Le bloc « Le chantier » est recomposé avec ce que le dossier sait : « Au départ » (sujet de
  la vue « Avant travaux » quand il y en a une), « Le projet » (texte du dossier, métiers vus sur les photos),
  « À l'arrivée » (sujet de la vue `phase: fini`), et la liste des travaux dans une colonne à côté. Données ajoutées à
  `data/portfolio-entreprise-generale-v3/client/a-demander-au-client.md`.
- **Héros d'accueil « banal » (F1 #10)** : `photo_ouverture` du cahier (transformation-08) est opposable et a été
  rétablie par la revue de collection ; gardée. Les autres photos citées sont traitées (voir #10).
- **Légendes « Pendant le chantier »** : retirées en révision 2 parce qu'elles tombaient sur des vues finies. Remises
  seulement quand le sujet dit l'inachevé (gros œuvre, fouilles, coulée, élévation, coffrage, non posé, en cours…),
  « Avant les travaux » sur les vues avant, « Travaux terminés » sur `phase: fini` ; transformation-08 n'est jamais
  légendée.
- **Envoi réel du formulaire (F2 #16, F3 #7)** : aucun point d'envoi au dossier, le Formulaire est du socle commun ;
  non fait (déjà demandé au client) ; « Copier ma demande » reste en place.

## Corrections
| # | Niv. | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 design | Galeries minuscules (combles, annexe bois) | Fait : les vues de `largeur_max` effective < 400 px (floues 320, 200) quittent la grille et passent dans la colonne « Le chantier », à côté du texte, à largeur commune. | 1440 : combles 2 vues 200/200 dans une colonne de 513 px ; annexe bois 320/320 ; plus de section « En photos » vide aux deux tiers. |
| 2 | F2 design | Rénovation sur transformation-07 (cartons) | Fait : `PHOTO_SERVICE.renovation` = transformation-08 (longère rénovée, nette ; légende aucune). | build ; vignettes /services/ inchangées (borne commune 700). |
| 3 | F2 contenu | « Eric Depasse » deux fois à l'accueil | Fait : h2 « Une petite équipe, chaque jour sur le chantier » ; nom gardé dans la réponse « Qui suit le chantier ? ». | innerText accueil : 1 occurrence (1440 et 390). |
| 4 | F3 design | garage-piscine-04 à 666 px pour 600 | Fait : cadre `max-width: 600px`, ratio 16:9 (= source, plus d'agrandissement par cover), `sizes` borné. | largeur rendue 600 (1440), 357 (390). |
| 5 | F3 design | renovation-03 sombre en carte | Non fait : déjà éclaircie sur la fiche ; seule vue finie des combles (photo nette demandée au client). | — |
| 6 | F3 design | garage-et-piscine 2×2 sans ordre | Fait : galerie dans l'ordre du chantier (avant, pendant, fini), cadres 4:3 identiques, légende d'étape. | 4 vues 581 px, légendes « Pendant le chantier · Terrassement… / Deux ouvriers… / Dalle… / Mur en blocs ». |
| 7 | F3 usab. | mailto sans réception | Non fait (socle, donnée absente). | — |
| 8 | F3 contenu | page-pauvre ×10 | Amélioré par le récit et les légendes : 5 WARN restants. | fiches 224 à 286 mots (avant 181 à 222). |
| 9 | F1 contenu | Fiches sans histoire | Fait en partie (voir Arbitrages) : Au départ / Le projet / À l'arrivée + travaux en colonne. | 9 fiches ; capture DOM : `.fiche__recit` 719 px + `.fiche__cote` 513 px à 1440. |
| 10 | F1 design | Photos faibles | Fait en partie : toiture-facade passe du gros plan de lames flou (annexe-08) à transformation-02 (façade en cours d'isolation, vue large, nette) ; terrasse-01/02/03 et transformation-02 avivées (`img.avivee`, contraste 1,14, saturation 1,12, aucun fichier retouché) ; vignette Rénovation sans gravats (#2). Héros d'accueil : cahier. | build, classe `avivee` posée par `Photo.astro` (table `AVIVER`). |
| 11 | F2 design | Galeries bancales | Fait : une seule grille 4:3 sur 6 colonnes, dernière rangée étendue (5 vues → 3 + 2), grille bornée pour qu'aucune case ne dépasse sa `largeur_max` ; légendes Avant / Pendant / Terminés + sujet. | 1440 : pierre 481/481 (bornée 500), maison brique et annexe brique 4 × 637, terrasses et abords 3 × 412, salle de bain 2 × 637 ; 390 : 357 px partout, scrollWidth 390. |
| 12 | F2 contenu | Questions hors sujet | Fait : « Faut-il un permis ? » retiré du neuf, des abords et de la toiture ; intérieur sans « avant de rénover » ni l'annexe (préparer sa demande, fin de chantier) ; fiches du neuf : préparer sa demande, fin de chantier. | `src/data/pages.ts` (QUESTIONS, CONSEILS). |
| 13 | F2 design | Vides à 1440 | Fait pour « Le chantier » (deux colonnes 7/5, colonne de travaux sur fond ombré à filet or). « Chantiers de ce métier » à deux cartes : non repris (budget de réponses). | mesures #9. |
| 14 | F2 usab. | Aménager au 3e écran (390) | Fait : photos des aplats 2 et 3 en bande 16:7 (≤ 30 svh), première en 4:3 sous 900 px. | Haut de l'aplat Aménager à 390 : 1682 → 1503 px (2e écran). |
| 15 | F2 techn. | Bandeau « Aménager » qui pâlit | Fait : la tranche n'a plus de fondu d'opacité ; elle reste opaque et s'efface d'un coup (`steps(1, end)`) quand son aplat est posé. | opacité des tranches 1,00 ou masquée à 0/15/30/45/60/75/90/100 % de la course, à 1440×900, 1366×768, 1280×720 ; recouvrement d'un bouton par une tranche (elementFromPoint) : 0 sauf un instant en vol à 30 % à 1440×900. |
| 16 | F2 usab. | Envoi réel | Non fait (voir Arbitrages). | — |
| 17 | F2 usab. | Filtre Toiture, libellés | Fait : filtre par service et par métiers vus sur les photos (`data-services`), 6 filtres ; libellés de type = noms des services (« Extensions et annexes »…). | filtre Toiture : 2 lignes ; « Extension » seul : 0 occurrence à l'accueil. |
| 18 | F2 contenu | Valeurs abstraites | Fait : trois faits du dossier (fondateur bachelier en construction présent sur chantier avec deux ouvriers et un apprenti ; inscription BCE et TVA depuis 2010 ; capacités entrepreneuriales enregistrées). Repli sur les engagements si les faits manquent. | h3 lus à 1440. |
| 19 | F3 design | Rénover plus riche que les autres | Non fait (structure de la signature, budget). | — |
| 20 | F1 design | R8 site cru | Fait en partie : relief des fiches (colonne ombrée à filet or et ombre, galerie régulière), photos avivées, plus de grandes plages vides ; le reste de la structure (alternance des fonds) était déjà en place. | — |

## Fin
Build `scripts/build-site.mjs`, élagage, `controle-gabarit.mjs` : 20 pages, 0 FAIL, 6 WARN. `apercu.png` non recopié
(haut de l'accueil à 1440 inchangé).
