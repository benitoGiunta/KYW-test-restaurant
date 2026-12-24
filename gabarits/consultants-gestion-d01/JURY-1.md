# JURY-1 · consultants-gestion-d01 (verdict calculé par le workflow, recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 7 < 7.2","7 F0/F1","7 F2 design/usabilité > 2"],"note_stricte":7,"notes":{"design":7,"usabilite":7,"creativite":7,"contenu":7},"etalon":{"lecture":"egal","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":7,"creativite":6}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** · note stricte 7 (seuil 7,2) · design 7, usabilité 7, créativité 7, contenu 7.
- Étalon : égal (gabarit design 7 / créativité 7,5 ; étalon 7 / 6). Signature en image fixe : tenue.
- Motifs : note stricte 7 < 7,2 ; 7 F0/F1 ; 7 F2 design/usabilité > 2.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | « Repères » des fiches (voix.ts) : faits non publiés (montage : levée/rachat « souvent » ; transmission : notaire, avocat, comptable coordonnés). Retirer. |
| 2 | F1 | contenu | Autres « Repères » (évaluation, reporting, conseil stratégique) simulent livrables et déroulé vides dans les données : retirer ou ramener au texte publié. |
| 3 | F2 | design | /proposition : avertissement de confidentialité au-dessus du h1, collé à lui (1440, 390). Le placer près du formulaire ou sous le chapô. |
| 4 | F3 | design | 404 : h1 collé au bandeau « Opération introuvable ». |
| 5 | F3 | design | Accueil : chiffre FUSACQ « 23 » petit et isolé. |
| 6 | F3 | usabilité | /proposition : bandeau « lignes à remplir 10 · familles d'expertises 2 » inutile. |
| 7 | F3 | design | /cabinet : ligne « 05 Bouclage » vide. |
| 8 | F3 | usabilité | Registre à 390 : cartes sans le rôle du cabinet. |
| 9 | F3 | technique | 404 : canonical (WARN canonical-404). |
| 10 | F0 | contenu | Fiche cession : « cas racontés 6 » contre 4 lignes dépliables ; /etudes-de-cas dit « cession 4 ». Calculer depuis les lignes dépliables. |
| 11 | F1 | usabilité | Filtres de l'accueil à 390/768 : levée, rapprochement, rachat hors champ sans indice. Passer à la ligne ou signaler le défilement. |
| 12 | F1 | contenu | Registre sans année : ajouter une colonne année et un ordre chronologique. |
| 13 | F1 | design | f° 01 : « 23 » perdu ; le composer en très grand et dire ce qui distingue 23 de 28. |
| 14 | F1 | design | /proposition : pavé jaune avant le titre ; note sobre près du champ « Votre message ». |
| 15 | F2 | créativité | Hors accueil, l'idée se réduit à un folio et des tableaux : compte d'opérations cliquable par expertise (filtre le registre), opérations types sur les fiches sans registre. |
| 16 | F2 | contenu | /etudes-de-cas : « Intervention » en une phrase ; dire ce que le cabinet a fait. |
| 17 | F2 | usabilité | /etudes-de-cas à 390 : premier cas ouvert d'office ; tout fermer. |
| 18 | F2 | design | /cabinet et fiche cession à 1440 : H1 au tiers, sections au bord gauche ; une seule grille. |
| 19 | F2 | design | Jaune partout, bandeaux vides de sens : réserver le jaune à l'action et à la sélection. |
| 20 | F2 | usabilité | « Les cas racontés » et registre : signe de lien visible, ligne entière cliquable. |
| 21 | F2 | design | Ligne dépliée / cas à 1440 : récit étroit, moitié vide ; rôle, type, secteur, année, associé à droite. |
| 22 | F2 | contenu | Colonne « rôle » vide pour acquisitions, levées, rapprochements : compléter ou retirer. |
| 23 | F2 | design | Fiches : même bloc « Comment nous travaillons avec vous », boutons au trait ; texte propre, bouton principal plein. |
| 24 | F3 | design | 404 : bande vide sous le pied de page. |
| 25 | F3 | usabilité | Menu 390 : pousse la page ; le faire couvrir l'écran. |
| 26 | F3 | contenu | /cabinet : parcours vides dans le tableau. |
| 27 | F3 | technique | canonical-404 (doublon du 9). |

Preuves et carte du critique : `jury/p1/PREUVES.md`, `jury/p1/CRITIQUE.md`, `jury/p1/controle.json`.
