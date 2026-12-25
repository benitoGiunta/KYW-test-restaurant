# Révision finale · revue de collection (d07 « Maison en coupe »), 24/12/2026

Entrée : section « d07 » de `data/portfolio-entreprise-generale-v2/REVUE-COLLECTION.md` (§ 7) et défaut commun n° 1
(méta-discours) et n° 3 (fiches sans récit). Contrôle final : `qa/controle-revision.json`, **0 FAIL**, 18 WARN
(page-pauvre 14, cliche-metier 3, phrases-copiees-accueil 1 ; avant : 0 FAIL, 28 WARN).
Preuves : captures avant/après dans le scratchpad (`entreprise-generale-v2-d07-coll/`), mesures Playwright à 1440 et
390, mouvement normal et réduit.

| Niveau | Correction | État | Preuve |
|---|---|---|---|
| F0 contenu | Note interne « Aucune fiche n'a cette partie pour sujet principal (rangé sous murs) » sur /realisations/ | **fait** | `grep -rl "sujet principal\|rangé sous" dist/gabarits/entreprise-generale-v2-d07` → 0 fichier. Le groupe Toiture liste désormais, en filets, la fiche qui touche la toiture (grange, avec son texte) et le service « Toiture, isolation et façade » (résumé), sans phrase sur le rangement. Phrase de méta-discours photo du chapeau retirée aussi (« Chaque photo dit ce qu'elle montre… »). |
| F1 design | Fiches sans moment fort : avant/après de la grange en grand | **fait** | Nouveau bloc `.moment` sous le titre : « Avant » / « Après » (ou « Pendant » / « Après » si la première photo est un chantier) en Gloock `--t-xxl`, filet à l'aplat de la partie, deux photos 650 × 488 côte à côte à 1440 (y = 582, même rangée), empilées 357 × 268 à 390. Choix automatique : l'après = photo `fini` ≥ 1000 px, sinon la couverture si son sujet ne dit pas l'inachevé ; l'avant = photo « avant travaux / gros œuvre / terrassement / coffrage ». S'applique à la grange, à la maison en brique (Pendant/Après) et à garage-et-piscine ; les fiches sans paire honnête gardent la grande photo d'ouverture (annexe en brique foncée, combles : aucune photo finie qui montre l'ouvrage). Captures identiques en mouvement normal et réduit (boîtes mesurées identiques). |
| F1 design | Étapes à raison d'une photo et d'une légende chacune | **fait** | La liste « photo par photo » (texte seul) et la galerie aux légendes courtes redondantes sont remplacées par une liste `ol.etapes` : une photo par étape (761 × 571 à 1440, 7/5 avec la légende au pied à droite ; pleine largeur à 390), numéro 01, 02… en Gloock, état, légende complète. Titre « Pendant les travaux » (1 étape), « Le chantier, étape par étape » ou « Autres vues du chantier » (toutes finies). Les photos à `largeur_max` faible (combles, 200 px) restent à 1,3 × leur largeur. `scrollWidth` = largeur à 1440 et 390. |
| F2 contenu | « devis gratuit » répété 8 fois | **fait** | 13 occurrences dans le HTML (texte + JSON-LD) avant → 2 après (accueil et /devis/, étape « Devis » du dossier). La question « Le devis est-il gratuit ? » ne figure plus dans la FAQ des six pages de service ; elles reprennent les trois autres questions du dossier, deux par page (`data/questions.ts`). cliche-metier : 8 WARN « devis gratuit » → 2. |
| F2 design | Texte de 13 px sur maison-brique-baie-cintree | **fait** | `.etat` 0,75 rem → 0,875 rem (14 px) dans `base.css`, légendes du panneau 13 px → 14 px. Mesure DOM : textes < 13 px sur la fiche 12 → 0 (1440 et 390), plus petite taille 14 px ; WARN texte-petit-13 disparu (3 → 0). |

## Effets de bord mesurés

- Mots visibles des fiches (règle page-pauvre, seuil WARN 250) : la galerie supprimée retirait des légendes courtes ;
  compensé par les postes inclus des services liés (« Comprend : … », donnée du dossier). Bilan : grange 149 → 143,
  maison en brique 226 → 196, autres fiches ± 15. Toujours WARN (déjà WARN avant), aucun FAIL ; le manque de récit vient
  des données (commune, année, durée `null`, déjà dans `client/a-demander-au-client.md`).
- Hauteur des fiches à 390 : grange 3308 → 3173, maison 4819 → 4511 (pas de hausse).
- `apercu.png` non recopié : le haut de l'accueil n'a pas changé (seule la légende du panneau passe de 13 à 14 px).

## Non fait

- Rien dans la liste. Les WARN restants (page-pauvre des fiches et services, « 25 ans d'expérience », phrases du
  formulaire du socle répétées sur /devis/) sont hors liste et tiennent aux données ou au socle.
