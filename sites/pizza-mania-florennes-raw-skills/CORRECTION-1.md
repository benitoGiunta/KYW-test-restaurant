Anti-slop : avant 0/0 → après 0/0 (Impeccable 4.13.20)

# Correction 1 · pizza-mania-florennes-raw-skills (01/01/2027)

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| 01 | disposition | corrige | teinte claire de la toque jusqu'à 1899 px (au lieu de 1699) | captures 1728 et 1920 : titre lisible, toque dégagée à 1920 |
| 02 | disposition | corrige | index sur deux rangées dès 960 px de large et 600 px de haut, rail sinon ; marge d'ancrage adaptée | 901x700 et 932x430 : index 55 px ; `#pasta` à 901 : titre visible |
| 03 | animation | corrige | `width: 6.5rem` de la toque suiveuse déplacée dans `mouvement.css` | 104 px calculés à 1440, survol : noms non couverts |
| 04 | contenu | corrige | `og/maison.jpg` porte « La pizzeria place Baurain » | image relue |
| 05 | disposition | refuse | « Miami » décalé : animation d'entrée au défilement encore en cours sur la dernière ligne, pas un défaut | `mouvement.css` : `animation-timeline: view()` sur `.affiche__nom` |
| 06 | lisibilite | corrige | liens du pied en `inline-block` avec marge verticale | 36 px de haut |
| 07 | langue | corrige | apostrophes typographiques dans les textes des pages carte, maison, 404 ; noms de plats du dossier inchangés | build OK |
| 08 | disposition | corrige | 4 images OG régénérées, toque entière au-dessus du bandeau | images accueil et maison relues |
| 09 | langue | refuse | avis de Marie : correction des fautes sans changement de sens | `data.js` |
| 10 | contenu | refuse | « 4 fromages » : la source ne détaille pas les fromages | `donnees.json` |

Horaires du dimanche : `donnees.json` (site du client) donne 7 jours sur 7, Facebook lundi à samedi. Le site n'affiche que « 17 h 30 à 22 h », sans jour, et invite à appeler ; le JSON-LD n'a pas d'horaires. Rien à changer ; à vérifier auprès du restaurateur.
Photos : seul le logo est utilisé, aucune photo de plat ou de salle.

Captures après correction (regardées, puis supprimées) : `.shots-a4-apres-pizza-mania-florennes-raw-skills/planche-accueil-carte.png` et `planche-maison-infos.png`, desktop et mobile, ids 01 à 03, 06 et 07. La page 404 n'a pas été capturée.
Contrôles : build OK, scan brouillon vide. Marqueur refusé (journal de lecture absent dans cet environnement) ; les 4 planches ont été ouvertes avant modification.
