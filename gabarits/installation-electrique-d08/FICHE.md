# FICHE d08 « Rack de besoins »

## Pour qui
- Segments : électricien de locaux professionnels (bureaux, commerces, showrooms, cabinets, parties communes), avec contrats de maintenance.
- Gamme : moyenne à haute, ton sobre et précis.
- Parcours : un gérant de PME reconnaît son besoin dans le rack (éclairage, réseau, vidéosurveillance, maintenance), lit la page du besoin, puis « Chiffrer pour mes locaux » (devis prérempli), appel, ou rappel pour un contrat.
- Ne convient pas à un client purement résidentiel ou sans chantiers photographiés.

## Sections
Accueil (rack, un panneau plein écran par besoin, types de locaux, maintenance, garanties et conformité, devis), 4 pages besoin, réalisations, devis, contact, FAQ, garanties, zone, conformité RGIE, services, 404. 14 pages.

## Composants
`Rack` (signature, sur chaque page), `Ouverture`, `Camera` (dessin au trait), `FormDevis`, `Grille`, `Photo` (srcset 640/960), `Header`, `Footer` (KywFooter). Contenu dans `src/data/site.ts`, tokens dans `src/styles/tokens.css`, mouvement dans `src/motion/`.

## Limites
- Le rack est conçu pour 3 ou 4 besoins.
- Formulaire de démonstration : rien n'est envoyé.
- Besoin sans photo : prévoir un dessin au trait (comme la caméra).
- Nouvelle photo : `public/photos/`, `dimensions` dans `site.ts`, puis `node variantes.mjs`.

## Données exigées
Besoins (titre, accroche, liens, couleur, photo), services détaillés, téléphone, e-mail, horaires, communes, photos de chantiers avec droits, contenu du contrat de maintenance, garanties. Facultatif : certifications, avis avec source.
