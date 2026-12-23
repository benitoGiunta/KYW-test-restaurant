# FICHE d06 « Tarif affiché »

## Pour qui
- Segments : électricien résidentiel (et petit tertiaire) qui publie des forfaits de départ et fait du dépannage.
- Gamme : accessible à moyenne, ton direct, prix d'abord.
- Parcours : visiteur qui se demande « combien ? » : forfait en premier écran, puis « Demander ce forfait » (devis prérempli) ou appel ; commune vérifiée sur place.
- Ne convient pas à un client sans prix publiable (la signature repose sur les montants).

## Sections
Accueil (feuille des forfaits avec bloc dépannage, au-delà du forfait, zone avec champ commune, engagements, garanties, questions), tarifs, services et fiches (14), réalisations et avis, zone, conformité RGIE, certifications et garanties, FAQ, contact, devis, 404. 25 pages.

## Composants
`Feuille.astro` (signature, lignes dans `src/lib/lignes.ts`), `Entete`, `Header`, `Footer` (KywFooter), `Zone`/`Commune`, `Questions`, `Photo`. Tout le contenu est dans `src/data/site.ts`, les tokens dans `src/styles/tokens.css`.

## Limites
- M0 : pas de transition de page ni d'animation d'entrée (choix du cahier).
- Échange de colonne en CSS `:has` : 14 lignes au plus.
- Page Services longue en mobile (une ligne par service).
- À 820 px, le bloc dépannage de la colonne est haut et peu rempli.

## Données exigées
Forfaits (nom, contenu, montant HTVA), téléphone, horaires, communes desservies, photos de chantiers légendées avec droits, engagements écrits, garanties. Facultatif : avis avec source, certifications.
