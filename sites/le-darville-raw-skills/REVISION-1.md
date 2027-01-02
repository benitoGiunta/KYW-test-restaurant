# Révision 1 · raw-skills · Le D'Arville (REVUE-1 : F0, F1, F2)

13 corrigés, 0 refusé, 0 impossible. F3 non traités (hors périmètre de la révision ciblée).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | vedette : photo de salle 02 ; 05 déplacée sur « Les plats » (`carte.astro`) | captures carte 390 et 1440 |
| F1-2 | corrigé | congés 2027 (`data.js`) sur Venir sous le tableau, accueil et pied | grep dist + captures |
| F1-3 | corrigé | phrase sur le prix des desserts supprimée | grep dist : 0 |
| F1-4 | corrigé | filet rendu seulement si prix (`carte.astro`, `index.astro`) | captures desserts et Bon Plan |
| F1-5 | corrigé | recadrage mobile `01-facade-mobile.jpg`, terrasse plafonnée à 1200w (`Photo.astro`) | 390 DPR3, CPU x4, 4G lente, 2 passes : LCP 2,06 / 2,07 s ; héros 192 Ko, terrasse 194 Ko, accueil 537 Ko |
| F2-1 | corrigé | une ligne au-dessus de 38rem ; Réserver compact à 320 ; carte mobile : en-tête non collant (`global.css`) | hauteur 96 px à 320/390, 61 px à 768 ; carte 390 : nav à 0 après défilement ; 700 : nav sous l'en-tête |
| F2-2 | corrigé | `Le&nbsp;D’Arville`, corps `min(5.5rem,14.5vw)`, h1 descendu sur le bleu | 1 ligne de 320 à 1440, 0 débordement ; CTA dans le premier écran à 390x844 et 1440x900 |
| F2-3 | corrigé | menus en deux colonnes alignées | capture accueil 1440 |
| F2-4 | corrigé | puces seules, tracé retiré | capture maison |
| F2-5 | corrigé | « Les menus et le homard du vivier » ; Bon Plan : cuisine simple, rapide et d'actualité + trois services | capture accueil et carte |
| F2-6 | corrigé | frise courte ; section détaillée (suites à thèmes, piscine chauffée, cours de cuisine) | capture maison |
| F2-7 | corrigé | « Parking privé » ; « Schéma, sans échelle » (`infos.astro`) | grep + capture |
| F2-8 | corrigé | étiquettes « signature » retirées | grep dist : 0 |

Non vérifié : la vague de l'accueil qui suit le pointeur, vis-à-vis de la nouvelle position du h1 (mesures faites en reduced motion). Pas d'audit ni de shoot complet (revue suivante). `pnpm index` et commit non faits (dossier du site non suivi par git).
