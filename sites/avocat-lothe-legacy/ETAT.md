# ETAT · phase 2 (construction-2)

## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comp.md, stamp ; 14 pages ; build.
- Phase 2 : menu Popover sous 68rem (sans script, Échap) ; signature motion (filets de l’index tracés une fois, filet d’accent au survol et au focus, coupé en mouvement réduit) ; états des boutons, liens, lignes ; formulaire (validation, « Rien n’a été envoyé », select matière, mise en garde) ; héros bureau qui remplit l’écran ; double gouttière mobile corrigée ; espacements des textes ; page matière : texte avant la liste au téléphone ; favicon ; build OK.
- sloplint --render (accueil, contact) : 0 FAIL, 0 REFLEX ouvert (44c, 59, 77 levés dans page.css), NOTE 58.
- Contrôle Playwright ciblé (320, 390, 961, 1090, 1280, 11 routes) : aucun débordement, nav sur une ligne, menu et formulaire vérifiés.

## Reste
- Captures complètes : agent « captures » (non faites ici).
- Phase 3 : review finish, sweep, RAPPORT.md, journal .hallmark/log.json à vérifier, pnpm index, push.
- Revue du héros auto-notée (self), faute de sous-agent.
- pnpm-lock.yaml : non commité par cette variante.
- Références Hallmark non lues : layout, anatomy, imagery, craft, genre, thème, gates, design-md, review-hero.

## Décisions et hypothèses
- Aucun téléphone ni lien d'appel : 0472/43.63.43 (site) contre 0472 43 16 06 (BCE). A confirmer par le cabinet avant publication.
- Horaires publiés avec le GSM repris comme horaires du cabinet.
- SAJ et SPJ développés correctement (aide à la jeunesse, protection de la jeunesse), le site d'origine écrit « aide judiciaire » et « protection judiciaire ».
- Retirés : « 6 avocats » de 2017, seuils et ticket modérateur, PDF de désignation anciens, article 459 cité à tort, noms des patrons de stage, phrase « retour à meilleure fortune », images clichées, Google Map intégrée (lien itinéraire à la place).
- « Conditions générales » : page d'origine réduite à une phrase, reprise sur la page Honoraires (route non gardée).
- « expertises » (liste des prestations, page Honoraires) est le mot du cabinet, pas un titre.
- Portrait et logo en basse définition : demander des originaux.
- Placeholders de format non posés dans le formulaire (aucun faux numéro ou faux e-mail affiché) ; le formulaire ouvre la messagerie (mailto), comme décidé en phase 1.
