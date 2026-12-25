# Jury 1 · consultants-gestion-d13 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","4 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6},"etalon":{"design":7.5,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** — note stricte 6.65 < 7.2 ; 4 F0/F1 ; 5 F2 design/usabilité > 2.
- Notes : design 6.5, usabilité 7, créativité 6.5, contenu 6.5. Étalon : en dessous (gabarit design 6.5 / créativité 6 ; étalon 7.5 / 7).
- Signature en image fixe : tenue.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | contenu | Pavé « Vendre, acheter ou ouvrir le capital… / Nous nous positionnons à vos côtés… » répété (9 fichiers de dist) : un seul endroit. |
| 2 | F2 | contenu | /proposition promet « un associé vous lit et revient vers vous » (src/pages/proposition.astro:20) : retirer. |
| 3 | F2 | design | /contact et /proposition : choix vends/reprends/finance dans un bloc indigo plein au lieu d'une bande d'encre. |
| 4 | F3 | contenu | h1 diffère du cahier (« Reprendre une PME : conseil en acquisition à Namur »). |
| 5 | F3 | contenu | « 2026 » sur 28 opérations et 9 cas : faire confirmer les années. |
| 6 | F3 | usabilite | 390/360 : « Demander un entretien » sur deux lignes dans l'en-tête. |
| 7 | F1 | creativite | Registre = liste banale ; en faire le principe de mise en page dès le premier écran, repris sur expertises et études de cas. |
| 8 | F1 | design | Accueil 1440 : moitié droite vide, aucune image ; composer pleine largeur avec une pièce forte. |
| 9 | F1 | usabilite | Études de cas : 9 récits dépliés (1482 mots) ; résumé d'une ligne, récit dépliable, filtres collants. |
| 10 | F1 | contenu | 28 opérations datées 2026 vs « 23 transactions » et fondation 2009 : vraies années ou retirer ; accorder les chiffres. |
| 11 | F2 | design | Signature inscription : bande coupe l'en-tête, couvre l'écran, merci collé en bas, adresse sans libellé. |
| 12 | F2 | usabilite | « S'inscrire avec son e-mail » en mince contour : remplir le bouton. |
| 13 | F2 | contenu | Expertises : mêmes cinq étapes, pavé répété, pages pauvres ; livrables, durée, exemple par expertise. |
| 14 | F2 | design | Cabinet/expertises/contact : grille d'équipe aux deux tiers, compositions uniformes. |
| 15 | F2 | contenu | Accueil : méthode sans explication, associés sans visage ; une phrase par étape et trois portraits. |
| 16 | F2 | usabilite | Lignes du registre pas cliquables en apparence ; ligne entière cliquable avec survol. |
| 17 | F2 | technique | Mouvement réduit : fondu superpose deux pages ; remplacer sans fondu. |
| 18 | F3 | usabilite | En-tête à trois boutons à 390/360 (doublon de 6). |
| 19 | F3 | design | Pavé violet facultatif écrase les champs ; confidentialité collée au bouton. |
| 20 | F3 | contenu | « mailbox », « linkedin », « devea-environnement », « Francois » ; article 2019 en vitrine ; titres « Closing accompagne… » répétés. |
| 21 | F3 | technique | controle.json erreur-controle (accueil 1440) : relancer. |
