# Contrôle D5 (phase 3, 01/01/2027)

Mesures : Playwright hors dépôt à 390, 768, 1280 et 1440 sur les 5 pages ; captures pleine page 1440 et 390 relues.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Cartouche, angle d'or, fil courant, couverture laquée visibles sur toutes les pages. |
| R2 | partiel | Motifs conformes au plan, ardoise / enfilade / grille des services uniques. Les 3 pages intérieures partagent la même ouverture (cartouche à cheval sur la photo), avec fonds différents. |
| R3 | tenu | Premier écran rempli par la scène ou l'ouverture image + cartouche. |
| R4 | tenu | h1 accueil 100 px à 1440. |
| R5 | partiel | Après correction : aucune image agrandie à DPR 1 (390, 768, 1440). La marge source / 1,5 n'est pas atteinte pour les salles 15 à 17, le couvert et la façade à 1440 (sources de 1151 px). |
| R6 | tenu | Héros : assiette de foie gras en couleur. |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu | Josefin Sans + Newsreader ; 0 texte sous 15 px mesuré. |
| R9 | tenu | Fonds laqué, crème, vert fresque ; alternance sur l'accueil. |
| R10 | tenu | Transition vers la carte relevée image par image (ralentie à 10 %) : fondu puis cartouche qui se pose. Survols : le détecteur classe « couleur seule » des liens `.lien` dont `text-underline-offset` change aussi. |
| R11 | tenu | Environ 20 lignes : rubriques et navigation collante ; 390 : 6 853 px (seuil de 6 000 px réservé à plus de 60 lignes). |
| R12 | tenu | 20 montants distincts de donnees.json, 0 absent de la carte. |
| R13 | tenu | Menu Dégustation, plats nommés et prix sur l'accueil. |
| R14 | tenu | Aucune heure, note ou distinction incertaine ; 0 « à confirmer » dans dist. |
| R15 | tenu | Tableau sur Infos, résumé en une ligne au pied. Orthographe : relecture visuelle seulement, pas d'outil automatique. |
| R16 | tenu | Numéro en très grand une seule fois (infos). |
| R17 | tenu | 390 × 844 : marque, image, h1 (412 à 650) et CTA dans le premier écran. |
| R18 | tenu | h1 intérieurs entre 171 et 448 px à 1440 et 1280. |
| R19 | tenu | `verifier-livraison.mjs` : complet, polices 52,4 Ko. twitter:card ajouté ; og:image recapturée avec les vraies polices. |
| R20 | tenu après correction | Voir ci-dessous. |
| R21 | tenu | 0 glyphe d'icône (vérificateur). |
| R22 | tenu après correction | Débordement horizontal 0 aux 4 largeurs. Le passage 390 → 800 → 390 en direct n'a pas été rejoué. |

## Relecture R20 : défauts trouvés et corrigés
- Carte 390 : la photo des plats recouvrait « Filet de biche » (`height:100%` hérité de `.photo`) ; `height:auto`.
- Maison : les légendes de l'enfilade étaient masquées et les photos étirées ; même cause, même correction.
- Carte 1440 et accueil : photos verticales étirées et servies trop petites (480 px pour environ 750) ; ratios rétablis, `sizes` et `widths` corrigés.
- Accueil 390 : le fil « Restaurant · De Vous à Nous » passait sur deux lignes et touchait le bouton ; une seule ligne.

Fausses alertes du QA-build : violation axe de la « 404 » (c'est la 404 racine de `dist/`, pas celle du site) ; lien d'évitement (bien premier arrêt clavier) ; sitemap (`sitemap-index.xml` présent).
