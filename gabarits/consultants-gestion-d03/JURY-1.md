# Jury 1 · consultants-gestion-d03 « Jusqu'au bouclage »

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.6 < 7.2","10 F0/F1","7 F2 design/usabilité > 2"],"note_stricte":6.6,"notes":{"design":6,"usabilite":7,"creativite":7,"contenu":7},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

- **Verdict** : A_REVISER
- **Motifs** : note stricte 6.6 < 7.2 ; 10 F0/F1 ; 7 F2 design/usabilité > 2
- **Notes** : design 6, usabilité 7, créativité 7, contenu 7 (note stricte 6.6)
- **Étalon** : en dessous (gabarit design 7 / créativité 7.5 ; étalon design 7.5 / créativité 6.5)
- **Signature en image fixe** : tenue

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | /cabinet, étape 5 : « C'est ce moment qui a donné son nom au cabinet » (src/pages/cabinet.astro, textes[4]). Origine du nom absente des données ; description de « Bouclage » sans source dans exemples.json. Supprimer la description de l'étape 5, ou au minimum cette phrase. |
| 2 | F2 | design | Accueil : les libellés des neuf jalons ne suivent pas le tour de l'anneau (textPath). Les arcs ne portent que 1 à 9, le nom du jalon courant n'apparaît qu'au centre, la liste vient sous le héros. |
| 3 | F2 | usabilite | En-tête : « Demander une proposition » (« Proposition » à 390), parcours V2, concurrence « Demander un entretien ». |
| 4 | F2 | contenu | /etudes-de-cas : le h1 « Les anneaux fermés » ne dit ni études de cas ni opérations de cession. |
| 5 | F2 | contenu | expertises/[id] : fiches reporting et acquisition prêtent au cabinet une méthode ou un engagement non publiés. |
| 6 | F3 | design | /proposition : pastilles à double cercle qui ne reprennent pas l'anneau ; /contact : « Premier arc seul » rendu en anneau complet. |
| 7 | F3 | technique | 4 WARN page-pauvre (conseil 261, montage 275, reporting 215, transmission familiale 232). Ne pas remplir. |
| 8 | F0 | design | Fiche transmission familiale (768) : « Transmission » déborde sur l'anneau (« Transmissior »). |
| 9 | F1 | creativite | Accueil 390/360 : anneau déjà fermé à l'arrivée, pas de geste signature sur téléphone. |
| 10 | F1 | creativite | Fiches à déroulé : « Le chemin, étape par étape » sans lien avec l'anneau. Anneau collant + arc de l'étape lue. |
| 11 | F1 | design | Accueil, cabinet : un seul aplat rouge et une seule composition marquante ; varier le rythme. |
| 12 | F1 | design | Rangées d'anneaux quasi identiques qui ne disent rien ; y mettre le nombre de jalons ou le client, ou réduire. |
| 13 | F1 | creativite | /etudes-de-cas : dix cas au même gabarit ; lier les arcs à Contexte / Intervention / Résultat, varier, replier. |
| 14 | F1 | contenu | Toutes les opérations et cas portent « 2026 » à côté de « FUSACQ 2025 » ; vérifier, à défaut retirer l'année. |
| 15 | F1 | usabilite | /proposition : trois arcs promis, formulaire en une liste de 11 questions ; grouper en trois blocs 1-2-3. |
| 16 | F1 | contenu | Fiches : bloc « À vos côtés » et paragraphe « Vendre, acheter… » répétés ; remplacer le commun par le propre. |
| 17 | F2 | contenu | Conseil financier : deux cartes « Cession » côte à côte ; une seule carte avec arcs 1 et 2. |
| 18 | F2 | usabilite | Fiches 390/360 : barre collante coupe l'anneau et double le bouton du héros ; après sortie du bouton. |
| 19 | F2 | design | Accueil 1440 : anneau filaire, petit ; agrandir, épaissir les arcs vides ou remplir le premier. |
| 20 | F2 | design | Cabinet, cession (768) : anneau rétréci sous le texte, numéros illisibles ; ~moitié de la largeur. |
| 21 | F2 | design | Cabinet : biographies inégales en colonnes étroites ; deux lignes puis dépliant. |
| 22 | F2 | contenu | Accueil : aucune preuve chiffrée (2009, 23 transactions) ; les placer près du héros. |
| 23 | F2 | design | Logo orange à côté du rouge brique ; logo en encre ou accent accordé. |
| 24 | F3 | design | Orphelins de grille (expertises 1024, accueil 768, cabinet 1440). |
| 25 | F3 | design | /contact : anneau « Premier contact » sans fonction sous le bouton ; collant + remplissage, ou retrait. |

Preuves : `jury/p1/PREUVES.md` · carte du critique : `jury/p1/CRITIQUE.md`.
