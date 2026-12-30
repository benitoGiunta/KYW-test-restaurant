# Contrôle D5 (R1 à R22) et relecture R20 · 30/12/2026

Mesures : Playwright hors dépôt, 5 pages à 390, 768, 1280 et 1440 px, après corrections.

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | Cartouche, potence, chaînettes, volute visibles sur les 5 pages. |
| R2 | tenu | Ouvertures différentes (scène pendue, carte en deux colonnes, carte de visite, façade pleine largeur, plaque 404) ; formes propres : plaques de formules, frise, tableau horaire, plan d'accès. |
| R3 | tenu (visuel) | Accueil 1440×900 : environ 170 px sous la photo, sous le seuil de 200. Titre et photo posés côte à côte sur l'accueil, liés par la potence : composition moins imbriquée que demandé. |
| R4 | tenu | h1 accueil 99 px à 1440, plus gros élément du premier écran. |
| R5 | tenu | Toutes les sources font au moins 1,5 fois la largeur affichée (aucun agrandissement). |
| R6 | tenu | Saint-Jacques en couleur dans le premier écran. |
| R7 | sans objet | Photos de plats disponibles. |
| R8 | tenu | Instrument Serif / Figtree ; aucun texte de contenu sous 15 px (hors pied KYW). |
| R9 | tenu avec réserve | Crème, rouge enseigne, nuit ; la bande d'invitation est une nuance proche du fond nuit. Grain en matière. |
| R10 | tenu | Entrée, descente au défilement, balancement, `view-transition-name` sur le h1 (560 ms, capture image par image sans superposition après correction). Survols : seuls le lien d'évitement et le lien du pied KYW (paquet non modifiable) changent moins de 2 propriétés. Reduced motion : 0 animation. |
| R11 | tenu | Grille et sous-navigation collante ; hauteur mobile 7 804 px (pas de plafond pour cette quantité). |
| R12 | tenu | 16 montants sur 17 présents. Seul absent : 99 € (mercredi), ambigu dans les données, donc « Prix communiqué à la réservation ». |
| R13 | tenu | Formules nommées avec prix sur l'accueil. |
| R14 | tenu | Aucune mention de méthode visible ; ni statut « ouvert » ni e-mail incertain. |
| R15 | tenu | Tableau horaire sur infos seulement, résumé en une ligne au pied. |
| R16 | tenu | Un CTA plein par premier écran ; numéro géant sur infos seulement. |
| R17 | tenu | 390×844 : marque, image ou titre et CTA visibles sur les 5 pages. |
| R18 | tenu (corrigé) | Bas du h1 à 1440×900 : carte 461, maison 499, infos 419, 404 397 (avant : carte 529, maison 573). |
| R19 | tenu | `verifier-livraison.mjs` passe ; polices 41,3 Ko. |
| R20 | tenu | Liste ci-dessous. |
| R21 | tenu (corrigé) | Les « ↗ » sont remplacés par `Externe.astro` (SVG) ; contrôle ajouté au script de livraison. |
| R22 | tenu | `scrollWidth` égal à la largeur à 390, 768, 800, 1280, 1440 et après 390 → 800 → 390. |

Non fait : détecteur Impeccable (mesure seulement) et capture sur iPhone réel.

## Relecture R20 (1440 et 390)
- En-tête, navigation, CTA : lisibles, même style ; sous-navigation de la carte défilante avec fondu à 390.
- Plaques de formules et photos associées : alignées, lisibles.
- Tableau horaire : avec marges ; à 390 les créneaux tiennent sur une ligne (corrigé).
- Box à emporter : le nom ne se coupe plus sous un prix long (colonne minimale).
- Frise, citation, plan d'accès, invitations, pied du restaurant, pied KYW : sans défaut au repos.
- 404 : titre dans la plaque pendue, sur 4 lignes à 390, lisible.
