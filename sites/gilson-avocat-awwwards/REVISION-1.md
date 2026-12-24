# Révision 1 · gilson-avocat · awwwards

12 findings F0 à F2 : 12 corrigés, 0 refusé, 0 impossible. F3 hors périmètre, sauf F3-1 et F3-2 (corrigés au passage).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | précision prouvée sous chaque nom du rang « contrats et commercial » ; chapô du tableau reformulé (`index.astro`, `site.css`) | captures 1440 et 390 du tableau : Guillaume Van de Laer « droit des contrats, droit du bail » |
| F1-1 | corrige | adresse complète au-dessus du numéro (`index.astro`) ; marges réduites à 320x640 | bas de l'adresse : 351 (320), 375 (360), 349 (390), 252 (1024), 272 (1280), 278 (1366) px |
| F1-2 | corrige | chapô « compétences particulières » retiré (`matieres.astro`) | 0 occurrence dans `dist/` |
| F2-1 | corrige | libellé visible « Nouveaux clients » (`Base.astro`, `site.css`) | présent sur les 6 pages ; en-tête 149 px au téléphone, 61 px au bureau ; aucun débordement |
| F2-2 | corrige | « un avocat vous oriente » (`index.astro`) | « vous répond » : 0 |
| F2-3 | corrige | lien du pied vers `rendez-vous/#lignes` (`Base.astro`) | 6 pages |
| F2-4 | corrige | mise en garde e-mail retirée (`rendez-vous.astro`) | 0 occurrence |
| F2-5 | corrige | « pour son propre compte ou par sa société » (`mentions.astro`) | 1 occurrence, « titre personnel » : 0 |
| F2-6 | corrige | sous-titre « droit pénal » non rendu (`site.ts`, `index.astro`) | capture du tableau |
| F2-7 | corrige | titre et sous-titre dans `.registre__tete` | écart titre/sous-titre 0 px sur les 7 rangs qui en ont un |
| F2-8 | corrige | élision « Portrait d’ » (`Portrait.astro`) | « Portrait de Olivier » : 0 |
| F2-9 | corrige | liens de titre de matière à 44 px (`site.css`) | hauteur minimale mesurée 44 px |
| F3-1 | corrige | apostrophe typographique dans la rue (`site.ts`) | build |
| F3-2 | corrige | `og.png` recomposée, coupure « rendez-/vous » supprimée | image relue |

Vérifications : build vert, contrôle métier 0 ALERTE, 0 erreur de script sur l'accueil à 8 largeurs.

## à vérifier (hors site)

- Numéro BCE de la SRL « Avocat Olivier VAN de LAER » (absent des données).
- Phrase du cabinet sur les « compétences particulières » de chaque membre : non soutenue par toutes les fiches, retirée.
