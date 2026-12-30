# Révision 1 · Bayti raw-skills (réponse à REVUE-1)

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | Source portrait `10-mezzes-feuilles-portrait` sous 900 px en hauteur, `sizes` tenant compte de la hauteur (`Pose.astro`, `index.astro`, `404.astro`) ; hauteur du Mur bornée au bureau (`global.css`) | Agrandissement à DPR 2 : 0,66 (320), 0,91 (390), 1,12 (768), 1,27 (1024 et 1440) ; 404 à 390 : 0,87. 404 à DPR 3 : 1,31 (largeur native de la source atteinte) |
| F1-2 | corrige | `--focus` par surface ; contour rentrant sur les listes défilantes mobiles (`global.css`) | Tab sur les 5 pages à 1440 : aucun contour sous 3:1, hors le lien d'évitement (faux positif : il se superpose à l'en-tête sombre, la mesure lit le fond du body) |
| F1-3 | corrige | `.poses__defile` (`tabindex="0"`, `role="group"`, `aria-labelledby`) autour du `ul` (`index.astro`, `global.css`) | axe sur 5 pages à 1440, 768, 390 et 320 : 0 violation |
| F2-1 | corrige | Panneau à 45 %, corps du titre réduit, joints 2 px à 30 % | Panneau 648 px à 1440, 461 px à 1024 ; capture |
| F2-2 | corrige | Coupes en `.coupe`, interligne 1,05 au mobile, corps `min(4rem, 16.5vw)` | Captures 390, 360, 320 ; texte dans le panneau à 320 (286 px contre 308) |
| F2-3 | corrige | `.famille { scroll-margin-top: 72px }` sous 900 px | 390 px, 5 ancres : titre à y = 168, barre jusqu'à 148 |
| F2-4 | corrige | « Horaires », « Le menu du soir en huit services » ; « Ce qui se pose sur la table » disparaît avec sa section ; 404 inchangée | build |
| F2-5 | corrige | Trois carreaux supprimés, traiteur et contact en un seul bloc (`maison.astro`, `global.css`, `DESIGN.md`) | Captures du bloc à 390 et 1440 ; axe 0 |
| F2-6 | corrige | « Nous arrivons chez vous quelques heures avant le service, avec la mise en place et le matériel. » | capture |
| F2-7 | corrige | « 4,9/5 affiché sur bayti.be » (`index.astro`) | build |

F3 hors périmètre de la révision ciblée ; F3-2 et F3-3 restent à signaler au client.

Bilan : 10 corrigés, 0 refusé, 0 impossible. Aucun débordement horizontal de 320 à 1440 px. Pas de QA complète ni de nouvelle mesure de LCP (rôle de la revue suivante).
