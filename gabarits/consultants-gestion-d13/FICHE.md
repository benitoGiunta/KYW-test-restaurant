# Fiche · consultants-gestion-d13 « Carnet d'acquéreurs »

## Pour qui
Cabinet de transmission d'entreprise qui travaille aussi le côté acquéreur et veut alimenter son carnet de repreneurs. Segments démontrables : transmission, finance et contrôle. Parcours principal : s'inscrire avec son e-mail dès l'accueil (la bande d'encre monte et mène à /expertises/acquisition, confirmation en tête). Parcours secondaires : demander un entretien (V1, en-tête et pied), demander une proposition (V2).

## Sections et pages
- Accueil : h1, question en grand, bande d'inscription, déroulé de l'acquisition, cinq reprises du registre, deux articles, cession, équipe, premier entretien.
- /expertises (deux colonnes « Vous reprenez » / « Vous vendez ou financez »), 8 fiches, /etudes-de-cas (filtre sans JS, 9 cas, registre de 28 opérations), /cabinet, /contact, /proposition, 404.

## Composants
Inscription (signature : bande qui monte, transition de vue entre documents ; variante « page » en pied de la fiche acquisition), Mouvement13 (question qui s'écrit), filtre radio + `:has`, composants du socle (EnTete, Formulaire, Personne, PiedSite). Textes propres : `src/data/d13.ts`.

## Données consommées
Cabinet (nom, téléphone, adresse, invitation, inscription acquéreur, atouts, membres, labellisation de Thierry Dehout, chiffre FUSACQ avec sa mention), expertises et familles, références (cas), transactions, consultants et portraits, bureaux, ressources (articles), `exemples.json` (méthode, FAQ).

Champs `null` : e-mail général absent (aucun lien mailto) ; géolocalisation, durée et format du premier entretien, parcours et contacts personnels absents (rien n'est affiché à leur place).

## Limites
- Sans offre réelle d'inscription acquéreur dans le dossier, le gabarit perd sa raison d'être : en choisir un autre.
- Inscription et formulaires de démonstration : aucun envoi réel, aucune fréquence ni nombre de profils promis.
- Sans registre d'opérations (accueil, fiche acquisition, études de cas), les listes se vident et les pages s'appauvrissent.
- Fiches peu documentées (évaluation, reporting, montage, conseil stratégique, transmission familiale) volontairement courtes.
- Transition bande vers confirmation : navigateurs qui gèrent les transitions de vue entre documents ; ailleurs, navigation simple.
