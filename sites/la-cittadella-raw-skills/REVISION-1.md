# Révision 1 · La Cittadella (raw-skills)

13 findings F1/F2 corrigés, 0 refusé, 0 impossible (F2-5 et F2-2 : correction raisonnable, à rejuger). F3 non traités (hors liste), sauf la barre mobile devenue un `nav` nommé.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | arcs effacés (`logo-cittadella.png`) | rendu sur fond jaune : plus d'arcs |
| F1-2 | corrigé | pseudo-plan remplacé par un bloc adresse (`infos.astro`) | 0 `plan__svg` dans dist, capture 390/1440 |
| F1-3 | corrigé (recadrage) | maison : détail de la photo hero ; carte : détail de la photo 04 ; OG régénérées (`og-composer.mjs`) ; texte de la maison hors de la photo | captures ; ni « -10% » ni faux bouton |
| F1-4 | corrigé | corrections d'affichage de la citation (`donnees.mjs`) | grep dist |
| F1-5 | corrigé | tickets kraft bordés, alignés, sans inclinaison | capture section 390/1440 |
| F1-6 | corrigé | colonnes `minmax(0,1fr)`, h1 en `vw`, tableau et en-tête resserrés sous 400 px | scrollWidth sans écart à 320/360/390/1024/1440, 5 pages |
| F1-7 | corrigé | ouverture au clic et à l'ancre (`mouvement.js`), `scroll-margin-top` | 390 : `open`, titre y=166 sous la barre (132) ; au chargement `open` ; 0 erreur JS |
| F2-1 | corrigé | `clip-path: var(--carre)` | capture infos 390 |
| F2-2 | corrigé | pizza remontée en colonne droite, boutons rapprochés, h1 carte sur 2 lignes | capture 1440 |
| F2-3 | corrigé | téléphone dans l'en-tête, « Appeler » en barre mobile, horaires sous les boutons | captures |
| F2-4 | corrigé | titres factuels, « Copier le code » | grep dist |
| F2-5 | corrigé (partiel) | surtitres réduits ; tranche : horaires et téléphone. La présence du couvercle n'est pas redessinée | captures |
| F2-6 | corrigé | itinéraire et plan par adresse ; signalement dans `RAPPORT.md` | grep `destination=` |

Hypothèse : photos libres non récupérées (Wikimedia et Openverse en HTTP 429) ; repli prévu par la revue (recadrage). La photo de la carte reste petite (360 px de large, un peu molle en bureau).
