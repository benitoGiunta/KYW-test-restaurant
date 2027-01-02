# Révision raw-skills · Le Méchoui · passe 1 (02/01/2027)

Périmètre : F0 (aucun), F1 (5), F2 (8). F3 non traités. Build OK, verifier-livraison OK, axe 4.14 : 0 violation (5 pages, 1440 / 390 / 320), 0 débordement.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | « Fermé le mardi, et le mercredi midi » (`pages/infos.astro`) | grep dist |
| F1-2 | corrigé | « Horaires indicatifs » sur infos et dans le pied (`infos.astro`, `site.ts`). « À confirmer » évité : rejeté par verifier-livraison | grep dist, R19 OK |
| F1-3 | corrigé | « Couscous composés », « cinq plats de la carte » (`carte.astro`, `index.astro`) | grep dist |
| F1-4 | corrigé | masque et défilement retirés, corps et écarts réduits (`global.css`) | 4 liens sur 1 rang, bord droit 370/390 et 300/320 |
| F1-5 | corrigé | photo calée à gauche sur la grille (1066 px, R5), broche à cheval sur son bord bas, légende à droite dès 1340 px (`global.css`) | capture 1440x900, action à y=862 |
| F2-1 | corrigé | en-tête non collant sous 760 px, index de carte à `top: 0` | position `relative` à 390 et 320 |
| F2-2 | corrigé | `sizes` 200vw en mobile (`index.astro`) | grep dist, largeur naturelle 780 pour 350 affichés à DPR 1 |
| F2-3 | corrigé | « Photo d'illustration » visible, `data-placeholder="true"` | capture. Droits de l'image à vérifier avant publication (impossible ici) |
| F2-4 | corrigé | pastilles de la 404 devenues des liens (`Broche.astro`, `404.astro`) | captures 404 |
| F2-5 | corrigé en partie | pastilles et écarts resserrés | 1440 : 6 sur 1 rang ; héros 390 : 4+2, 320 : 3+3 ; 404 : 1 rang. Reste à 320 sur la carte : 4+1 et 3+1 |
| F2-6 | corrigé | `openingHoursSpecification` avec la réserve en `description` (`site.ts`) | 11 créneaux |
| F2-7 | corrigé | pied en `aside` nommé, signatures hors `footer`, barre mobile en `nav` nommé | axe 0 |
| F2-8 | corrigé | pointe raccordée au trait, bloc réduit. Aucun repère vérifié au dossier, aucun ajouté | captures du plan 1440 et 390 |

DESIGN.md mis à jour (R3, R14).
