# Révision 1 · brasserie-126-raw-skills

12 findings F0/F1/F2 : 12 corrigés, 0 refusé, 0 impossible. F3 hors périmètre (F3-1 devient sans objet sous 760 px seulement).
Réserve hors site maintenue : faillite de la SRL GODELFRAY (dossier.md, « ALERTE »), activité à confirmer avant diffusion.

Mesures : Playwright, reduced motion, 4 pages x 360/390/768/1024/1440 : débordement 0, aucune erreur console ni requête en échec.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | Procédures et services non prouvés retirés ou réduits au fait (carte, index, maison) | grep src : 0 « affichés », « se découvrent », « pour la salle comme », « beaux jours », « prendre un cocktail » |
| F1-1 | corrigé | Carte illustrative (data.ts `carteIllustrative`, placeholder), 4 blocs marqués « illustratif » ; éventail réduit à 44 % | capture ardoise 390 et 1440 |
| F1-2 | corrigé | 3 photos CC0 StockSnap (salle, cuisine, terrasse ; sources.json), marquées « Photo illustrative » ; chiffres romains retirés ; aplat rouge remplacé par deux vantaux dessinés ; og.png refait | captures maison, infos, accueil |
| F1-3 | corrigé | margin-top positif, line-height .9 | imposte sous la ligne de base : +15 à +42 px de 360 à 1440 |
| F1-4 | corrigé | 761-1099 px : adresse et boutons sous la porte ; bouton nowrap ; titre 18vw de 701 à 900 px | bouton 48 px (1 ligne) ; titre 138 px à 768 |
| F1-5 | corrigé | Bandeau sans numéros, noms du menu ; surtitres de page alignés | captures |
| F1-6 | corrigé | Rue, îlots et bâtiment inventés retirés ; légende visible « Schéma illustratif » | capture infos |
| F2-1 | corrigé | En-tête opaque, non collant sous 760 px | position static à 360/390 |
| F2-2 | corrigé | Pièces empilées sous 760 px, consigne retirée | débordement 0, capture 390 |
| F2-3 | corrigé | `sizes` 760px, variante 760 ajoutée | source chargée 760 px pour 560 x 280 (DPR 1) |
| F2-4 | corrigé | « à la Brasserie 126 », « pour en faire la Brasserie 126 » | grep src : 0 ancienne forme |
| F2-5 | corrigé | Cartes « La salle » et « La cuisine ouverte » réécrites avec d'autres faits du dossier | capture accueil |

Hypothèses : photos d'ambiance génériques (pas le lieu), à remplacer par celles du client ; plats et prix inventés.
