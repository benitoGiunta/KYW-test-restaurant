# PLAN-SECTIONS · skill `section-layout-systems`

Motifs : S = scène, L = liste typographique, P = photo/texte, Q = citation, G = grille, T = tableau, A = appel.

## Accueil
1. **Scène « l'enseigne »** (S, pleine page, exclusive) : fond bleu nuit = plaque, potence en tête, disque-assiette géant contenant la margherita (12), h1 en surimpression sur le bord du disque, ligne d'enseigne, CTA « Réserver : 081 85 54 20 » (lien tel, pas en très grand).
2. **« Ce qu'on commande en entrant »** (L, fond crème) : 5 plats signatures réels avec prix (R13, O7) en grand corps, petites assiettes rondes pour 3 d'entre eux.
3. **Photo pleine largeur du néon** (O3) + grande citation d'un avis réel (Q).
4. **« Deux façons de s'asseoir »** (P, exclusif : diptyque salle 04 / terrasse 07 en assiettes décalées).
5. **Notes en clair** (O5, fond olive) : Google 4,3, Tripadvisor 4,2 sur 107 avis, 2 extraits.
6. **Appel de page** (A) : horaires du jour en phrase + bouton téléphone.
Aucun motif 3 fois de suite ; 1 seule section photo/texte.

## Carte (86 lignes → R11 « plus de 60 »)
1. Ouverture : h1 dans une plaque suspendue (< 500 px), chapeau.
2. **Sélection illustrée** (G, exclusif) : 3 signatures avec photo (08, 10, 11) en assiettes.
3. **Index collant** en plaques (barre horizontale défilante en mobile, colonne latérale en desktop) + **filtre** CSS sans JS (tout, végétarien, épicé, signature) par boutons radio et `:has()`.
4. **Familles repliables** (`<details>`), ouvertes en desktop, seule l'ardoise ouverte en mobile (< 6 000 px) ; rubriques insécables, grille régulière 2 colonnes.
5. Appel de page : « La carte se commande aussi à emporter » → téléphone.

## La maison
1. Ouverture côte à côte (O10) : h1 + chapeau à gauche, salle 05 au bord droit.
2. **Deux plaques à une potence** (exclusif) : Armando (cuisine), Antigone (atmosphère, accueil).
3. **Devise en grande citation** : « Se è Dolce, la vita è più bella. » sur fond bleu nuit.
4. **Fait maison** (L) : les desserts maison réels, assiette du moelleux 13 et geste 14 en petit.
5. Appel de page : lire la carte.

## Infos
1. Ouverture : h1 « Chaussée de Dinant 1080, Wépion » + l'enseigne 02 entière (héros de page).
2. **Le numéro en très grand** (unique sur le site, R16) dans la ligne d'enseigne + mobile + courriel.
3. **Horaires en plaques** (T, jours différents → tableau, R15) : mardi fermé en sombre ; aucun « aujourd'hui » calculé (pas de fermetures connues, R14).
4. **Plan stylisé** (exclusif) : Meuse, chaussée de Dinant, repère disque-assiette ; lien OpenStreetMap externe.
5. Terrasse 07 en petit + réseaux (Facebook, Instagram).
6. Appel de page : appeler.

## 404
Plaque décrochée (penchée sur sa potence), lien vers l'accueil et la carte.

## R11, R13, R15, R16
R11 : forme « plus de 60 » ci-dessus. R13 : accueil section 2. R15 : horaires complets sur infos seulement, pied en une ligne ; chaque fait développé à un seul endroit. R16 : un CTA principal par écran, numéro géant sur infos seulement, en-tête sticky au logo réel, appel propre à chaque page.
