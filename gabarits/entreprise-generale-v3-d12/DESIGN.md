# DESIGN · d12 « Bandes pleine largeur »

## Concept
Une suite de tirages grand format accrochés l'un sous l'autre. Signature (phase 2) : la bande de service au centre de
l'écran s'agrandit (40 → 56 vh) et révèle résumé et lien. Verbe : agrandir. Gamme G2, parcours V5 puis V2.

## Système
- Palette : bleu franc #1F3FBF (blocs, intertitres), bleu nuit #13256E (voile, devis), blanc cassé #F6F5F0, bleu clair #9FB3F0 (réservé aux filets et survols, phase 2).
- Typo : Albert Sans variable (Google Fonts, un fichier, 400-800) ; titres 800, interlettrage -0,02em (seuil du contrôle), texte 400 à 17-19 px.
- Grille 80rem ; texte des bandes à gauche puis à droite en alternance ; rayon 0. Mouvement M1 (CSS + IntersectionObserver).

## Wireframes
```
Accueil   [aplat bleu : h1 | sous-titre + 2 boutons ]   Service   [bande photo 56vh : h1, résumé, devis]
          [bande photo terrasse-03 (panoramique)   ]             [titre | pour quels projets        ]
          [== Construire (aplat bleu) ==           ]             [titre | postes compris            ]
          [bande photo  NOM                        ]             [déroulé 3 étapes, devis sur Échange]
          [bande photo                        NOM  ]             [réalisations liées, question, appel]
          (Rénover, Aménager : idem)                   Fiche     [bande meilleure photo nette ou aplat]
          [réalisations 3 x 2 sur blanc cassé      ]             [contexte, postes, séquence ou galerie]
          [2 engagements sur blanc]                              [déroulé si pas de séquence, liées, appel]
          [devis sur bleu nuit : texte | formulaire]   Index     [bande titre, filtres, 1 grande + 3, ...]
Services  [bande titre ; 3 catégories titre | liste]   Contact   [bande titre ; coordonnées | formulaire]
404       [aplat bleu : phrase, six services, liens]
```

## Test de généricité
Six bandes = six services et six photos du client ; une autre entreprise aurait d'autres images et d'autres noms.

## Consignes du cahier
| Consigne | Tenue |
|---|---|
| h1 exact, « depuis 2010 » | `index.astro`, depuis `entreprise.fondee` |
| une seule bande agrandie, noms lisibles | `BandesServices.astro`, classe `est-active` unique (centre de la fenêtre ou survol), aucune sur un intertitre |
| un plan par section (R8) | aplats bleu franc, photos, blanc cassé, blanc, bleu nuit |
| contraste sur voile | 0,54 sous le nom (grand texte, ≥ 3:1 sur blanc pur), 0,66 sous résumé et lien (≥ 4,5:1), 0,16 côté photo ; écart : plus dense que les 35 % du cahier |
| pas de CLS | la boîte de bande ne change pas ; scène débordante découverte par `clip-path` |
| sans JS / mouvement réduit | bandes 48 vh, résumé et lien visibles ; < 900 px : 36 vh, résumé visible |
| photos des bandes | `data/photos.ts` (neuf-07, annexe-05, transformation-08, neuf-08, sanitaire-05, terrasse-03 ; révision finale : ouvrages montés et fermés) |
| bande agrandie : résumé et lien seuls | écart avec `conversion` (devis dans la bande) : la consigne critique l'emporte ; devis pré-rempli sur les pages service (`?service=id`) |
| colonnes du nom | cahier : 7 colonnes ; nom élargi à 11,5em (les noms longs tiendraient sur trois lignes), corps `min(8vw, 11.5vh)` |

## Règles v3
| Règle | Où |
|---|---|
| R1 | bandes dès le 2e écran, `data/categories.ts`, liens vers les six pages, « Services » en navigation |
| R2 | ouverture (révision finale) : aplat bleu (h1, sous-titre, 2 boutons, filet, index des services) avec la grange refermée transformation-03 en cadre portrait à droite (≤ 500 px, largeur_max) ; sous 900 px, photo au-dessus ; 1 photo, 1 h1, 2 boutons |
| R3 | signature majeure dans les bandes ; échos : `Tete.astro`, aplats bleus, alternance |
| R4 | agrandissement → résumé + lien (1 procédé) |
| R5 | `Sequence.astro` (garage-et-piscine, batiment-en-pierre), `Deroule.astro` |
| R6 | pages service et fiche en sections à intertitre |
| R7 | `RangeeRealisations` en grille 3 x 2 (classe `rea-grille` ; `grille` est prise par base.css) |
| R9 | `.insecable` sur téléphone et adresse |
| R10 | cinq segments par les six bandes et six réalisations |
| R11 | aucune légende dans les galeries, `alt` = sujet d'actifs.json |
