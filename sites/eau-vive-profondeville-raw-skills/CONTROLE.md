# Contrôle D5 · eau-vive-profondeville · raw-skills (phase 3, 02/01/2027)

Mesures : scripts Playwright hors dépôt (5 pages, 390 / 768 / 1280 / 1440), captures « build » et captures pleine page.

| Règle | État | Preuve |
|---|---|---|
| R1 objet système | tenu | déversoir en gradins : Gradins, Lame d'eau, Bief, Niveaux (DESIGN.md), visibles sur les 5 pages |
| R2 charpente propre | tenu | motifs A à M de PLAN-SECTIONS.md retrouvés à la capture ; pas de numéro géant en fin de page |
| R3 premier écran plein | tenu | captures 1440×900 : scène plein cadre, ouvertures texte + photo, aucun vide de colonne > 200 px |
| R4 h1 dominant | tenu | « Une table au fil de l'eau vive », plus gros élément du premier écran |
| R5 photos classées | tenu | tableau DESIGN.md ; 06-cascade en scène |
| R6 héros lieu | tenu | déversoir réel en couleur |
| R7 sans photo | sans objet | photos disponibles |
| R8 deux voix | tenu | Instrument Serif / Figtree ; 0 texte < 14 px |
| R9 palette du lieu | tenu | ink, mousse, écume + un accent, relevés sur photos (DESIGN.md) |
| R10 mouvement signé | tenu | entrée, gradins au défilement, eau dans la marche, View Transition ; captures d-90 sans superposition gênante ; survols mesurés en phase 2 (0 lien faible) ; reduced-motion : 0 animation |
| R11 forme de la carte | tenu | 15 plats en 4 rubriques, index collant ; 5 373 px à 390 |
| R12 tous les prix | tenu | 18 prix de donnees.json retrouvés, 0 absent |
| R13 plats sur l'accueil | tenu | 3 menus et 3 plats avec prix |
| R14 rien d'incertain | tenu | 0 « à confirmer / non vérifié / source » dans dist |
| R15 un fait, un endroit | tenu | tableau horaire sur Infos seul, une ligne en pied |
| R16 une action | tenu | un bouton plein par écran (phase 2) ; numéro en grand 1 fois (Infos) ; nom en texte en en-tête |
| R17 héros mobile | tenu | 390×844 : marque, image, CTA ; La maison corrigée |
| R18 h1 intérieurs | tenu | bas du h1 à 1440×900 : carte 494, maison 479, infos 411 px |
| R19 livraison | tenu | « [R19] livraison complète : 5 pages, polices 40 Ko » |
| R20 relecture | tenu | voir ci-dessous |
| R21 glyphes | tenu | 0 glyphe dans dist |
| R22 largeurs | tenu | 390 → 800 → 390, 768, 1280 : débordement 0 sur 5 pages ; recadrages relus |

## Relecture R20 (1440 et 390, composant par composant)
En-tête et nav mobile, scène, niveaux, produit, bande des lieux, carte (index, vedette, rubriques, vignettes), échelle de crue, citation, équipe, services, tableau horaire, plan, contact, pied, 404 : relus. Défauts trouvés et corrigés : voir RAPPORT.md.

## Motifs et photos
Motifs rendus conformes au plan. Agrandissement des images : aucun > 5 % mesuré sur l'accueil et la carte après correction des `sizes`.
