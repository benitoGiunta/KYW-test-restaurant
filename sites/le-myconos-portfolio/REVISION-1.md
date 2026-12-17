# Révision 1 · Le Myconos · portfolio (révision ciblée F0-F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0 | aucun | - | revue : aucun F0 |
| F1-1 | corrigé | `site.ts` : `annonce.fermetures` (6 dates ISO) + `jusquau` ; `Marquee.astro` : `data-fermetures` ; `motion/setup.ts` : dates exclues de l'état et du « prochain service » | `page.clock` Europe/Brussels : 24/12 13:00 « Fermé aujourd’hui, prochain service samedi à 12:00 » ; 01/01/2027 19:00 « Fermé aujourd’hui, prochain service demain » ; 22 et 29/12 19:00 « Ouvert jusqu’à 22:00 » |
| F1-2 | corrigé | `styles/base.css` : `.table__titre` en flux normal au-dessus de la scène (plus de superposition centrée) | 0 carte sur le titre à 1440x900 et 1280x720 ; capture lue (titre et consigne lisibles) |
| F1-3 | corrigé | `reservation.astro` : meta/OG « par téléphone au +32 81 23 19 18, pendant les heures d’ouverture » | grep `dist/` |
| F2-1 | corrigé | `carte/histoire/terrasse/reservation.astro` : « du Myconos » | grep `dist/` : 0 « de Le Myconos » |
| F2-2 | corrigé | `index.astro` : photo de la salle en `lazy` ; `base.css` mobile : texte avant la photo (`order:-1`) | CDP CPU x4 + 4G lente, 2 passes : LCP 1172 et 1152 ms (élément = slogan), avant 3,7 s ; scrollWidth 390=390, 360=360 |
| F2-3 | corrigé | `setup.ts` : « Ouvert jusqu’à HH:MM » | grep `dist/` : 0 « arrivée jusqu » |
| F2-4 | corrigé | `data-jusquau` sur les 3 occurrences de l'annonce, masquées par JS après le 01/01/2027 | clock 02/01/2027 : annonce masquée ; 17-24/12 : visible |

F3 non traités (hors périmètre). Hypothèse : la photo de la salle passe sous le texte en mobile (concept intact). Build OK via q.sh.
