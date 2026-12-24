# Rapport · entreprise-generale-v2-d05 « Ton sur ton »

Concept : le site prend la couleur de la matière de chaque chantier (nuancier de chantier : brique, pierre bleue, bois).

## Contrôle (phase 3 après la révision héros, `qa/controle-heros.json`)
21 pages, **0 FAIL**, 12 WARN. Captures refaites : `qa/captures/` (840 captures, 84 planches, 0 erreur).
- cliche-metier 9 : « devis gratuit », « 25 ans » : faits présents dans les données, repris tels quels.
- image-surdimensionnee 1 (combles aménagés) : deux variantes de 648 px affichées à 200 px, 2 à 3 Ko chacune.
- phrases-copiees-accueil 1 (/devis/) : phrases du `Formulaire` du socle et liste des communes.
- page-pauvre 1 (/zone/, 214 mots, cahier 180) : matière épuisée (4 entrées, siège, horaires, 2 questions).
- Planches relues (accueil, service Construction neuve) : ouverture sur la pierre bleue tenue de 1440 à 360. À 360 et
  390, la photo Pierre bleue, cadrée étroit, montre aussi le bas de la porte en bois au-dessus des marches.

## Corrigé en phase 3
- `Vue.astro` : titre de réalisation répété dans la légende quand le sujet de la photo commence déjà par lui
  (page service Aménagements intérieurs).

## Leçons structurelles
- Une légende « titre : sujet » doit vérifier que le sujet ne commence pas par le titre.
- Chromium sans tête saute parfois la transition de vue entre documents : un script de capture réessaie.
