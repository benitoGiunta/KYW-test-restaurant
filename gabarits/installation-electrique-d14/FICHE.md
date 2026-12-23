# Fiche d14 « Tableau ouvert »

## Pour qui
Électricien résidentiel qui veut montrer son travail de tableau : rénovation, mise en conformité RGIE, dépannage (gamme G2). Parcours principal : devis avec photo du tableau ; secondaire : appel.

## Sections
Accueil : notice du tableau, remplacement et forfait, conformité en trois étapes, garanties, questions, devis, pied.
Pages : remplacement-tableau, conformite-rgie, depannage, domotique, travaux, realisations (12 fiches filtrables), tarifs, devis, faq, certifications, zone, 404.

## Composants
- `Notice` (signature) : accordéon lié à une photo ou un plan SVG, zoom sur la zone, repère et étiquette.
- `Fiche` : réalisation avec boutons de vue et zoom.
- `FormDevis` (démonstration, sans envoi), `Appel`, `Header` avec menu, pied d'entreprise et pied KYW.
- Données des zones : `src/data/notices.ts`, `fiches.ts` ; zone de [x, y, l, h] en fractions d'un cadre 3:4.

## Limites
- La signature exige une photo nette et détaillée du tableau du client (≥ 1800 px de large) ; ses zones sont relevées à la main.
- Le plan de zone repose sur des coordonnées de communes écrites dans `zone.astro`, avec des décalages d'étiquettes manuels.
- Navigation en ligne à partir de 1240 px (8 liens) ; en dessous, menu.

## Données exigées
Coordonnées, horaires, photo(s) du tableau, forfaits réels, services, réalisations avec photos et droits, communes avec coordonnées, FAQ, garanties prouvées.
