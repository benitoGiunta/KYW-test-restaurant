# Révision 1 · Ko Lanta · raw-skills

Révision ciblée F0/F1/F2 (aucun F0). Vérifications : build OK, mesure Playwright (320 à 1440 px), captures ciblées à 390 et 1440, grep dans `dist/`. Pas d'audit complet ni d'axe.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Numéro affiché près du CTA de l'accueil et de la fin de carte, et dans le bouton d'en-tête dès 1024 px (`Reserver.astro`, `Entete.astro`, `index.astro`, `carte.astro`) | Captures 1440 et 390 |
| F1-2 | corrigé | Libellé d'index « Autres plats », retour à la ligne dès 1024 px, masque retiré (`site.ts`, `global.css`) | Débordement de l'index 0 à 1024, 1280, 1440 (2 lignes à 1024) |
| F1-3 | corrigé | Titre « La salle », fin de phrase sur le site supprimée (`maison.astro`) | grep « de ce site » : 0 |
| F1-4 | corrigé | Surtitre sous l'arche, arche mobile réduite (`global.css`) | À 390 : bas de l'arche 387, surtitre 411 |
| F1-5 | corrigé | Trois photos empilées sous 768 px (`global.css`) | Débordement de `.arcade__rang` : 0 à 320, 360, 390 |
| F2-1 | corrigé | Fautes corrigées à l'affichage, menus compris (`site.ts`) ; `donnees.json` intact | grep des formes fautives : 0 |
| F2-2 | corrigé | Bloc « La salle et comment venir » : photo, horaires avec mardi fermé, liens Venir et La maison (`index.astro`) | Capture de la section à 390 et 1440 |
| F2-3 | corrigé | « Suivre Ko Lanta » et deux phrases tirées du texte du site client (dossier l. 19) (`maison.astro`) | grep « au jour le jour » : 0 |
| F2-4 | corrigé | En-tête mobile sur une ligne (nom en texte masqué, arche seule) ; index recalé (`global.css`) | 58 px à 360 et 390 ; reste sur 2 lignes à 320 (99 px, index calé dessous) |
| F2-5 | corrigé | « 56 plats, du Tom Yum au homard » (`carte.astro`) | grep « 56 numéros » : 0 |

F3 non traités, sauf F3-3 (index bureau à `top: 4.25rem`), fait avec F1-2.
