# CONTROLE · le-royal-raw-skills · R1 à R22 (01/01/2027, phase 3)

| R | Statut | Preuve |
|---|---|---|
| R1 | tenu | Couronne en masque, crénelage, frise, repère d'index, sceau : visibles sur chaque page (captures 1440/390). |
| R2 | tenu | Scène (accueil), ardoise, grille vin du patron, sceau, plan stylisé ; motifs rendus conformes à PLAN-SECTIONS.md (jugé sur capture). |
| R3 | tenu (jugé sur capture) | Héros composés, titre en surimpression ; vides de colonne sous 200 px sur La place et Infos après correction. 404 volontairement aérée. |
| R4 | tenu | h1 accueil 111 px à 1440, élément le plus gros du premier écran. |
| R5 | tenu | Sources 1200 px (planche 1920) pour 800 / 1280 px affichés au plus ; couronne 150 px affichée à 100. |
| R6 | tenu | Terrasse face au Théâtre et ardoise dès le premier écran. |
| R7 | sans objet | Photos de plats et du lieu disponibles. |
| R8 | tenu | Instrument Serif / Figtree ; aucun texte sous 15 px (script, 5 pages) ; prix de l'ardoise ramené à la taille de son titre. Contraste : axe sans violation sur accueil et carte (captures), voile ajouté sous le h1 du héros. |
| R9 | tenu | Brique, crème, parasol ; grain ; fonds alternés sur l'accueil. |
| R10 | tenu | 19 à 35 liens par page, tous à 2 propriétés changées (hors pied KYW et lien d'évitement) ; transition vérifiée au ralenti ×0,05 après correction ; reduced motion : 0 animation. |
| R11 | tenu | Familles repliables, filtre, sélection, index collant ; carte 390 px : 4 343 px. |
| R12 | tenu | 66 prix relevés ; absents de la carte : menus des fêtes (50 et 65 €, non affichés par choix) et ardoise 20 € (accueil). |
| R13 | tenu | 4 assiettes nommées avec prix sur l'accueil. |
| R14 | tenu | Note de méthode (« Sur ce site... ») et légende de façade non prouvée retirées. |
| R15 | tenu avec réserve | Adresse en double retirée d'Infos. L'adresse reste dans le héros d'accueil et dans le pied (exigé par R16). |
| R16 | tenu | Numéro en très grand sur Infos seulement ; une action par écran (phase 2). |
| R17 | tenu | 390×844 : marque, image et action au premier écran (accueil, carte, La place, Infos). 404 sans image (choix). |
| R18 | tenu | Bas du h1 à 1440 : carte 365, La place 484, Infos 492. |
| R19 | tenu | `verifier-livraison.mjs` : OK, 5 pages, polices 40,2 Ko. |
| R20 | tenu | Voir ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans dist (HTML, CSS, JS). |
| R22 | tenu | 390 → 800 → 390 → 1280 : scrollWidth = largeur sur les 4 pages ; les seuls dépassements sont le carrousel horizontal de la sélection. |

## Relecture R20 (1440 et 390, chaque page)
En-tête, héros, listes de prix, ardoise, photos et légendes, appels, pied, index et familles de la carte, grille vin, sceau, colonnes pratiques, plan, 404.
Corrigé : bouton et couronne géants sur Infos (règle CSS `.plan svg`), texte de méthode sur La place, h1 trop bas (La place, Infos), h1 sur photo peu lisible, prix d'ardoise surdimensionné, index mobile resté sur « Vin du patron » en revenant en haut, survol de la famille active, titre chevauchant le chapeau pendant la transition, `twitter:card` absent.

## Non fait
Refero et web-typography non passés. Lint DESIGN.md : 0 erreur, 1 avertissement. Pas de mesure sur appareil réel.
