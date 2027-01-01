# Contrôle R1 à R22 · phase 3 (01/01/2027)

Mesures : script Playwright hors dépôt (390, 768, 1280, 1440 ; accueil aussi 1024 et 1920), captures ciblées, planches de l'agent captures, `verifier-livraison.mjs`.

| Règle | État | Preuve |
|---|---|---|
| R1 | tenu | couvercle, onglet, tranche et étiquettes visibles sur chaque page (404 : couvercle vide) |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS.md, ouverture propre par page |
| R3 | tenu après correction, avec réserve | accueil 1440 recomposé (titre en 3 lignes, pizza à 1000 px au plus) ; le haut droit à côté du titre reste un aplat volontaire |
| R4 | tenu | h1 à 1440 : 96 px (accueil), 88 px (intérieures) |
| R5 | tenu | pizza ≤ 1000 px pour 1600 ; carte 527 pour 810 ; maison 688 pour 1160 |
| R6 | tenu | pizza en couleur au premier écran ; rectangle gris autour de la photo corrigé (masque) |
| R7 | tenu | infos sans photo : plan stylisé |
| R8 | tenu en partie | aucun texte de contenu sous 15 px (pied KYW exclu) ; axe 0 violation sur accueil et carte (rapport captures) ; nombre de niveaux d'échelle non recompté |
| R9 | tenu | fonds kraft, crème, bois en alternance ; fibres |
| R10 | tenu (mesures de phase 2) | 99 survols à 2 propriétés, transition avec titre partagé 560 ms ; planche : pas de superposition illisible ; mouvement réduit sans animation |
| R11 | tenu | 87 lignes, familles repliables, filtre, index collant ; hauteur mobile 5878 px |
| R12 | tenu | 87 / 87 prix affichés |
| R13 | tenu | Namuroise, Lasagne maison, Crée ta pizza avec prix |
| R14 | tenu | aucun statut ni note de méthode |
| R15 | tenu après correction | phrase d'horaires retirée de l'appel de l'accueil (gardée au pied) |
| R16 | tenu | numéro en grand une fois (infos) ; CTA collant mobile |
| R17 | tenu | 390x844 : h1 entier, aucun débordement (captures et mesures) |
| R18 | tenu après correction | bas du h1 à 1440 : carte 478, maison 488, infos 447 |
| R19 | tenu | verifier : OK, polices 37,7 Ko |
| R20 | tenu après correction | relecture ci-dessous |
| R21 | tenu | verifier : 0 glyphe |
| R22 | tenu | 390, 768, 1280 et 390, 800, 390 : scrollWidth = largeur, aucun élément au-delà du bord |

## Relecture R20
- Accueil : photo encadrée d'un rectangle gris, trop petite : corrigé.
- Carte : titre sous 500 px ; « 87 lignes » (vocabulaire de méthode), « Pizzas végétarienne », « aux choix » : corrigés.
- Infos : titre coupé sous le plan : corrigé ; plages horaires écrites « à » au lieu de tirets.
- Maison, 404 : rien de cassé.
- Non corrigé : la citation du pizzaïolo garde le texte du restaurant (« produits frais d'origines italienne »).
