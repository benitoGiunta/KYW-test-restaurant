# Révision 1 · themis-ambre · portfolio (avocat-v1)

| id | décision | changement | preuve |
|---|---|---|---|
| F0-1 | corrigé | Mandat de curateur et « redressement judiciaire » retirés, puces supprimées (`data/site.ts`) | grep dist : 0 « curat », 0 « redressement » |
| F0-2 | corrigé | Liste des avocats aux mentions (`mentions.astro`) ; « Avocate au barreau de Namur, gérante » sur la fiche de Me Sohet (`titre`) ; barreau de Me Canvat non affirmé | grep dist mentions et fiche |
| F0-3 | corrigé | Phrase d’homologation reformulée ; « Il s’agit de trancher… » supprimée (`data/site.ts`) | grep dist : 0 occurrence |
| F1-1 | corrigé | Paragraphe au corps courant, montant en gras 1,25 em, texte proposé ; « arrondi à l’euro supérieur » conservé (conditions du cabinet) | capture 390 et 1440 de /honoraires/ |
| F1-2 | corrigé | Lien `?souhait=rappel`, lu par `Fiche.astro` | clic mobile : « Être rappelé » coché |
| F1-3 | corrigé | Notes internes retirées ; « SRL » seul ; « Autres domaines » | grep dist : 0 occurrence |
| F2-1 | corrigé | Renvois retirés là où un bouton d’écriture existe ; agrément dit une fois (note de marge) ; listes redondantes supprimées | 1 « Préparer votre message » sur l’accueil ; capture médiation |
| F2-2 | corrigé | Note §1 supprimée, titre et phrase honoraires réécrits, pénal et médiation au chapeau | capture accueil 390 |
| F2-3 | corrigé | `.lien-seul` et liens du pied à 44 px ; liens en ligne agrandis par `padding-block` | mesure 390 : aucune cible sous le seuil |
| F2-4 | corrigé | Mise en garde, statut, domaines et notes à 17 px | mesure 390 ; capture |
| F2-5 | corrigé | Lien « Appeler » dans l’en-tête sous 900 px ; folio masqué sous 420 px, en-tête sur deux lignes sous 360 px | aucun débordement à 320, 360, 390, 768, 1024, 1440 (11 pages) |
| F2-6 | corrigé | Pied du site en `<section aria-label>` | un seul `<footer>` (kyw) dans dist |

Bilan : 12 corrigés, 0 refusé, 0 impossible (F3 hors périmètre de la révision ciblée). Publiable après revue suivante.
À trancher par le porteur : droits du portrait d’Isabelle Sohet, URL des réseaux, Me Coline Blanquart.
`pnpm index`, commit et publication : session de correction.
