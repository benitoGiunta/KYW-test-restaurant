# Révision 1 (avocat v1) · BDS – Avocats, portfolio

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | BCE BE 0765.526.176 de Damien Philippot, sans adresse (`data/site.ts`, `pages/mentions.astro`) | grep `dist/` : présent dans `mentions/` |
| F1-1 | corrigé | soulignement permanent 2 px et flèche sur les liens de matière (`styles/base.css`) | couleur de soulignement rgb(18,70,79), capture 390 `/particuliers/` |
| F2-1 | corrigé | « L’autre porte : entreprise / particulier » (`matieres/[id].astro`) | texte relevé sur pénal et médiation |
| F2-2 | corrigé | `scroll-margin-top` sur les champs (`base.css`) | envoi vide à 360 et 390 (accueil, exposer) : radios à 112-123 px, en-tête à 69 px |
| F2-3 | corrigé | « BDS – Avocats, à Namur et Embourg » visible dans la ligne d’appel (`index.astro`, `base.css`) ; portes mobiles raccourcies | bas du bouton entreprise : 764 px à 390×844, 610 px à 360×640 |
| F2-4 | corrigé | consigne 17 px au moins nommant les deux côtés, rien d’ouvert au départ, resserrement sous 820 px de haut, portraits de la couture masqués sous 760 px (`Couture.astro`, `site.ts`) | bas de la couture : 676 px à 1366×700, 687 à 1280×720, 888 à 1440×900 |
| F2-5 | corrigé | pastilles redondantes retirées (matières à deux faces, mentions, honoraires, avocats, contact, exposer) ; phrase des Mentions remplacée par un fait (`Seuil.astro`, pages) | aucune pastille sur contrats et mentions ; « valent des deux » absent de `dist/` |
| F2-6 | corrigé | matières publiées par les avocats cités ; bloc méthode de calcul (phrase du cabinet), protection juridique, honoraires, téléphone (`matieres/[id].astro`) | captures 1440 pénal et contrats |
| F2-7 | corrigé | texte « Le cabinet » en phrases courtes, mêmes faits, domaines toujours attribués aux collaborateurs (`site.ts`, `index.astro`) | « Outre les avocats » absent de `dist/` |

Vérification commune : build passé, 16 pages à 360 et 390 sans débordement ni erreur console. F3 non traités (F3-5 amélioré au mobile).
Hypothèse : aide juridique non ajoutée aux fiches matière (le cabinet ne la mentionne pas, déontologie § 6).
