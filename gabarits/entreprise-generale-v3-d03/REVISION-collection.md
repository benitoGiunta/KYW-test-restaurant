# Révision finale d03 (revue de collection, 26/12/2026)

Source : section « d03 » de `data/portfolio-entreprise-generale-v3/REVUE-COLLECTION.md`, plus les défauts communs qui
concernent d03 (n° 4, formulaire `mailto`). Port 6364. Preuves : `qa/revision-finale/` (captures et `mesure.mjs`).

## Arbitrages
- R8 contre la matrice de diversité : le plan de fond reste clair (table sur un plan blanc posé sur la teinte #E4E6DF).
  Un plan sombre sous la table aurait fait basculer le fond perçu du premier écran (`fond_percu: clair_neutre` du
  cahier) et rouvert la planche des héros. On garde la direction et on lui donne du relief.
- F1 technique « Préparer l'e-mail n'envoie rien » : la revue la renvoie à une décision unique de la session mère sur le
  socle commun (`Formulaire.astro`, défaut commun n° 4). Le rôle interdit une version maison d'un composant du socle :
  rien n'est changé ici.

## Corrections
| # | Niveau | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1 | F1 usabilité | À 390, le « + » partait à droite, à côté de la flèche. | **Fait.** Le dernier mot du nom et le « + » sont dans un même `span` en `white-space: nowrap` (`TableServices.astro`, `coupe()`). Le « + » suit donc toujours le dernier mot, même quand le nom passe à la ligne. Le décalage au survol passe de `span:first-child` à `.table__libelle`, parce que les `span` imbriqués auraient été décalés deux fois. | `mesure.mjs` : écart « + »/dernier mot de 11 px à 390 et de 14 px à 1280, 1366 et 1440, toujours sur la même ligne (6 sur 6), en mouvement normal et en mouvement réduit. Il reste 53 px au moins entre le « + » et la flèche à 390. Capture `n-390.png`, à comparer à `revue-collection/…-d03-mobile.png` (« + » à x ≈ 300, collé à la flèche). |
| 2 | F1 technique | « Préparer l'e-mail » n'envoie rien. | **Non fait**, renvoyé à la session mère (défaut commun n° 4, socle commun). | Socle intact : `Formulaire.astro` n'est pas modifié. |
| 3 | F1 design (R8) | Fond sans accent ni relief, sections peu distinctes. | **Fait.** L'ouverture passe sur la teinte (#E4E6DF). La table des services est posée sur un plan blanc, avec un filet olive de 3 px en tête et une ombre portée courte. Au mobile, ce plan va d'un bord à l'autre de l'écran. Les familles (Construire, Rénover, Aménager) passent en olive. L'alternance devient : teinte (ouverture), clair (réalisations), sombre (équipe), clair (devis, formulaire sur un plan teinté au filet olive, en écho de la table), teinte (pied). Avant, on avait : clair, teinte, sombre, teinte, teinte. | Fonds calculés : ouverture rgb(228,230,223), table #fff, réalisations et devis transparents (#F8F8F6), formulaire rgb(228,230,223). Captures `n-1440.png` et `r-1366.png`. Bas de la table à y = 701 à 1440×900, 1366×768 et 1280×720 : la table entière reste au premier écran. scrollWidth = largeur d'écran à toutes les tailles, ligne ouverte comprise (`ouverte-390.png`). 0 erreur de page. |
| 4 | F3 contenu (galerie) | `photo_ouverture` à `null` dans `directions.json`. | **Fait** (une ligne). | `matrice-diversite.py entreprise-generale-v3` : 0 FAIL, 0 WARN. |

## Fin
- Build : `scripts/build-site.mjs gabarits/entreprise-generale-v3-d03` (20 pages), puis `elaguer-dist.sh`.
- `controle-gabarit` sur les 20 pages (`qa/controle-revision.json`) : **0 FAIL**, 19 WARN, les mêmes qu'avant (page-pauvre 12, qui demande des données client, et cliche-metier 7).
- `apercu.png` recapturé (1440×900), puisque le haut de l'accueil a changé.
