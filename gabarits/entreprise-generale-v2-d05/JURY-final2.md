# JURY-final2 · entreprise-generale-v2-d05 « Ton sur ton »

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","7 F0/F1","3 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6,65 < 7,2 ; 7 F0/F1 ; 3 F2 design/usabilité > 2.
- Notes : design 6,5 ; usabilité 7 ; créativité 6,5 ; contenu 6,5 (note stricte 6,65).
- Étalon : en dessous (gabarit design 7 / créativité 7 ; étalon design 8 / créativité 7).
- Signature en image fixe : tenue.

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Horaires inventés : « samedi et dimanche fermé » au pied de toutes les pages et « Fermé, ouvre lundi à 8 h » sur /devis/ et /zone/ (jour férié supposé). donnees.json ne donne que « lundi au vendredi, 08:00-19:00 » (lib/horaires.ts, Horaires.astro). Déjà relevé en p3, non corrigé. |
| 2 | F1 | contenu | Couvertures finies : restent en chantier la photo de tête de /services/construction-neuve/ (maison sous échafaudage), celle de /services/toiture-facade/ (annexe aux baies vides) et le bloc « Extensions et annexes » de l'accueil (annexe en gros œuvre). Vues plus abouties : neuf-03, annexe bardée finie, bâtiment rénové. |
| 3 | F2 | contenu | Carte « Terrasses et allées en pierre bleue » (groupe Pierre) : terrasse en bois composite ; choisir une vue où la pierre bleue se voit. |
| 4 | F3 | design | Fiche grange à 1440×900 : le comparateur avant/après dépasse la fenêtre, titre sous le pli. |
| 5 | F3 | design | Fiches à 1440 : aplat vide à droite de la photo de tête ; « Chantiers liés » de tailles inégales sur les services. |
| 6 | F3 | design | Accueil à 768 : Brique, Bois et titres des chantiers sous le pli. |
| 7 | F0 | design | Fiche bâtiment en pierre (1024) : H1 coupé « Transformatio / n d'un ». Élargir la colonne ou réduire le corps entre 1024 et 1200, interdire la coupure, vérifier les autres H1 longs. |
| 8 | F1 | contenu | Légendes visibles = descriptions d'image (+ « · en cours ») : garder en alt ; légender par une information de chantier, ou rien. |
| 9 | F1 | creativite | Accueil : chantiers par matière sous le hero, supprimer le bloc Extensions isolé, une seule entrée par travail. |
| 10 | F1 | design | Entreprise, zone, réalisations (1440, 1024) : deux bords gauches concurrents. Une seule grille, un seul axe. |
| 11 | F1 | design | Avant/après (fiche pierre, accueil, 1440) : un tiers de la largeur. Deux tiers au moins, titre à côté. |
| 12 | F2 | contenu | Fiches de 115 à 152 mots : demande, contrainte, solution, commune, durée, à partir de faits du client uniquement. |
| 13 | F2 | contenu | « Eric Depasse sur le chantier » sur une photo de deux ouvriers : photo où il figure ou « L'équipe sur le chantier ». |
| 14 | F2 | contenu | Une seule table travaux/matières, appliquée partout (Extensions : Brique et bois / Brique ; Toiture : Bois forcé). |
| 15 | F2 | usabilite | Fil d'Ariane mobile des fiches : conserver « Réalisations ». |
| 16 | F2 | design | « Chantiers liés » : même ratio, même alignement. |
| 17 | F2 | design | Zone : carte brouillon, « Malonne » chevauche, quatre pavés répétés. Carte simplifiée aux provinces reconnaissables, sans répétition. |
| 18 | F2 | creativite | Accueil normal = réduit : moment signature au choix d'une matière (la tuile s'étend et teinte la page), repli en mouvement réduit. |
| 19 | F3 | contenu | Phrases de l'accueil répétées mot pour mot sur services, devis, entreprise. |
| 20 | F3 | usabilite | Légende de l'avant/après en mode d'emploi : la raccourcir, le reste en texte pour lecteur d'écran. |
| 21 | F3 | design | 390/360 : « Entreprise Depasse » sur deux lignes dans l'en-tête. |
| 22 | F3 | design | « Les autres travaux » : pavés vides en bas, orphelin à 768. |
| 23 | F3 | contenu | Zone : capitale en tête des pavés « province de … ». |

Preuves : `jury/final/PREUVES.md`, carte du critique : `jury/final/CRITIQUE.md`. Révision : `REVISION-final2.md`.
