# CONTROLE · cote-meuse-raw-skills · socle D5 (30/12/2026, phase 3)

Mesures par scripts Playwright hors dépôt sur `dist/` (5 pages, dont la 404), captures 1440 et 390. `verifier-livraison.mjs` : OK. axe (5 pages × 1440 et 390, reduced motion) : 0 violation.

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | Hublot, flottaison, bastingage et repères de pont visibles sur chaque page (hublot ajouté à infos) |
| R2 | tenu | motifs conformes à PLAN-SECTIONS (scène coque, trois hublots, coupe des ponts ; ardoise ; trois formes de pont ; semaine) ; jamais deux photo/texte de suite |
| R3 | tenu (réserve) | infos : moitié droite vide corrigée par un hublot ; accueil « Trois ponts » : vide volontaire de la forme de coque |
| R4 | tenu | h1 à 120 px à 1440 sur l'accueil |
| R5 | tenu | panorama de la terrasse borné à 1280 px (srcset maximal) ; hublots 800 px pour 432 px affichés au plus |
| R6 | tenu | héros : le bateau BelRive en pleine largeur et la terrasse au hublot |
| R7 | sans objet | photos du lieu disponibles |
| R8 | tenu (réserve) | aucun texte HTML sous 15 px ; textes du plan SVG agrandis (17 unités au bureau, 25 en mobile, soit environ 15 px à 390) |
| R9 | tenu | crème, sable, Meuse en alternance ; accent roux seul |
| R10 | tenu | survols : 2 propriétés au moins partout, sauf le lien « Réalisé par » du pied KYW (paquet non modifiable) ; transition image par image sans superposition illisible ; reduced motion : 0 animation |
| R11 | tenu | 6 lignes, une composition, sans sous-navigation ; carte à 390 : 4 308 px |
| R12 | tenu | prix connus : 48 € et 68 € affichés (le menu d'été 2024 à 60 €, ancien et non confirmé, est omis) |
| R13 | tenu | 6 plats nommés et menu à 48 € sur l'accueil |
| R14 | tenu | aucune heure ni statut ; réveillon daté tant que le build précède le 01/01/2027 ; « parasols » retiré du texte du pont supérieur |
| R15 | tenu | prix du réveillon dédoublé corrigé ; horaires en grille sur infos, une ligne au pied |
| R16 | tenu | numéro en grand une seule fois (infos) ; chaque page finit par son appel |
| R17 | tenu | 390×844 : marque, image et CTA dans le premier écran de l'accueil ; aucun titre coupé |
| R18 | tenu | h1 intérieurs finis avant 500 px à 1440 : carte 435 px (réduit à 96 px sur 3 lignes), bateau 441 px, infos 386 px |
| R19 | tenu | verifier-livraison OK ; JSON-LD Event ajouté sur la carte pour le réveillon ; polices 56,9 Ko |
| R20 | tenu | liste ci-dessous |
| R21 | tenu | 0 glyphe d'icône (verifier-livraison) |
| R22 | tenu | 390, 768, 1280 et 390 → 800 → 390 : 0 débordement |

## R20, relecture composant par composant
- En-tête, pied, mention KYW : conformes à 1440 et 390.
- Accueil : coque, hublots, menu, coupe des ponts, appel : conformes ; « dessert : » rendu insécable.
- Carte : encart prix, ardoise, réveillon : deux défauts corrigés (« par personne » doublé ; liste coupée dans les mises en bouche, 7 lignes au lieu de 5).
- Bateau : panneau, panorama, photo/texte, hublot, citation : conformes.
- Infos : grille (retrait de liste parasite corrigé), plan (textes agrandis, libellés dégagés), contact : conformes.
- 404 : conforme.
