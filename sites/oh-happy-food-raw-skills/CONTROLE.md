# CONTRÔLE D5 · oh-happy-food raw-skills (phase 3, 01/01/2027)

Mesures : scripts Playwright hors dépôt (390, 768, 1280, 1440 px ; 390 -> 800 -> 390), verifier-livraison.mjs, audit de l'agent captures.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | fiche à ruban, numéros surlignés, surligneur, feutre sur chaque page ; ouvertures Ateliers, Gwen, Infos passées en fiche |
| R2 | partiel | formes exclusives par page (scène, plaque, fiches chiffrées, recette, plan) ; Ateliers et Gwen partagent la même composition d'ouverture (fiche + photo) |
| R3 | tenu après correction | photo Ateliers/Gwen était sous le texte (moitié droite vide) ; fiche chevauche la photo ; Infos en fiche centrée |
| R4 | tenu | h1 accueil 109 px à 1440 |
| R5 | tenu après correction | bocaux x1,28 -> srcset élargi ; seul le pied KYW reste listé par le script (x6,5) |
| R6 | tenu | accueil : assiette de légumes en couleur |
| R7 | tenu | photos présentes ; plan d'accès au trait |
| R8 | tenu | Kalam + Zilla Slab ; aucun texte < 15 px ; contrastes corrigés (étiquettes sur sulfurisé 4,1 -> AA) ; seul reste le « 5 » de Gwen à 4,1 (160 px, seuil 3:1) |
| R9 | tenu | 3 fonds (papier, sulfurisé, feutre), bords dessinés, grain |
| R10 | partiel | entrée, révélation, cases à cocher, view-transition sur h1 (phase 2, 3 images) ; survols >= 2 propriétés sauf le logo « Réalisé par » du pied KYW (opacité seule, paquet non surchargé) ; transition non recapturée en phase 3 |
| R11 | tenu | moins de 15 lignes, une composition |
| R12 | tenu | 65 €, 25 €, 75 € HTVA sur Ateliers |
| R13 | tenu | accueil : 5 formules nommées, 2 prix |
| R14 | tenu | aucun horaire ni statut affirmé |
| R15 | tenu après correction | phrase « Sur réservation » retirée de l'ouverture d'Infos (restent l'étape 3 et la ligne du pied) |
| R16 | tenu | numéro en grand sur Infos seulement ; un bouton principal par écran |
| R17 | tenu après correction | 390x844 : CTA ajouté aux ouvertures Ateliers et Gwen ; numéro d'Infos sur une ligne |
| R18 | tenu | bas des h1 intérieurs entre 376 et 460 px à 1440 |
| R19 | tenu | verifier-livraison.mjs : OK, 5 pages, polices 46,4 Ko |
| R20 | partiel | relecture ci-dessous ; vignettes mobiles sous 200 px (plaque du goûter env. 170 px, bocaux 111 px) |
| R21 | tenu | 0 glyphe dans les html, css, js de dist |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440, aucun débordement hors carrousel |

## Relecture R20 (captures pleine page 1440 et 390)
- Corrigé : ouvertures empilées (la balise source occupait une case de grille), « fiche en vrai » désalignée, fond beige parasite derrière les thèmes, numéro coupé en deux à 390, cibles tactiles de l'en-tête et du pied à 24 px.
- Vérifié : fiches chiffrées, plaque, recette, bocaux, plan, étapes, 404, pieds.
- `section-layout-systems` : motifs rendus conformes à PLAN-SECTIONS.md (ouvertures devenues des fiches).
