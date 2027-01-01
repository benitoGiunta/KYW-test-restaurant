# Révision 1 · réponse à REVUE-1.md (F0 : 0 · F1 : 4 · F2 : 5, tous corrigés)

Les F3 ne sont pas traités (hors périmètre de cette passe).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Visages des clients (et de l'équipe en salle) floutés à la source dans `src/assets/photos/` 01, 02, 04, 05, 09 (ellipses posées à la main ; originaux intacts dans `data/restaurants/`). 07 (serveur qui pose) non touchée. | lecture des 5 images floutées ; rebuild ; capture `infos/` à 320 |
| F1-2 | corrigé | Libellés « Terrasse » et « Infos » sous 64 rem (suite « & véranda / & accès » masquée visuellement, gardée pour le nom accessible), plus de défilement ni de fondu (`Base.astro`, `global.css`) | bord droit de la nav : 370/390, 340/360, 310/320 |
| F1-3 | corrigé | « ouverte en continu dès 9 h » (`index.astro`) | grep `dist/` |
| F1-4 | corrigé | « bolognaise, boulettes et desserts préparés maison, aloyau Bleu Blanc Belge » (`maison.astro`) | grep `dist/` |
| F2-1 | corrigé | `overflow-x: clip` sur `.scene`, `.assiettes`, `.infos-tete` | `scrollWidth` = largeur à 390, 360, 320 sur les 5 pages |
| F2-2 | corrigé | chevron sur chaque rubrique, retourné à l'ouverture (`global.css`) | capture `carte/` 390 |
| F2-3 | corrigé | `.service` en grille 2 × 2 sous 64 rem, plus de zone défilante | capture 390, légendes entières (axe non relancé) |
| F2-4 | corrigé | « 12 rubriques » (`carte.astro`) ; « cent couverts au total. La brasserie est ouverte en continu dès le matin. » (`index.astro`) | grep `dist/` |
| F2-5 | corrigé | « Plats à emporter : renseignements au 081 30 76 65 » (`infos.astro`) | grep `dist/` |

Hypothèse : visages floutés, le fauteuil roulant de la photo 04 ne désigne plus une personne ; la photo n'est pas recadrée.
