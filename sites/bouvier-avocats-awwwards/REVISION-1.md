# Révision 1 (24/12/2026), revue REVUE-1.md (liste F0, F1, F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | Rubrique unique « Droit familial » avec les quatre noms ; « Droit de la famille » retirée de la page et du sommaire, gardée sur la fiche de Lise Roiseux (`src/data/site.ts`) | `#droit-familial` : Geoffroy, Justine, Lise, Claire (360, 390, 768, 1440) ; accueil « Geoffroy, Justine, Lise, Claire » ; 0 lien vers `#droit-de-la-famille` |
| F2-1 | corrigé | « Administrateur de biens » rangé avec « Curateur » sur la fiche de Thibault Bouvier (« Mandats : … »), rubrique et puce retirées ; `a_verifier` ajouté à `donnees.json` | grep dist : « Mandats : curateur, administrateur de biens », 0 ancre `administrateur-de-biens` |
| F2-2 | corrigé | Une seule mise en garde, au-dessus du bouton, texte du § 4 pour un e-mail préparé (`src/pages/rendez-vous.astro`) | 1 occurrence dans dist ; captures 390 et 1440 |
| F2-3 | partiel | `data-reveal` retiré de la photo de groupe, `fetchpriority="high"` (`src/pages/cabinet.astro`) | LCP mobile (CPU x4, 1,6 Mbit/s, DPR 2, deux passes) : 3 024 / 3 016 ms avant, 2 692 / 2 688 ms après ; reste au-dessus de 2,5 s |
| F2-4 | corrigé | Rubriques sans situations sur une ligne, matière à gauche et noms à droite (`matieres.astro`, `site.css`, `DESIGN.md`) | hauteur 1440 : 8 811 → 6 879 px ; 390 : 9 236 → 8 101 px ; aucun texte hors écran |

F3-1 à F3-3 : hors de la liste de cette passe, non traités.

Contrôles : build OK ; contrôle métier sans ALERTE (les trois « spécialisation » sont des diplômes) ; 0 erreur de script sur les captures. Premier écran de l'accueil inchangé : image OG non régénérée.
