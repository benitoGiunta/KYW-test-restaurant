# Fiche · d14-regles-de-chantier (Règles de chantier)

## Pour qui
- Segments : artisan tous travaux, rénovation globale, neuf sur plan.
- Gamme : G3.
- Client type : petite entreprise qui peut formuler cinq engagements dans ses propres mots et a au moins deux preuves ;
  peu de photos suffisent (la page tient par la typographie).
- Parcours : V3 appeler (principal), V2 devis (secondaire). Appel (numéro en affiche, en-tête, numéro géant, barre basse mobile) ; devis (`/devis/`, e-mail préparé) ;
  consultation des chantiers.

## Pages et sections
- Accueil : affiche « Cinq règles » avec sommaire, cinq blocs de règle, devis, services, garanties, numéro géant.
- Chantiers : tableau type, chantier, photo ; autres photos repliées.
- Services : six rangs avec le détail des travaux, aides.
- Devis : appel, e-mail, formulaire mailto, coordonnées, questions. 404 : « Règle 0 ».

## Composants
- Contenu dans `src/data/site.ts` (`regles`, `textes`, données d'entreprise) ; palette et polices dans `src/styles/tokens.css`.
- `src/motion/ajuste.ts` : cale les mots des règles et le numéro géant sur la largeur des colonnes (`data-ajuste`).
- Aucun mouvement d'entrée (M0) : états de survol, actif et focus seulement.

## Limites
- Le titre « Cinq règles » et les blocs supposent cinq règles aux libellés courts ; un nombre différent demande de revoir
  le titre et le rythme.
- Peu d'images : ne convient pas à une entreprise qui se vend par la photo.
- Formulaire sans serveur (mailto) ; les photos sont à joindre à l'e-mail.

## Données exigées
- Cinq engagements, libellés exacts du client.
- Une preuve par règle quand elle existe (trois dans le cahier) ; une règle sans preuve reste nue.
- Services et détail, garanties vérifiables (BCE, accès à la profession), téléphone, e-mail, adresse, horaires, TVA.
- Photos de chantiers (idéalement une par chantier, 1800 px au plus, WebP).
