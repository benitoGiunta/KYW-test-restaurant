# Cabinet d'avocats Humblet (BH avocats) · dossier factuel (24/12/2026)

Sources : site https://www.humblet-avocats.be (textes dans `site-actuel/textes/`, noms des pages ci-dessous), BCE publique, `data/avocats.json`. C'est bien un cabinet d'avocats (hors_metier : non). Le détail complet (bios, frais, matières) est dans `donnees.json`.

## Site actuel
- Multipage (gabarit Septeo/Azko, © 2020) : accueil, cabinet, équipe (3 fiches), expertises, honoraires, actus, contact, rendez-vous, mentions légales. Accueil : diaporama de l'équipe, texte de bienvenue, liste des domaines, photo, actualités, pied gris à deux adresses.
- Gris clair, noir, or ; police sans étroite ; photos noir et blanc ; diaporama. Logo « BH avocats ».
- Formulaire de contact avec captcha, sans mise en garde de confidentialité. Agenda externe MeetLaw.
- Points forts : photos originales, honoraires publiés, parking expliqué, agenda en ligne.
- Faiblesses : modale cookies voilant la page, textes justifiés gris sur gris, actualités de 2023, liste de matières sans explication, références à des textes français (RGPD « loi n° 78-17 », honoraires « loi du 31 décembre 1991 »).

