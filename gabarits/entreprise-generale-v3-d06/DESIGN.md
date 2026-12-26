# d06 « Aplats de métier » · entreprise générale v3

## Concept
Idée : les intercalaires de couleur d'un dossier. Le premier écran est le premier aplat (Rénover, sapin) ; Construire
(brique) puis Aménager (ardoise) le recouvrent. Métaphore : dossier d'entreprise. Verbe : empiler. Émotion : sincérité.
Voix : complice (C3), phrases courtes, « vous » et « nous », aucun credo en titre.
Étalon : dwell.au (un message par grand aplat) ; zzdp.nl (aplats francs) ; lpas.com (un panneau par type de travaux).
Test de généricité : trois couleurs rangeant les six métiers de l'entreprise, sa longère en brique au premier écran.

## Système
- Palette : crème #F4F1E4, crème ombrée #E9E4CF, sapin #1F4A3A (Rénover), brique #8C3B26 (Construire), ardoise
  #33475B (Aménager), or #C9A13A (filets seulement), encre #1E1C18. Jetons : `src/styles/tokens.css`.
- Typo : Literata 400-600 (opsz 72, -0,01em), Work Sans 400-500 ; un fichier variable par famille (`public/fonts`).
- Grille : 82rem ; aplats 7 / 4 colonnes, photo 4:5 à droite. Rayon 0. Relief : ombre douce au bord supérieur.
- Mouvement (code M1, aucun moteur) : une scène collante (≥ 900 × 620, mouvement permis, `animation-timeline` connu) ;
  Construire puis Aménager montent par `view-timeline` CSS (pas 58 svh + palier 10 svh, repos 6 svh : course 142 vh,
  ≤ 150 ; le cahier disait 75 vh par aplat, ramené pour tenir le plafond). L'aplat recouvert recule (échelle 0,955,
  bords crème ombrée : la pile se lit), le contenu suit le papier avec un léger retard, le filet or de l'onglet se tire
  en fin de pose. Ombre de bord apparue avec l'aplat (aucun liseré sombre au premier écran). Clavier : le focus sur un
  aplat amène la course dessus. 390, tablette, mouvement réduit, navigateur sans timeline : sections successives ;
  entrées M1 décalées des noms et photos (premier aplat au chargement, photo LCP jamais masquée). Engagements : filet
  or tiré à l'entrée (`view()`, départ visible à 25 %). Survols : soulignement or des noms, bouton clair inversé.

## Wireframes
```
Accueil                              /services/                    /services/[id]/
[en-tête crème: nom | nav tel devis] [titre + une phrase]          [APLAT cat: ariane, NOM, résumé, devis | 4:5]
[SAPIN h1, sous-titre        |4:5 ]  [bande cat. RÉNOVER]          [crème: Pour quels projets (une ligne/inclus)]
[      « Rénover », 2 noms,  |    ]  [photo|photo / nom / inclus]  [crème ombrée: Deroule, devis sur Échange]
[      devis                      ]  [bande CONSTRUIRE] ...        [crème: chantiers de ce métier (rangée)]
[BRIQUE  Construire : idem        ]  [bande AMÉNAGER] ...          [APLAT cat: appel]
[ARDOISE Aménager : idem          ]  [plusieurs travaux + devis]
[crème: rangée de 6 réalisations  ]
[sapin: engagements, une ligne/u  ]  /realisations/                /realisations/[slug]/
[crème: coordonnées | formulaire  ]  [titre, filtre par service]   [APLAT cat: NOM, service lié, résumé | 4:5]
                                     [registre : vignette liserée, [crème: Le chantier + travaux faits]
/contact/                             réalisation, service]        [ombrée: En photos (grille 3)]
[SAPIN coordonnées | feuille crème]  [sapin: appel]                [ombrée: chantiers voisins] [APLAT: appel]
404 : [ARDOISE phrase, six services, devis]
```

## Consignes du cahier
h1 exact, 4,5 vw, plus grand texte (noms : 2,8 vw sur le 1er aplat, 4,25 vw ensuite) ; aucun compteur ni numéro sur
aplats et engagements (« Étape n sur 3 » de `Deroule` = vraie séquence) ; résumé = `services[].resume` ; or en filets ;
transformation-08 jamais dite terminée ; téléphone dans l'en-tête (`appeler`), `.tel` insécable ; photos floues
repoussées en fin de série (`charger.ts`, champ `floue`) ; devis pré-rempli par `?travaux=<id>` (`PreRemplir`).
Écart : la règle générale « photo d'ouvrage terminé sur la moitié de la largeur » cède au cahier (photo 4:5 sur 4
colonnes, transformation-08, validée par la critique). /realisations/ est un registre à colonnes (R7) et non une grille.

## R1 à R11
| R | Où c'est tenu |
| --- | --- |
| R1 | `Aplats.astro` (variante de Services) : 2 services à l'écran 1, 6 liens sur l'accueil ; « Services » en nav. |
| R2 | 1er écran : 1 image, h1 + h2, un appel ; textes ≥ 16 px. |
| R3 | Recouvrement sur l'accueil seulement ; ailleurs couleur, liseré, 4:5, ombre. |
| R4 | Le recouvrement révèle la catégorie suivante (services, résumé, photo). |
| R5 | `Deroule.astro` sur les pages service. `Sequence` : à décider en 2b (deux phases seulement dans les données). |
| R6 | `services/[id]`, `realisations/[slug]` : sections à plans distincts. |
| R7 | `RangeeRealisations` (6, titre seul) ; registre filtré à colonnes. |
| R8 | Sapin / brique / ardoise / crème / sapin / crème. |
| R9 | `.tel` nowrap, `.courriel`. |
| R10 | Trois catégories et six services ; rangée : neuf, extension, rénovation, abords. |
| R11 | Légendes d'état seulement (« Pendant le chantier », « Travaux terminés ») ; aucune sur l'accueil. |
