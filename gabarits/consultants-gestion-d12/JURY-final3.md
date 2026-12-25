# Jury final 3 — consultants-gestion-d12 « Roadshow » (verdict calculé par le workflow)

- **Verdict : A_REVISER**
- Motifs : note stricte 6.7 < 7.2 ; 7 F0/F1 ; 8 F2 design/usabilité > 2
- Note stricte : **6.7** — design 6.5 · usabilité 7 · créativité 6.5 · contenu 7
- Étalon : en dessous (gabarit design 6.5 / créativité 6.5 ; étalon design 8 / créativité 7)
- Signature en image fixe : tenue
- Preuves et carte du critique : `jury/final2/PREUVES.md`, `jury/final2/CRITIQUE.md`

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | /etudes-de-cas : « Mené jusqu'au bout : 9 étapes sur 9, conventions » (7 sur 7 pour les levées), avec une route entièrement faite, sur les neuf dossiers. Les données disent seulement « accompagné » (seul Omega Group mentionne l'ensemble du processus) : fait non prouvé. Retirer la légende et la route (src/pages/etudes-de-cas/index.astro, lignes 68-75). |
| 2 | F1 | usabilite | /etudes-de-cas à 390 et 360 : dans l'index des dossiers (nav.index-cas), les numéros « 01 » et « 09 » se brisent sur deux lignes à côté des noms longs. Donner au numéro une largeur insécable. |
| 3 | F2 | creativite | /expertises est en grilles de quatre par famille : la variante signature « rangée » prévue au cahier y disparaît. |
| 4 | F3 | design | Fiches de conseil financier : la section « Sa place sur la route des autres missions » est une seule planche large presque vide. |
| 5 | F3 | design | /etudes-de-cas en bureau : ouvrir un dossier étire toutes les cartes de la rangée et laisse de grands vides. |
| 6 | F3 | design | Accueil : à 768, la carte « Transmission familiale » reste orpheline ; à 1024×768, le bas des planches (« Pour vous ») passe sous le pli. |
| 7 | F3 | design | /proposition : les trois planches du cahier sont trois parties d'un seul bloc. |
| 8 | F3 | contenu | Cinq fiches d'expertise sous 300 mots visibles (244 à 288), à ne pas remplir avec des faits inventés. |
| 9 | F0 | technique | planche-etudes-de-cas-normal-pleine (390 et 360), index « Dossier après dossier » : « 01 » et « 09 » se cassent sur deux lignes quand le nom passe à la ligne (Fidusud, Solidfog Technologies). Largeur fixe non compressible, pas de coupure. |
| 10 | F1 | contenu | planche-accueil-normal-pleine : l'accueil déroule douze cartes sur la levée et relègue la cession dans « À côté de la levée », alors que le registre compte 15 cessions pour 4 levées. Donner à la cession une entrée aussi visible dès le premier écran, ou justifier à l'écran le choix de la levée. |
| 11 | F1 | creativite | planche-accueil-rangee : la route ne se voit pas (rangée sans titre, « Préparation » et « Action » minuscules, jauges en traits fins). Tracer un parcours continu d'une carte à l'autre, nommer en grand les trois tronçons (préparation, action, levées faites) et faire de la carte 12 l'arrivée. |
| 12 | F1 | design | Planches expertises, cabinet, etudes-de-cas : même composition partout (bandeau ardoise, panneau à droite, grille de boîtes papier, petits titres de section). Créer au moins un moment d'échelle par type de page et varier les densités. |
| 13 | F1 | contenu | planche-etudes-de-cas-normal-pleine : les dossiers donnent secteur, type, mission, issue, puis un paragraphe qui vante le client. Remplacer ce paragraphe par la difficulté, ce que le cabinet a fait et le résultat. |
| 14 | F2 | usabilite | planche-accueil-rangee, ligne 1024 : la fenêtre coupe les cartes au milieu de « Pour vous » et cache le lien du dossier. Resserrer le bloc de tête ou la hauteur des cartes en fenêtre basse. |
| 15 | F2 | design | planche-accueil-normal et rangee : sous le titre, preuves en très petit, paragraphe à gauche, bouton flottant à droite, puis commandes et cartes sans respiration. Regrouper chapeau et bouton, grossir « 23 transactions », détacher la rangée. |
| 16 | F2 | usabilite | Planches fiches d'expertise, contact, proposition : notes sous les boutons, « Classement FUSACQ 2025 », panneau d'index et numéros 01 à 12 à peine lisibles sur ardoise. Passer à 14 px au moins et agrandir les cibles de l'index. |
| 17 | F2 | design | planche-etudes-de-cas-normal et planche-proposition-normal (1440) : grand vide au-dessus du fil d'Ariane, le panneau de droite commence bien plus haut que le titre. Aligner les hauts des deux colonnes. |
| 18 | F2 | design | planche-accueil-rangee : la carte 05 « Roadshow » est en cyan, couleur des boutons, et passe pour un état actif ou cliquable. L'expliquer ou la traiter autrement. |
| 19 | F2 | usabilite | planche-etudes-de-cas-normal-pleine et planche-cabinet-normal-pleine (390) : neuf dossiers et onze biographies dépliés font un défilement interminable. Replier le détail derrière le titre et l'issue, mettre l'équipe sur deux colonnes. |
| 20 | F2 | design | planche-cabinet-normal-pleine (1440, 1024, 768) : cartes d'équipe de hauteurs inégales et dernière rangée orpheline. Égaliser les hauteurs et composer la dernière rangée. |
| 21 | F2 | contenu | planche-etudes-de-cas-normal : « 23 transactions en 2025 » en tête et « 28 opérations accompagnées » plus bas, sans période pour les 28. Dater le registre. |
| 22 | F2 | contenu | controle.json : conseil financier stratégique, évaluation, montage, reporting et transmission familiale sous 300 mots (244 à 288). Ajouter un cas, des livrables, une durée. |
| 23 | F2 | design | planche-expertises-reporting-normal (1440) : sous « Sa place sur la route des autres missions », une seule carte étirée sur toute la largeur. Lui donner la largeur d'une carte et un intertitre direct (« Missions liées »). |
| 24 | F3 | usabilite | planche-cabinet-normal-pleine et planche-expertises-transmission-familiale-normal (390) : pagination en petits carrés, ailleurs « 01 / 09 » ou des numéros. Garder un seul système. |
| 25 | F3 | technique | Planches reduit-pleine des pages à rangée (1440, 1024, 768) : bande ardoise sous le pied KYW, possible effet de capture. |
