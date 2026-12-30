# Révision 1 · bergerie-lives raw-skills (30/12/2026)

F0 : aucun. F1 : 4 corrigés. F2 : 5 corrigés. Refusés : 0. Impossibles : 0. F3 hors périmètre (non traités).
Contrôles : build OK, `verifier-livraison.mjs` OK, script Playwright ciblé à 360, 390, 768, 900, 1440 (aucun débordement, aucune erreur JS), captures pleine page, grep du texte de `dist/`. Pas de QA complète (axe, LCP non remesurés).

| Finding | Décision | Changement | Preuve |
|---|---|---|---|
| F1-1 légendes invisibles | corrigé | `site.css` : `figure` en colonne flex, image `flex:1` | bas de la figcaption = bas de la figure (écart 0) aux 5 largeurs ; les 3 légendes visibles sur la capture |
| F1-2 rive | corrigé | `infos.astro` : Meuse au-dessus du domaine, pointillé supprimé, légende « plan schématique » | captures 390 et 1440 |
| F1-3 informations manquantes | corrigé | week-end privatisé, saison piscine, sauna extérieur, wifi et TV, cuisine partagée, journée piscine 20 €, petit déjeuner en chambre ou salle, salles et formules, autres événements, citadelle, musées, marché (`data.ts`, pages) | grep `dist/` : chaque terme présent |
| F1-4 presse | corrigé | section retirée de `esprit.astro`, export et CSS supprimés | « La DH » et « Lisa » : 0 occurrence dans le texte |
| F2-1 répétitions | corrigé | liste unique d'équipements avec faits ; bande d'accueil sans phrase ni barre orpheline ; visite de 30 min sur l'accueil (carte) et Recevoir seulement | grep, captures |
| F2-2 héros éteint | corrigé (partiel pour le puits, qui reste sous le titre) | voile radial limité au bas gauche | capture 1440 : façade et aile gauche lisibles, h1 lisible |
| F2-3 « Réserver » et mariage | corrigé | Recevoir : en-tête « Demander une visite » (« Visiter » sous 60rem) vers `#visite` ; accueil : « Demander une visite » + « Réserver une chambre » ; pied : « Réserver une chambre » | href relevés par script |
| F2-4 en-tête 115 px | corrigé | 77 px à 768 (une rangée) ; téléphone 104 px en haut, environ 62 px collés après défilement, sans changement de flux | hauteurs mesurées ; à 390 défilé, nav masquée et contenu cliquable sous la première rangée |
| F2-5 privatisation hors mariage | corrigé | privatisation limitée au mariage ; séminaires « différentes salles et formules » | « privatisable » : 0 occurrence |

## Hypothèses et limites
- « Jacuzzi toute l'année » et « sauna extérieur toute l'année » : texte du site client (« Weelness »).
- Sans JavaScript, l'en-tête mobile garde ses deux rangées collées.
- Les aplats sombres des captures pleine page sont les vitres pas encore révélées (révélation au défilement).
- La mention « Plan schématique » remplace toute idée de trajet ou d'échelle.