## Photos
`photos/index.json` : 13 fichiers (logo SVG, 3 poses d'équipe en 2000x778, réunion, 3 portraits de 417 px, 2 vues au bureau, porte, miroir, toges). Crédit publié : Olivier Gilgean et Sophie Lex (accueil, pied). Le bandeau de livres reliés est un cliché, non repris. Personnes attribuées d'après les fiches et la composition de l'équipe (3 personnes) du site.

## Cabinet
- « SRL Cabinet d'avocats HUMBLET », BCE 0899.643.425 (pied de page). BCE : CABINET D'AVOCATS BENEDICTE HUMBLET, actif, début 04/08/2008.
- Gaylord Gabrielli, entreprise personne physique 0735.527.046, active depuis le 01/10/2019 (BCE).
- Rue de Gembloux 136, 5002 Saint-Servais (cabinet) ; cabinet secondaire de B. Humblet : Rue Fernand Louis 10, 5170 Bois-de-Villers (pied).
- Tél. 081/24.16.60, fax 081/24.16.62 (mentions-legales), secretariat@humblet-avocats.be.
- Stationnement : zone bleue ; parking gratuit à 500 m, derrière le Hall Octave Henry, n° 224 (cabinet).
- Secrétariat (cabinet) : lun 8:30-12:30 et 14:00-18:00 ; mar jusqu'à 17:30 ; mer « nous travaillons à bureaux fermés » ; jeu jusqu'à 16:30 ; ven jusqu'à 16:00. Le JSON-LD du site dit 9:00-18:00 du lundi au vendredi : contradiction, on retient le texte visible.
- Les avocats reçoivent sur rendez-vous fixé avec le secrétariat, par e-mail ou via Meetlaw (cabinet).

## Avocats
- **Bénédicte Humblet**, avocat associé, serment le 15.09.1998 (equipe). Licence en droit UCLouvain 1998 ; bureau à Saint-Servais depuis 2002 ; curatrice, médiatrice de dettes, administratrice de biens depuis 2005 ; médiatrice civile et commerciale depuis le 19.11.2018, familiale depuis le 05.02.2019 ; formation en droit collaboratif en décembre 2023 (equipe_benedicte-humblet). Le mot « agréé » n'apparaît pas : ne pas l'écrire. Sa bio dit « experte » : ne pas reprendre (aucun titre de spécialiste).
- **Gaylord Gabrielli**, avocat collaborateur, serment le 29.09.2019 ; master UCLouvain 2018 ; au barreau de Namur ; famille, responsabilité, biens, entreprise et insolvabilité, pénal (equipe_gaylord-gabrielli).
- **Noémie Mura**, juriste et secrétaire (non avocate) depuis juin 2022 (equipe_noemie-mura).
- Barreau de Namur : stage et fonctions au barreau cités par les fiches. Annuaire avocats.be non consultable (recherche en 404). Un profil Justifit donne une autre adresse (Jambes) pour G. Gabrielli : source tierce, écartée.

## Matières
- Accueil : Surendettement, Droit économique et commercial, Droit de la famille, Droit pénal, Assurances et responsabilités, Contrats, Immobilier, Médiation.
- Page expertises : sept groupes avec sous-matières (dans `donnees.json`) ; elle intitule le deuxième « Droit de l'entreprise ». Aucun texte explicatif, aucune FAQ.
- Médiation : texte tiré de la bio de B. Humblet.
- La répartition des matières entre les deux avocats dans `matieres[].avocats` est déduite des deux bios : ne pas l'afficher comme attribution officielle par matière.

## Honoraires (page honoraires)
- Tarif horaire (base 120 à 150 €), « success fee », ou forfait ; le plus souvent horaire, le cas échéant plus success fee. Convention d'honoraires possible. Méthode établie au premier entretien.
- Frais : ouverture 40 €, correspondances 12 € par envoi, dactylographie 12 € la page, recommandé au tarif postal, 0,60 €/km hors arrondissement de Namur, copies 0,40 € N&B et 0,60 € couleur, débours au coûtant, clôture 40 €. Provisions ou états intermédiaires. Prix hors TVA (21 %).
- À reproduire en entier ou pas du tout (déontologie § 2.7). « Success fee » : garder les mots du cabinet et préciser qu'il complète le tarif (le pacte lié exclusivement au résultat est interdit, texte cité par la page). « Prime de réussite » remontera au grep : occurrence légitime.

## Rendez-vous
Téléphone, e-mail, formulaire, MeetLaw (Namur : https://rdv.meetlaw.fr/rdv/717-bn-nn-dicte-humblet ; Profondeville : https://rdv.meetlaw.fr/rdv/741-bn-nn-dicte-humblet). En présentiel par principe ; visioconférence en cas d'impossibilité de déplacement, maladie ou urgence (contact). Coût, durée et documents : non publiés.

## Aide juridique
Non mentionnée sur les pages lues : ne pas en parler comme d'un service du cabinet.

## Mentions
Directrice de publication : Bénédicte Humblet ; hébergeur actuel AZKO. TVA, assureur RC, Ordre : non publiés (Ordre des avocats du barreau de Namur à indiquer au titre du § 7).

## Publications
Deux contributions de doctrine de B. Humblet (2007 avec Me R. Davin ; 2013, Larcier). Les « Actus » ont l'air d'un flux d'éditeur (non vérifié) : ne pas les reprendre.

## Réseaux
Facebook https://www.facebook.com/BH-Avocats-130066997721679/ ; X https://x.com/BH_avocats.

## Ce qui manque
Langues, aide juridique, PMR, premier rendez-vous (coût, durée, documents), textes de matières, assureur, Ordre, TVA, e-mails directs, histoire du cabinet, fiche AVOCATS.BE.

## Matière à site
1. Cabinet d'avocats à Saint-Servais (Namur), avec un cabinet secondaire à Bois-de-Villers.
2. Vous cherchez un avocat dans la région de Namur ? Nous sommes à votre service pour vous conseiller et vous assister.
3. Nous privilégions une approche personnalisée et humaine, basée sur le dialogue, la confiance et l'écoute.
4. Nous abordons votre problème en toute franchise.
5. En cas de litige, nous assurons votre défense avec conviction ; nous favorisons aussi la négociation.
6. Bénédicte Humblet, avocat associé, a prêté serment le 15 septembre 1998.
7. Elle est médiatrice en matières civile et commerciale depuis 2018, et familiale depuis 2019.
8. Gaylord Gabrielli, avocat collaborateur, a prêté serment le 29 septembre 2019.
9. La méthode de calcul des honoraires est établie avec vous lors du premier entretien.
10. Les rendez-vous ont lieu en présentiel ; la visioconférence reste possible en cas d'empêchement, de maladie ou d'urgence.

Ne pas reprendre : « trouvons toujours la solution », « meilleur résultat », « garantit », « faire la différence », « agir efficacement ».

Sections à ne pas faire : avis, chiffres, cas clients, FAQ, aide juridique, actualités, accès PMR, langues.
