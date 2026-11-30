# Révision 1 · Oh Happy Food awwwards (ciblée F0/F1/F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | « lieu exact… confirmation » supprimé (`site.ts`) ; intro réservation « Appelez Gwen au 0498 57 73 21 ou écrivez-lui… » (`reservation.astro`) ; « Renseignements auprès de Gwen » | grep dist : 0 occurrence de « confirmation de la date », « inscription », « Gwen répond » |
| F1-2 | corrige | « principalement à index glycémique bas, sans gluten et sans lactose de vache » (`site.ts` typeCuisine/valeurs, `index.astro`) ; JSON-LD et meta suivent | grep dist : 0 « sans gluten ni » ; « principalement » présent sur l'accueil |
| F2-1 | corrige | `data-tourne` retiré de l'assiette 404 (`404.astro`) | mesure Playwright : scrollWidth = largeur et scrollX 0 à 768/1024/1440 |
| F2-2 | corrige | `tabindex="0"` sur `.themes__rail` (`ateliers.astro`), sans role (leçon axe `listitem`) | tabindex=0 et axe 0 violation à 390 px Ateliers |
| F2-3 | partiel | image du hero plafonnée à 960 px (`widths` [480,800,960]) ; pas de preload (déjà eager + fetchpriority high, risque de retarder) | LCP non remesuré (budget) ; gain non promis |
| F2-4 | corrige | « (à confirmer) » après l'e-mail en pied (`Footer.astro`) ; e-mail retiré du JSON-LD (`Base.astro`) | grep dist : `"email"` 0 |
| F2-5 | corrige | « Tarifs sur demande » retiré (`site.ts`) | grep dist : 0 |
| F2-6 | corrige | « Wépion fait partie de Namur. » | grep dist : « rive gauche » 0 |
| F2-7 | corrige | « Une date, un atelier, dès huit personnes. » (`Footer.astro`) | grep dist : « huit couverts » 0 |
| F2-8 | corrige | « Partenaires affichés sur le site actuel » (`a-propos.astro`) | grep dist : « Producteurs » 0 |
| F3-1, F3-2 | corrigés en passant | espaces insécables avant « : » (Photos, Pas de carte ici, partage) ; « Quelques plats » | grep dist : « Ce qui sort » 0 |
| F3-3 à F3-7 | non traités (hors périmètre F0 à F2) | | |

Hypothèses : l'intro de réservation reprend le téléphone du dossier. DESIGN.md inchangé. Build OK (`dist/oh-happy-food/awwwards/`).
