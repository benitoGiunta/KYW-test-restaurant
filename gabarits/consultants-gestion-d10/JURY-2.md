# Jury 2 · consultants-gestion-d10 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.85 < 7.2","3 F0/F1","4 F2 design/usabilité > 2"],"note_stricte":6.85,"notes":{"design":7,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.85 < 7.2 ; 3 F0/F1 ; 4 F2 design/usabilité > 2
- Notes : design 7 · usabilité 7 · créativité 6.5 · contenu 6.5 (note stricte 6.85)
- Étalon : en dessous (gabarit design 7 / créativité 7.5 ; étalon design 8 / créativité 7)
- Signature sur image fixe : tenue

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | design | Menu mobile ouvert (390) : les cinq entrées et le téléphone sont collés au bord gauche de l'écran (x = 0, aucune marge) ; voir planches/planche-menu-ouvert.png. |
| 2 | F2 | contenu | Accueil, note 1 (« Le classement FUSACQ 2025 en retient 23 ») et chapô du registre des études de cas : le libellé FUSACQ complet demandé manque. À côté de 28, « en retient 23 » laisse croire que le classement a retenu 23 de ces 28 opérations. |
| 3 | F2 | contenu | /expertises/cession : « le cabinet tient le calendrier commun de vos conseillers » (src/data/rapport.ts) est une promesse de service absente du dossier, qui dit seulement « organisation/coordination de tout le processus de cession ». |
| 4 | F3 | contenu | /expertises/evaluation : « accorder des associés » (src/data/rapport.ts, preparer.evaluation) est à écrire « mettre des associés d'accord ». |
| 5 | F3 | contenu | « Un cas du registre » reprend le même cas (Trivium, « finalise l'acquisition », classé en cession) sur plusieurs fiches de conseil. |
| 6 | F3 | design | Accueil, section 3 à 1440 : retour à la ligne forcé après « dossier de (re)financement, ». |
| 7 | F3 | usabilite | /proposition à 390 : l'avertissement « N'envoyez aucune information confidentielle » arrive après le bouton d'envoi. |
| 8 | F1 | design | planche-menu-ouvert.png : liens et téléphone collés au bord gauche (x = 0), filets de bord à bord, page courante non marquée. Ajouter la marge de l'en-tête (12 à 16 px), reprendre le langage de la feuille (crème, numéros, souligné rouge sur la page active) et faire du téléphone un bouton. |
| 9 | F1 | design | planche-expertises-reporting-normal-pleine.png (note 2), planche-expertises-conseil-financier-strategique-normal-pleine.png et planche-expertises-evaluation-normal.png : l'entourage rouge, geste signature, coupe les lettres voisines (« cite », « parmi », « étape »). Réserver une marge horizontale au mot entouré ou resserrer le tracé, à toutes les largeurs. |
| 10 | F1 | contenu | Planches des pages d'expertise (conseil, reporting, cession, transmission) : « Pour « reporting périodique » (champ de la section) », « Y figure : « réflexion stratégique » (préparation) », « Où cette section revient » se lisent comme des notes de construction. Réécrire en phrases destinées à un dirigeant ou supprimer ces blocs. |
| 11 | F2 | creativite | planche-etudes-de-cas-normal.png (« Les cas »), planche-expertises-normal-pleine.png (« Conseil financier » entouré, « Transactions » non), pages d'expertise (« Section 5.1 »), planche-proposition-normal.png (« Confidentialité »), planche-contact-normal-pleine.png : l'entourage ne prouve rien. Le réserver à un chiffre ou un fait relié à sa source, et donner à chaque page d'expertise une annotation de ce type. |
| 12 | F2 | contenu | Planches conseil et évaluation : la note « Un cas du registre » cite le même dossier Trivium puis enchaîne sur une généralité qui ne dit rien de ce cas ; la note 1 « Le plus souvent en support des transactions » est recopiée de page en page. Mettre une preuve propre à chaque section ou retirer la note. |
| 13 | F2 | design | planche-accueil-normal-pleine.png et planches d'expertise : blocs de même taille empilés, colonne de droite vide sur de longs passages à 1440 et 1024, aucune rupture de rythme après l'ouverture. Composer au moins un moment fort par page (chiffre ou registre en grand, annoté) et varier la densité. |
| 14 | F2 | usabilite | planche-proposition-normal-pleine.png : « N'envoyez aucune information confidentielle » arrive après le bouton d'envoi (768, 390, 360) ou au bas de la marge (1440) ; la placer au-dessus du champ message. La note chèques-entreprises renvoie à « la dernière question du formulaire », absente à l'écran : l'ancrer au champ concerné dans le bloc facultatif. |
| 15 | F2 | usabilite | planche-cabinet-normal-pleine.png : les douze personnes sont listées en tableau puis de nouveau en parcours (nom, rôle, téléphone répétés), très long à 390. Fusionner en une liste dépliable. Sur l'accueil (planche-accueil-normal-pleine.png), réduire l'équipe aux associés avec un lien. |
| 16 | F2 | contenu | Accueil (notes 1 et 7), cabinet (note 1), études de cas (chapeau du registre) : la mise au point « 23 FUSACQ 2025 / 28 au registre 2026 » revient quatre fois et fait douter des deux chiffres. La donner une seule fois, en note sourcée. |
| 17 | F2 | contenu | planche-accueil-normal.png, chapeau : « quatre sections... » parle du plan du document et relègue les transactions, cœur des 28 opérations. Dire en une phrase ce que le client obtient : vendre, acheter, transmettre, lever des fonds, évaluer. |
| 18 | F3 | design | planche-accueil-fleche.png et planche-accueil-normal-pleine.png : certaines notes ont une flèche, d'autres un appel en exposant, et la flèche part après la virgule, détachée du souligné. Unifier la règle et faire partir le trait du mot ; éviter que les soulignés rouges passent pour des liens. |
| 19 | F3 | technique | INDEX.md et planche-accueil-normal-pleine.png : les flèches des sections 3 et annexe A manquent en capture pleine page à 1440 et 1024. Vérifier qu'elles se recalculent après redimensionnement et à l'impression. |
| 20 | F3 | contenu | controle.json : /expertises/reporting/ ne compte que 267 mots. Ajouter un exemple concret de tableau de bord, idéalement annoté, sans remplissage. |

Preuves : `jury/p2/PREUVES.md` · carte du critique : `jury/p2/CRITIQUE.md`.
