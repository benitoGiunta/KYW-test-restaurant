# Fiche · consultants-gestion-d09 « Nom en marge »

## Pour qui
Cabinet de conseil dont le nom est la meilleure enseigne (transmission, finance d'entreprise, conseil financier), avec plusieurs associés ou consultants photographiés et un registre d'opérations. Parcours : lire le nom et le métier, parcourir les expertises (déroulé, opérations, atouts), rencontrer l'équipe, demander un entretien (action d'en-tête, V1) ou une proposition (V2), ou appeler.

## Sections et pages (15)
- Accueil : premier écran en violet plein (nom et h1 couleur papier), puis papier, prune et nuit au défilement ; h1 nom + métier et commune, deux métiers, Transactions, Conseil financier, Associés, scène d'entretien (pivot du nom).
- /expertises et 8 fiches /expertises/[id] : déroulé ou lecture rédigée, question, trois repères, famille, atouts, méthode.
- /etudes-de-cas (cas dépliables), /cabinet (fiche, méthode, équipe, bureaux, publications), /contact (V1), /proposition (V2), 404.

## Composants
`PageMarge` (mot en marge collant, bandeau sous 900 px, couleur par chapitre, pivot M2 sur l'accueil), `Portrait` (borne `largeur_max`), `MentionDonnees`, plus les composants du socle (en-tête, formulaire, FAQ, pied de page KYW).

## Données consommées
`src/data/site.ts` (nom, adresse, téléphone, commune, cabinet : présentation, approche, atouts, familles de services, méthode, équipe, bureaux, partenaires, affiliations, labellisation), `actifs.json` (portraits), `src/data/reperes.ts` (texte de métier sans fait, par expertise), `exemples.json` réécrit.

## Champs null qui masquent un bloc
Commune (le h1 perd « à … »), téléphone (liens d'appel), invitation de contact (titre et phrase remplacés par un titre neutre), labellisation, partenaires, affiliations, BCE, chiffres : la ligne ou le bloc disparaît.

## Limites
- Le nom est le premier élément visuel : un nom long reste lisible (testé à 26 caractères, 390, 1024 et 1440) mais perd de sa force.
- Sans portraits ni opérations, les pages équipe et cas s'appauvrissent : changer de gabarit.
- Formulaires de démonstration : validation du socle, aucun envoi réel.
- La signature (pivot) n'existe que sur l'accueil ; en mouvement réduit ou sans JS, le mot est repris par une copie horizontale statique.
