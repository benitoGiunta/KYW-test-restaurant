# REVISION-1 · sushi-world-namur · legacy

Liste traitée : aucun F0 ; F1-1 ; F2-1 à F2-6. F3 non traités (hors liste). Rebuild via `scripts/q.sh` : exit 0.

| Point | Correction | Vérification |
|---|---|---|
| F1-1 | « Tous les plateaux, de 13,90 € à 124,90 € », bornes calculées depuis `carte` (min catégorie) et `menus` (max) | grep du dist : « de 13,90 € à 124,90 € » |
| F2-1 | « Sushi World compte plusieurs restaurants en Belgique » | grep « huit » = 0 |
| F2-2 | libellé « Page des restaurants », `aria-label` « <ville>, page des restaurants Sushi World » (contient le libellé visible) | grep aria-label Gerpinnes |
| F2-3 | « (adresse générale de l’enseigne) » après l’e-mail (page restaurant et pied) | présent dans le source |
| F2-4 | pied du site `<footer>` devenu `<div class="foot">` ; `kyw-footer` seul `contentinfo` | 1 `<footer>` par page (mesure) |
| F2-5 | `.nav__logo` padding-block 5 px ; `.sec__more .link` inline-block + padding .35rem | cibles mesurées : logo 35 px de haut (1440, 390, 320), lien 36 px ; 0 débordement |
| F2-6 | JSON-LD Restaurant (adresse, tel, lun-sam 11:30-21:30, dimanche omis) + og:* + twitter:card dans `Base.astro` | 1 `ld+json` par page ; og:image = photo 03 |

Hypothèse : horaires du JSON-LD dérivés de `horaires` (dimanche fermé, à confirmer, donc omis). Pas de capture visuelle complète : changements de texte et de marge limités. Pas de serveur lancé durablement (serveur de mesure arrêté en fin de script).
