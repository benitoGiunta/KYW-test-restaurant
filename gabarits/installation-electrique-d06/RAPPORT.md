# RAPPORT d06

## Concept
La feuille de tarifs punaisée au comptoir : le prix de départ de chaque prestation ouvre le site et chaque page.

## QA (phase 3)
- Audit : 0 FAIL, 2 WARN (ni `robots.txt` ni sitemap à la racine du serveur d'audit ; maquette en noindex).
- Captures de l'agent « captures » (accueil, tarifs) : 0 erreur console, axe 0, CLS 0, LCP mobile 1,0 à 1,5 s, aucun débordement.
- Corrigé : meta descriptions trop courtes (complétées dans `Base.astro`) ; titre de chantier répété en légende et en texte sur Réalisations.
- Hors gabarit : la sonde 404 de la capture a mesuré `dist/404.html` (racine du dépôt), dont le contraste du pied KYW est à 4,36:1 (à traiter dans la page racine ou `packages/kyw-footer`).
- « Focus sans indicateur » sur le titre « Dépannage urgence » : le contour est porté par toute la ligne (`.ligne:has(...)`), faux positif.

## Placeholders
Drapeaux `nonProuves` et `placeholder: true` dans `src/data/site.ts` : slogan, rayon, consignes et frais d'urgence, certifications (bloc « à confirmer »), réalisations par marque, détails de chantiers, textes composés par KYW.

## Ce qui manque
Droits sur les photos du client, certifications, frais de déplacement et tarif d'urgence, dates des avis. Page Réalisations lourde (environ 2,4 Mo d'images).

## Leçons structurelles
- En grille à enfants `display: contents`, pas de `minmax(max-content, 1fr)` (débordement à 390).
- Un chapô d'une ligne ne suffit pas comme meta description : prévoir le complément dans `Base.astro`.
