# ETAT · phase 1 (construction-1)

## Fait
AUDIT.md, DESIGN.md, comp.md, stamp ; 14 pages statiques ; build OK (dist/avocat-lothe/legacy/) ; sloplint statique.

## Reste
- Phase 2 : nav mobile, états des contrôles, reveal éventuel, formulaire, reviews hero et finish, sloplint --render.
- Phase 3 : sweep, RAPPORT.md, journal .hallmark/log.json à vérifier.
- QA navigateur non faite (mise en page non vue ; vérifier héros à 1280x800, mobile 375).
- pnpm-lock.yaml : installation hors ligne en échec (métadonnées absentes), build OK sans ; non commité par cette phase.
- Références Hallmark non lues : layout, anatomy, imagery, craft, genre, thème, gates, design-md.

## Décisions et hypothèses
- Aucun téléphone ni lien d'appel : 0472/43.63.43 (site) contre 0472 43 16 06 (BCE). A confirmer par le cabinet avant publication.
- Horaires publiés avec le GSM repris comme horaires du cabinet.
- SAJ et SPJ développés correctement (aide à la jeunesse, protection de la jeunesse), le site d'origine écrit « aide judiciaire » et « protection judiciaire ».
- Retirés : « 6 avocats » de 2017, seuils et ticket modérateur, PDF de désignation anciens, article 459 cité à tort, noms des patrons de stage, phrase « retour à meilleure fortune », images clichées, Google Map intégrée (lien itinéraire à la place).
- « Conditions générales » : page d'origine réduite à une phrase, reprise sur la page Honoraires (route non gardée).
- « expertises » (liste des prestations, page Honoraires) est le mot du cabinet, pas un titre.
- Portrait et logo en basse définition : demander des originaux.
- sloplint statique : FAIL 34 et 50 sur src/ (CSS non rattaché) ; sur dist/ le CSS lié sous base n'est pas suivi. A trancher avec --render en phase 2 (overflow-x clip et focus-visible sont bien dans le CSS construit).
