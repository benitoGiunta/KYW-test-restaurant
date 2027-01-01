# Révision 1 · raw-skills · Brasserie Entre Nous (REVUE-1)

0 F0. 8 F1 et 7 F2 corrigés, 0 refusé, 0 impossible. Les F3 sont hors périmètre (seul le « ± » de R17 a été remis au passage).

| id | décision | changement (fichier) | vérification |
|---|---|---|---|
| R01 | corrigé | accompagnements sur carte, accueil, maison (`data.js`, pages ; source `dossier.md`) | « gratin » dans les 3 pages de `dist/` |
| R02 | corrigé | vignette « Sur place » sur infos et maison | « Terrasse », « Ticket Restaurant » dans `dist/` |
| R03 | corrigé | « Une table à midi, ou un vendredi ou samedi soir ? » (`carte.astro`) | ancienne phrase : 0 |
| R04 | corrigé | phrase arrêtée à « écrite à la main. » | grep : 0 |
| R05 | corrigé | « au 83, rue des carmes » (`index.astro`) | « au Rue » : 0 |
| R06 | corrigé | trait continu sous le nom seul (`global.css`) | capture carte 1440 |
| R07 | corrigé | dessin du plan retiré, adresse et lien Maps gardés | `class="plan` : 0 |
| R08 | corrigé | boulettes et scampis remplacés par « Sur place » et accompagnements (`maison.astro`) | capture maison 1440 |
| R09 | corrigé | coordonnées et `geo` JSON-LD retirés | « 50,4677 », « GeoCoordinates » : 0 |
| R10 | corrigé | note « service jusqu'à » supprimée | grep : 0 |
| R11 | corrigé | « Six rubriques, du coin du boucher aux pâtes. » | « 46 lignes » : 0 |
| R12 | corrigé | flex à retour en dessous de 40 rem, marges de vignette réduites | à 390 px : 11/46 lignes sur deux rangs (noms longs), hauteur 4712 px (5751 avant) ; à 360 px : 16/46 |
| R13 | corrigé | `.colle` (mot souligné et virgule), `.insecable` au-dessus de 40 rem, `text-wrap: balance` ; h1 infos « Venir, du lundi au samedi » | lignes des h1 mesurées à 360/390/768/1024/1440. Reste « rue / des Carmes » sur l'accueil à 360 et 390 px (le groupe ne tient pas) ; à 1440, « rue des Carmes » est entier |
| R14 | corrigé | images OG rendues par Chromium : titre par page en Kalam, mention « Photo d'illustration » (`generer-visuels.mjs`), alt = titre | `og/accueil.jpg` relue |
| R15 | corrigé | titres factuels ; infos : h1 sans adresse, bloc adresse et horaires du pied masqué sur cette page (`Pied.astro`) | anciennes formules : 0 |

Build et `verifier-livraison.mjs` : OK. Aucun débordement horizontal sur les 4 pages aux 5 largeurs. Pas de QA complète (révision ciblée).
