# Fiche : Carnet de chantier (entreprise-generale d11)

## Pour qui
- Segments : artisan tous travaux, rénovation globale, extension.
- Gamme : G3. Parcours principal V5, secondaires V3 et V2.
- Convient à une entreprise qui dispose de nombreuses photos de ses propres chantiers (une cinquantaine ici).

## Sections et pages (11)
- Accueil : couverture (planche 00), planches choisies par album, Le patron, Services (tableau), Devis, pied.
- Albums : sommaire et 6 albums ; Le patron ; Devis ; 404 (planche manquante).

## Composants
`Planche` (photo entière, cadre à repères, légende), `Cadre`, `Index` (marge en bureau, dépliant en mobile), `Marge`, `Header`, `Patron`, `Services`, `DevisForm` (prépare un e-mail). Contenu dans `src/data/site.ts`.

## Limites
- Sans photos réelles, le concept perd son sens.
- Chaque photo exige un cadre posé à la main (coordonnées en %).
- Photos jamais recadrées : des formats très hauts allongent la page.
- Formulaire de démonstration, sans envoi serveur.

## Données exigées
- Photos de chantier d'au moins 800 px de large, avec pour chacune une légende et le repère désigné.
- Coordonnées, horaires, liste des services, équipe, preuves des inscriptions et accès à la profession.
- Accord écrit du client pour les photos.
