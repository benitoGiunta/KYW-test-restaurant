# Révision 1 · Makimono raw-skills

Révision ciblée F0, F1, F2. Les F3 sont hors périmètre. Build : `.logs/revision-build.log`. Mesures : 360, 390 et 1440 px.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | Titre « Tous les soirs, et le midi du lundi au samedi » (`infos/index.astro`) | grep dist : « sept jours sur sept » 0 |
| F0-2 | corrigé | Bornes protéine calculées depuis `carte.json` (`carte/index.astro`) | « 3,00 à 6,00 € » affiché, ancienne borne 0 |
| F1-1 | corrigé | Au chargement et sur `hashchange` : ouverture puis défilement vers la famille visée | clic depuis l'accueil : `open=true`, haut à 169 px = bas de l'index (390), 111 px sous un en-tête de 90 px (1440) |
| F1-2 | corrigé | `--h-entete` mesurée (`Base.astro`), index et `scroll-padding` alignés, `scroll-margin-top` mobile | « Nigiri » touchable à 10, 50 et 90 % de sa hauteur ; « Les boxes » à 182 px sous l'index |
| F1-3 | corrigé | Phrase « recommandation du chef » et « signalées à la carte » retirées (`data.js`) ; reste « Options végé : Yam Tempura, Tofu Frit » | grep dist « signalée » 0 |
| F1-4 | corrigé | h1 « Fait avec amour, rue Saint-Loup » (`la-maison`) | grep dist |
| F2-1 | corrigé | `00-logo-detoure.png` (fond retiré, rogné), `mix-blend-mode` supprimé, logo à 66 % dans le disque 404 | captures en-tête et 404, 390 et 1440 px |
| F2-2 | corrigé | Boxes placées avant les Softs et ajoutées à l'index | ordre des blocs vérifié |
| F2-3 | corrigé | « € » après chaque protéine, « (€) » supprimé | capture carte 1440 ; grep « (€) » 0 |
| F2-4 | corrigé | « rolls », « nigiri », « bowls », « boissons »… | compteurs relevés dans la page |
| F2-5 | corrigé | `tabindex="0"`, nom accessible, indice « Faites glisser pour voir les trois » en mobile | axe carte : 0 serious/critical à 360 et 390 |
| F2-6 | corrigé | Légende « Schéma, non à l'échelle » | capture du plan |
| F2-7 | corrigé | « Commander à emporter » (principal, Deliverect pickup) et « Commander en livraison » (bouton « Livraison » du site actuel) ; Ordering Club et Uber Eats retirés | grep dist « Uber », « Ordering » 0 |

Axe (carte, infos, 404) : 0 violation serious/critical ; console 0 erreur ; aucun débordement horizontal.

Hypothèses : le lien `makimono.be/online_order` sert à la livraison (d'après le bloc « Livraison » du site actuel).
Non vérifié : `pickup.deliverect.com/makimono/` (action principale), à ouvrir dans un navigateur avant publication.
