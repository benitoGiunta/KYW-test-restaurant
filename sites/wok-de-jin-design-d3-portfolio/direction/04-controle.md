# Contrôle final (QA `section-layout-systems` + `design-imagery-photography`)

Captures Playwright DPR 1, 1440×900 et 390×844, pleine page, sur le build final (`dist/wok-de-jin-design-d3/portfolio/`). Script : `scratchpad/d3/shot.cjs` (débordement horizontal, images agrandies) et `scratchpad/d3/motifs.cjs` (motif rendu de chaque section, doublons photo).

## Motifs rendus = plan
| Page | Motifs rendus (DOM) | Conforme au plan |
|---|---|---|
| Accueil | fond perdu → escalier → registre/panneau → spread → plaque → bande → registre/mur | oui |
| Buffet | plaque → matrice (+ registre) → escalier → récit collant → spread (+ registre des boissons) | oui |
| La salle | fond perdu → prose → escalier → spread → bande | oui |
| Réveillon | plaque → registre/panneau → escalier → bande | oui |
| Infos | escalier vide → tableau → spread → bande | oui |
Aucun motif deux fois de suite ; aucune rangée de cartes.

## Photo
- Ratios : niches 4:3 et 3:4 uniquement ; héros fond perdu ≈ 16:9 (1440 × 774) au desktop, 4:5 au mobile. Carrés recadrés.
- Point focal : vérifié sur captures 390 et 1440 (accueil : mur aux niches visible dans le recadrage 4:5 ; salle : housse au brandebourg au premier plan).
- Voile sous texte : contraste mesuré du texte blanc sur héros (percentile 60 du fond) : accueil 12,8:1, salle 11,4:1. Au mobile, le texte passe sous la photo (pas de superposition).
- Agrandissement : 0 image affichée au-delà de son fichier servi (calcul tenant compte du recadrage `cover`) sur les 5 pages × 2 largeurs, après une correction (`sizes` multiplié par le facteur de recadrage dans `Niche.astro`, `sizes` 167vw du héros mobile).
- Doublons : 0 photo répétée dans une page ; aucun héros partagé entre pages.
- Débordement horizontal : aucun (scrollWidth = clientWidth) aux deux largeurs.

## Écarts
- Affectation photo : 02 (wok) et 18 (cocktail) prévues en support sur la page buffet n'y sont pas (le plan de sections a retenu 09 + 03 pour le récit collant et 01 seule pour le sucré). 02 reste sur l'accueil.
- Héros desktop : hauteur `min(86svh, 56.25vw, 860px)`, soit un ratio 1,86 à 1440×900 au lieu de 16:9 strict.
