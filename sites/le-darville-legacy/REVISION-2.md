# Révision 2 · Le D'Arville · legacy
| id | décision | changement | preuve |
|---|---|---|---|
| F0 | aucun | - | - |
| F1-1 procédure inventée (chèque cadeau) | corrigé | `src/pages/cheque-cadeau.astro` : phrase « Pour l'obtenir, appelez ou écrivez-nous » supprimée ; boutons Appeler / Écrire gardés, slot « à confirmer » conservé | grep « appelez ou » dans dist : 0 |
| F2-4 écart sous-titre / contenu (84 px) | corrigé | `src/styles/page.css` : `.pagehead + section { padding-top: 16px }` (24 + 16) | mesure Playwright lead -> premier contenu : 40 px à 1440 et 390 (cheque-cadeau, seminaires, traiteur-noel) ; la preuve de REVISION-1 (24 px) était fausse : 84 px mesurés avant |
| F3-7 .conges 14 px (hors périmètre, trivial) | corrigé | `page.css` : font-size text-md | non mesuré (élément absent des pages testées) |
Non traités : F3-1 à F3-6 (hors périmètre). Build OK (9 pages). sloplint non relancé (changement de padding et de texte seulement). Serveur port 4932 arrêté.
