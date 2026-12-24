# Révision 1 · Goisse-Lamal & Associés · legacy

Périmètre : F0, F1 et F2 de `REVUE-1.md`. Les F3 ne sont pas traités. 4 corrigés, 0 refusé, 0 impossible.

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F0-1 | corrige | `mentions-legales.astro` : responsable du traitement, adresse, BCE et contact `mailto:`, avant le lien vie privée | capture 1440 de la page Mentions ; contrôle métier : 0 ALERTE |
| F1-1 | corrige | `Nav.astro`, `page.css` : nom en texte sur deux lignes sous 40 rem ; logo retiré sous 30 rem, faute de place ; sous 22,4 rem, « Goisse-/Lamal » seul (« & Associés » reste lu par les lecteurs d'écran) | 320, 360, 390, 417, 430, 480, 481, 520 px : en-tête 73 px, téléphone et « Menu » dans la fenêtre, corps 17 px ; captures 320 et 390 |
| F2-1 | corrige | `Gens.astro`, `page.css` : nom en tête de la colonne de texte, biographie retirée, lien « Voir sa fiche » et liste de ses matières (`matieresDe`, couples vérifiés par la revue) | captures 1440 et 390 ; sloplint : 0 FAIL, 0 REFLEX, 0 WARN (sans la liste, REFLEX 77 « section mince ») |
| F2-2 | corrige | vie privée `index.astro` : finalités, données et origine, destinataires, secret professionnel et sécurité, durée de conservation avec son point de départ, d'après les sections II à V de la source | capture 390 ; sloplint : 0 FAIL, 1 WARN (77, page de 4 sections) |

Image OG non régénérée : le texte du premier écran au bureau ne change pas.

## À confirmer avec le cabinet (rien à afficher)
- La politique de vie privée source cite la loi antiblanchiment du 11/01/1993 et ses cas d'identification : ce texte est remplacé par la loi du 18/09/2017, il n'est pas repris.
- La source désigne l'ancienne « Commission pour la protection de la vie privée » : la page renvoie à l'Autorité de protection des données (inchangé).
- La source prévoit une transmission de données « de sa propre initiative » : reprise avec sa condition, à valider au regard du secret professionnel.
- La source ne donne pas de base légale par finalité.
