# Révision 1 · don-dino · raw-skills

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | `--h-entete` pour `.index` et `scroll-padding-top`, `scroll-margin-top` sur `.famille` (site.css) | 360/390/768 : titre à 132 px ou plus, barre 61-120, titre touchable ; 1440 inchangé |
| F1-2 | corrigé | `norm` : œ vers oe, apostrophes unifiées (carte.astro) | « boeuf » et « bœuf » 3, « oeuf » et « œuf » 15, « anti pasti a l'ital » 1, « végétarienne » 1 |
| F1-3 | corrigé | h2 « Quatre plats de la carte » (index.astro) | build |
| F1-4 | corrigé | bloc « Bon à savoir » : terrasse, parking, PMR, paiements, groupes sur devis (infos.astro), d'après dossier.md | capture 390 |
| F2-1 | corrigé | `object-position: 24% 45%` sous 700 px (site.css) | capture 390 : visage et buste visibles |
| F2-2 | corrigé | `propre()` : casse conservée, gorgonzola, Végétarienne, Parmigiana, pommes de terre (site.ts ; donnees.json non modifié) | grep dist : 0 ancienne forme |
| F2-3 | corrigé | fiche remplacée par « Dino et sa maison », deux phrases (maison.astro) | capture 390 |
| F2-4 | corrigé | « Vins français et italiens » (carte.astro) | grep dist : 0 « carte est sur place » |
| F2-5 | corrigé | légende « En salle » (maison.astro) | capture 390 |
| F2-6 | corrigé | sous 700 px, rangée des pages rognée après 120 px de défilement (rendue au focus) ; 700-899 px : une ligne | visible 61 px à 360/390, 62 px à 768 |
| F2-7 | corrigé | `footer.pied` devient `section aria-label` (Base.astro) | axe : 0 violation, 5 pages à 390 et 1440 |

F3 non traités (hors consigne). Vérification ciblée uniquement ; débordement horizontal nul sur la carte (360 à 1440).
