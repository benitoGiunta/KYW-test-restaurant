# Contrôle R1 à R22 · atelier-de-bossime raw-skills (01/01/2027)

Preuves : captures pleine page 1440 et 390 des 5 pages, mesures Playwright hors dépôt, `verifier-livraison.mjs`.

| R | Résultat | Preuve |
|---|---|---|
| R1 | tenu | Accents, Fenêtre-accent, bord oblique et titre accentué visibles sur chaque page |
| R2 | tenu (après correction) | Formes exclusives par page (E géant, partition, sillon, grille des services) ; plus de photo/texte consécutifs |
| R3 | tenu | Premiers écrans 1440 relus ; h1 chevauche la façade sur l'accueil |
| R4 | tenu | h1 92 px à 1440 sur les 5 pages |
| R5 | tenu | Largeurs maximales ≤ largeur source / 1,5 (sources 1140 à 2000 px) |
| R6 | tenu | Façade de nuit en héros |
| R7 | sans objet | Photos disponibles |
| R8 | tenu | Aucun texte sous 15 px ; axe sans violation sur les pages du site |
| R9 | tenu | Aubergine, lin, brique ; accent corail |
| R10 | tenu avec écart | Survols à 2 propriétés sur tous les liens du site ; seul le lien du pied KYW n'en change qu'une (paquet non surchargeable). Transition carte → ferme → venir image par image sans superposition ; reduced-motion : 0 animation |
| R11 | tenu | Moins de 15 lignes : une composition, sans sous-navigation |
| R12 | tenu | 13 prix de donnees.json sur 13 retrouvés sur la carte |
| R13 | tenu | 3 formules avec prix sur l'accueil |
| R14 | tenu | Heures de fin omises ; aucune mention de méthode |
| R15 | tenu | Tableau des horaires sur Venir seul, une ligne au pied |
| R16 | tenu | Numéro en grand sur Venir seulement |
| R17 | tenu | 390×844 : marque, image et CTA sur l'accueil ; titres non coupés |
| R18 | tenu (après correction) | Bas du h1 : carte 449, La ferme 449, Venir 356, 404 462 px |
| R19 | tenu | `verifier-livraison.mjs` OK, polices 55,7 Ko |
| R20 | tenu | Voir relecture ci-dessous |
| R21 | tenu | 0 glyphe d'icône (script) |
| R22 | tenu | 390, 768, 1280, 390 → 800 → 390 : 0 débordement ; seul le carrousel des assiettes défile dans son conteneur |

## Relecture R20
- Tableaux : horaires sans césure à 390, largeur utile à 1440.
- Listes de prix : noms sur une ligne à 390.
- Citations : devise en 3 à 4 lignes, guillemets avec espace insécable.
- Boutons, pied, en-tête : lisibles ; vignettes d'au moins 200 px.
