# Révision final 2 · entreprise-generale-v2-d15

Verdict recopié dans `JURY-final2.md` (A_REVISER, stricte 6,75). Mesures : script Playwright (largeur rendue de chaque
image contre la plus grande largeur de son `srcset`, doublons et libellé tronqué du rail, débordement) sur 9 à 11 pages
à 1440, 1024, 390 et 360, avant (`.logs/entreprise-generale-v2-d15rev-m0.log`) et après (`-m1`, `-m2`) ; captures
ciblées relues en planche (accueil au trait de sol 1440 en mouvement normal, haut 1024 et 360, vitrine, combles 1440
et 360, garage 1440, index 360, entreprise 1440, devis 1440).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F1 | Repères du rail décalés (/devis/, /entreprise/), « 3/3 » sur le pied à 390 | fait | ≥ 1280 : le rail n'est plus réparti sur la hauteur (parts proportionnelles retirées) mais un sommaire compact en tête, sans position prétendue face aux blocs ; /devis/ n'a plus de rail (formulaire sur une page : ni compteur ni repères, aussi #25) ; capture entreprise 1440 |
| 2 | F1 | Combles 1440/1024 : portraits collés à gauche | fait (portraits) / en partie (services) | paire de petites photos (`phase__rang--petite`) centrée, chacune à sa largeur_max (200), côte à côte à toutes les largeurs ; photos des services non recomposées (voir #21) |
| 3 | F1 | annexe-05 à 588 px sur l'accueil | fait | vitrine : photos réservées aux vignettes par le cahier (annexe-05, neuf-01) exclues ; vitrine = annexe-04, garage-piscine-08, transformation-03, sanitaire-04 |
| 4 | F1 | renovation-05/-02 à 357/328 px (max 200) | fait | m1 : 0 IMG au-dessus de son plafond à 390/360 ; `Photo.astro` pose `max-width:min(100%, plafond)` et `data-lmax` sur toute image |
| 5 | F2 | transformation-03 à 588 px (max 500) | fait | case de vitrine bornée à largeur_max × (4/3 ÷ ratio) ; m1 : 0 IMG à 1440/1280 |
| 6 | F2 | Trait hachuré sur « Pièce aux murs enduits » | fait | rail ≥ 1280 en colonne opaque (terre-5, filet à droite) : trait, hachures et bandes passent dessous |
| 7 | F2 | Repli « Les 10 métiers… » sans marqueur | fait | résumé souligné + « (afficher la liste) » en accent, masqué une fois ouvert |
| 8 | F2 | Deux repères « murs anciens » | fait | couche de « Rénovation de grange » = « la grange » ; m1 : 0 RAIL-DOUBLON |
| 9 | F2 | « de la fouille aux finitions » sans fouille | fait | la vitrine prend d'abord les chantiers qui ont une photo de fouille (Annexe en brique foncée, Garage et piscine) |
| 10 | F2 | « 25 ans de métier… » sans sujet | fait | « Eric Depasse, fondateur, compte 25 ans de métier et travaille à son compte depuis 2010 ; il est chaque jour sur place… » |
| 11 | F3 | « Pendant les travaux · Grange rénovée » | fait | `etatLegende` : aucun état quand le sujet dit rénovée/terminée/finie |
| 12 | F3 | Commune, année, durée absentes | non fait | données `null` : rien inventé ; ajouté à `client/a-demander-au-client.md` |
| 13 | F3 | Barre tronquée à 360 ; pièces jointes du devis | fait (barre) / non fait (pièces jointes) | barre : plus de « n/N », libellé sur deux ou trois lignes dans une barre de 48 px, repères de 24 px ; m2 : 0 RAIL-TRONQUE ; pièces jointes : composant du socle, laissé tel quel |
| 14 | F3 | Libellé de rail sous le seuil de contraste | fait | colonne opaque sous le rail (« Deux ouvriers » n'est plus sur les hachures) ; WARN contraste absent du contrôle |
| 15 | F1 | Trait du sol et bandes à travers le rail | fait | même correction que #6 ; captures accueil au trait de sol et garage 1440 |
| 16 | F1 | « Murs anciens » deux fois | fait | voir #8 |
| 17 | F1 | « 1/9 ANNEXE B… », « 6/6 MUR EN BLOCS E… » | fait | voir #13 ; capture index 360 : « ANNEXE BARDÉE DE BOIS » entier |
| 18 | F1 | Chapeau gris sur l'arche et le ciel | fait | voile opaque (rgb(30 25 21 / 0,88)) derrière le bloc titre, chapeau #e3dbd0 ; captures 1024 et 360 |
| 19 | F1 | Fiches : photos sans récit, « Pendant les travaux » répété | en partie | légendes de phase : l'état répété est remplacé par le niveau de la coupe lu dans le sujet (« En fond de fouille », « Sous la dalle », « À l'intérieur »…) ; demande, difficulté, solution, résultat : absents du dossier (`contrainte` null), non inventés, demandés au client |
| 20 | F2 | La coupe se dissout sur les pages intérieures | en partie | chaque photo de fiche porte son niveau sur la coupe (#19) ; services non recomposés |
| 21 | F2 | Services 1440 : colonne tassée, aplats vides | non fait | plafond de réponses du rôle ; à reprendre (deux colonnes texte en regard) |
| 22 | F2 | Index : neuf blocs en une colonne | non fait | idem ; le rail donne déjà les ancres par chantier |
| 23 | F2 | Brun sur brun, petits textes gris, champs peu détachés | en partie | `--c-discret` #c9c1b6, filets à 34 %, champs sur terre-0 bordés #c2b9ad ; pas de hors-sol clair (changerait de direction) |
| 24 | F2 | Carte de zone en trois rectangles | non fait | aucun contour au dossier (déjà noté en révision 2) ; demandé au client |
| 25 | F3 | « 1/3 Les travaux » sur le devis | fait | rail retiré du devis, compteur « n/N » retiré partout |
| 26 | F3 | Aucun portrait d'Eric | non fait | aucune photo avec visage au dossier ; demandé au client |
| 27 | F3 | Mettre Garage et piscine à l'accueil | fait | voir #9 (vue : piscine finie, garage-piscine-08) |
| 28 | F3 | Fil d'Ariane sur deux lignes à 360 | fait | < 480 px : seul le parent est affiché |

## Fin
- Build OK (`scripts/build-site.mjs gabarits/entreprise-generale-v2-d15`, 21 pages).
- Mesures après : 0 image au-dessus de son plafond, 0 doublon et 0 libellé tronqué du rail, 0 débordement (1440, 1024,
  390, 360 ; `.logs/entreprise-generale-v2-d15rev-m1.log`, `-m2`, `-m3`).
- controle-gabarit (`qa/controle-revision.json`) : **0 FAIL**, 16 WARN (page-pauvre 15 : cibles courtes du cahier ;
  cliche-metier 1 : « devis gratuit », fait du client). Un premier passage avec des repères de barre de 16 px donnait
  18 WARN cible-trop-petite et des légendes de fiche sans préfixe donnaient phrases-copiees-accueil (garage) : les deux
  sont corrigés (repères de 24 px dans une barre de 48 px ; niveau de la coupe en tête de légende).
- apercu.png recopié (voile derrière le titre). Non commité, non publié.
