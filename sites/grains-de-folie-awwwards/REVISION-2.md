# REVISION-2 (reviseur-site, passe 2, révision ciblée)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1b horloge | corrigé | `src/styles/site.css` : l'horloge devient une bande pleine largeur, 48 px, fond nappe, filet bas, sous le header (z-index header - 1) ; plus de boîte flottante qui coupe un mot | mesure 390/360/1440 : bande 48 px, scrollWidth = largeur ; capture accueil 390 après défilement : horloge seule dans la bande, contenu défile dessous |
| F2-1 phrase fautive | corrigé | `src/pages/histoire.astro` : phrase terminée par « Feluy. », redite des concepts d'hiver supprimée | grep dist : « Feluy. » |
| F2-2 comptoir répété | corrigé | `src/pages/reservation.astro` : mention retirée de la zone desservie (reste le pied) | grep -c comptoir dist/reservation = 1 |
| F2-3 cibles < 24 px | corrigé | `site.css` : `.pied a.link, .contacts a.link` en inline-block avec padding-block ; en mobile aussi `.index a.n` (F3-1) | mesure 4 pages x 390/360/1440 : 0 lien < 24 px sauf accueil mobile avant ajout `.index` (rejoué : voir ETAT) |

Hypothèse : une bande opaque en haut recouvre toujours le contenu qui passe dessous (comportement d'en-tête collant) ; c'est une coupe horizontale nette, plus un mot tronqué par une boîte au milieu du texte. Non vérifié : axe complet (hors périmètre).
Findings : 4 corrigés, 0 refusé, 0 impossible.
