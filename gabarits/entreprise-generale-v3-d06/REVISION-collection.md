# Révision finale d06 · revue de collection (étape 8, 26/12/2026)

Entrée : section « d06 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md` (4 F1) et défauts communs
qui le citent (1, 3, 5). Contrôle final : **0 FAIL**, 11 WARN (page-pauvre 10 sur les fiches réalisation et le
registre, phrases-copiees-accueil 1 : socle), identiques à la révision 2 (`qa/controle-revision.json`).

## Arbitrages
- **Photo d'ouverture** : la révision 2 avait mis `annexe-05` (fini) au premier aplat pour répondre au F1 #9 du jury
  p2 (« photo de bâti fini »). La revue de collection classe ce choix F1 (4e accueil sur le chantier
  `annexe-bois-terrasse`, règle des 2 accueils par chantier, défaut commun 1) et rappelle que `photo_ouverture` du
  cahier est opposable. F1 de collection + cahier l'emportent : retour à `transformation-08` (`chantier_ouverture`
  `longere-brique`, conforme à `directions.json`, aucun champ de matrice changé, donc pas de relance de
  `matrice-diversite.py`). La consigne « transformation-08 jamais dite terminée » tient : aucune légende à l'accueil.
- **Vignettes de /services/** : « largeur 100 % » contre la consigne `largeur_max`. Les deux sont tenues en
  bornant les six vignettes à la plus petite `largeur_max` des six photos (700 px) et en remplaçant la photo de
  Rénovation (`transformation-03`, 500 px) par une photo assez large.

## Corrections
| # | Niveau | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 usabilité | Six services listés deux fois en mode empilé (index du héros puis aplats) | Fait : la `nav.aplat__index` du premier aplat est retirée (balisage et CSS). En mode pile (≥ 900 × 620, mouvement permis) les tranches d'onglet restent, inchangées. | Liens de service visibles dans `.aplats` : 6, 0 doublon à 390, 360, 768 et 1440 en mouvement réduit (avant : 12, chacun en double). À 1440/1366 en mouvement : 10, les 4 « doublons » sont les tranches de la pile, recouvertes au fil de la course (hors périmètre). scrollWidth = largeur à toutes les tailles. |
| 2 | F1 design | Vignette « Rénovation et transformations » plus étroite | Fait : Rénovation passe à `transformation-07` (pièce sous toiture, baie coulissante ; services renovation + interieur ; 1600 px) ; toutes les vignettes en `max-width: min(100%, lmax commune)`, ratio 4:3 unique (inchangé). | Six vignettes identiques : 617×462 (1440), 610×457 (1366), 700×525 (768 ; avant 721 ×5 et 700), 357×268 (390), 328×246 (360). Avant : Rénovation bornée à 500 px. |
| 3 | F1 contenu (+ défaut commun 5) | « Échange / Devis / Chantier » identique sur chaque page service ; murs et doublage sur la page des abords | Fait : `etapesPage(id)` lit une table `ETAPES_SERVICE` (`src/data/pages.ts`) : 3 étapes par service dans l'ordre de `methode`, titres et phrases tirés de `services.inclus`, `equipe`, `methode` et d'exemples.json (matière que la FAQ de la même page ne reprend pas). Aucun délai, aucune visite, aucune démarche prise en charge (listes `interdit_d_ajouter` respectées). Seule ligne commune restante : « À la fin. » (fin de chantier). | 18 étapes, 0 phrase répétée entre pages ; 6 × 3 titres distincts ; page extérieur : « doublage » absent, « murs » seulement dans l'inclus « Murets et murs en gabion ». Un premier essai disait « devis gratuit » : 5 WARN cliche-metier, retirés (« gratuit » reste dans la FAQ et l'accueil). |
| 4 | F1 design (collection, défaut commun 1) | Photo d'ouverture `annexe-05`, 4e accueil sur ce chantier | Fait : premier aplat = `transformation-08` (cahier), recadré par le haut (`haut: true`, comme en révision 1). La page Toiture, isolation et façade, qui portait `transformation-08`, prend `annexe-08` (bardage bois fini, service toiture-facade) pour ne pas reprendre une photo des aplats. | Mesure de la photo du premier aplat (`currentSrc`) : transformation-08 à 1440, 1366, 390, 360, 768 et en mouvement réduit. `annexe-05` ne reste à l'accueil que comme couverture de la carte « annexe bois » de la rangée. `apercu.png` recopié (1440 × 900). |

## Non fait
- Défaut commun 3 (fiches réalisation et cartes d'image) : correctif annoncé au socle du métier
  (`realisations/[slug].astro`, `Photo.astro`, `RangeeRealisations.astro`), à propager par la session mère ; non traité
  dans ce gabarit seul. Les 10 WARN page-pauvre (fiches de 181 à 222 mots) relèvent du défaut commun 6 (données).

## Fin
Build `scripts/build-site.mjs`, élagage, `controle-gabarit.mjs` port 6370 : 20 pages, 0 FAIL, 11 WARN.
