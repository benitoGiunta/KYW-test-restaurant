# Fiche · consultants-gestion-d01 « Registre des opérations »

## Pour qui
Boutique de fusions-acquisitions, transmission ou finance d'entreprise qui publie beaucoup d'opérations et veut que
le volume parle avant les mots. Segments démontrables avec ces données : transmission, finance et contrôle. Gamme G1.
Parcours : filtrer le registre, ouvrir une opération (contexte, intervention, résultat), lire la fiche d'expertise,
demander un entretien ou une proposition, ou appeler.

## Sections et pages (15)
- Accueil : registre des 28 opérations (héros, filtres par type, 10 lignes puis « voir les 28 »), total FUSACQ déclaré
  (f° 01), deux métiers et huit expertises (f° 02), 9 cas racontés (f° 03), associés (f° 04), entretien (f° 05).
- Expertises (liste et 8 fiches), études de cas, cabinet, contact, proposition, 404.

## Composants
`Registre.astro` (signature, filtre par transition de vue, déroulé sous la ligne en bureau et feuille plein écran à
390 ; variante fiche), `TeteRegistre.astro` (tête des pages intérieures), `data/voix.ts`, `styles/registre.css`, et les
composants du socle (EnTete, Formulaire, Personne, PiedSite, pied KYW).

## Données consommées
Nom, téléphone, adresse, bureaux et contacts du cabinet ; `transactions[]` ; `expertises[]` (nom, résumé, déroulé) ;
`references[]` (cas) ; `consultants[]` (nom, rôle, portrait) ; `methode[]` ; `ressources[]` ; premier entretien.

## Champs vides ou absents qui masquent un bloc
- `temoignages`, `formations`, `faq` vides : aucun bloc témoignages ni formations ; les questions affichées viennent
  d'`exemples.json`.
- Opération sans référence liée : la ligne ne s'ouvre pas. Sans rôle : colonne rôle vide pour la ligne.
- Expertise sans déroulé : bloc « Repères » à la place ; sans opération ni cas : tête réduite à la famille.
- Honoraires : seul « sans engagement » est affiché, aucun tarif.

## Valeurs calculées (hors règle « valeurs absentes des données »)
Numéros de ligne, folios f° et comptes (opérations, expertises, cas, personnes, bureaux) calculés au build.

## Limites
- Sans au moins une quinzaine d'opérations publiées, le héros se vide : changer de gabarit.
- Formulaire de démonstration (aucun envoi réel).
- Structure prête, non démontrable ici : tarifs, témoignages, formations.
