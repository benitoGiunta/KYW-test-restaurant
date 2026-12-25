# Révision · jury final 2 · entreprise-generale-v2-d03 (24/12/2026)

Verdict recopié : `JURY-final2.md` (A_REVISER, note stricte 6,7). Preuves : `qa/revision-final2/` (captures Playwright,
port 6324), journaux `.logs/entreprise-generale-v2-revf2-*.log`, contrôle `qa/controle-revision.json`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Chronologie des fiches (« Au départ / Première étape / Travaux réalisés / Étapes du chantier ») | faite : le récit tiré des photos (`recitDe`) est supprimé ; la fiche montre le texte des données, les photos légendées, les services liés | grep dist : 0 occurrence des quatre intertitres |
| 2 | F0 | Statuts « En cours / Terminé » | faits : `statut`, `etatDe`, colonne d'état de l'index et mention de `metaDe` retirés (voix.ts, Chantiers.astro) | grep dist « En cours », « Terminé » : 0 page |
| 3 | F0 | Horaires déduits (week-end fermé, « ouvre lundi ») | fait : Horaires.astro n'affiche que les jours publiés (aucun « fermé » non dit par les données) ; statut d'ouverture coupé sur devis et zone (`statut={false}`, API du composant) | grep dist « samedi », « ouvre lundi » : 0 ; capture devis-1440 |
| 4 | F2 | Signature partielle (ligne ouverte = tout l'écran) | faite : bande bornée par la hauteur d'écran (`(100svh - 640px) / 2`), texte et lien à droite de la bande | 1440×900 : bas de bande 716, ligne suivante à 717 (titre et vignette visibles) ; 1024×768 : ligne suivante à 700 (vignette et haut du titre) |
| 5 | F3 | « 4 août 2010 10 capacités » | fait : phrase ponctuée, capacités en liste | capture entreprise-1440 |
| 6 | F3 | Grange sans majuscule ; « feuilles et outils » | fait : le récit qui portait ces phrases est retiré ; la clause « feuilles et outils sur le chantier » est ôtée des légendes | grep dist : 0 |
| 7 | F1 | Étapes = descriptions de photos | faite par retrait de l'intertitre : demande, travaux et résultat ne sont pas au dossier (ajoutés à `client/a-demander-au-client.md`) ; compensation page-pauvre par le résumé et le contenu « Compris : … » des services liés (données) | contrôle 0 FAIL page-pauvre |
| 8 | F1 | Rangée ouverte sur une partie de la largeur | faite : en bureau, la ligne ouverte est une grille bande + colonne de texte (17 rem min., 1fr) ; le texte et le lien occupent l'espace restant | vide à droite de la bande : 0 px à 1440 et 1024 (accueil et réalisations ; 427 px avant) |
| 9 | F1 | Devis = formulaire ordinaire | faite : fiche « 10 · Votre projet » en tête du formulaire, remplie en direct (type de travaux, commune), reprise dans la confirmation | devis-fiche-remplie.png, devis-confirmation.png (« 10 Votre projet · Construction neuve et gros œuvre · Namur ») |
| 10 | F1 | Vignettes en timbres | faite : 288×192 dès 1200 px (double de 144×96), 240×160 de 900 à 1199 ; recadrages par chantier gardés (`VIGNETTES`) ; `sizes` relevé | mesure : 288x192 à 1440, 240x160 à 1024 |
| 11 | F2 | Grange dans le désordre | faite : ordre des données (avant, isolation, rénové) en rangée d'ouverture ; pas de curseur avant/après : transformation-02 est « même type de bâtiment », pas une série vérifiée | fiche batiment-en-pierre |
| 12 | F2 | Redites services, bloc « Un métier reconnu » | faite en partie : « Aussi compris » masqué quand il redit le résumé (extensions) ; bloc remplacé par « Capacité enregistrée » propre au service, absent quand seule « entreprise générale » (commune à tous) s'applique. Non fait : « ouvertures de baies » du résumé et la ligne « Ouverture de baies » sont deux données distinctes (résumé puis index) | grep dist « Un métier reconnu » : 0 |
| 13 | F2 | Majuscule, ponctuation, pavé juridique | faite : liste courte des capacités, texte à l'encre et taille courante | entreprise-1440 |
| 14 | F2 | 768 : légendes tronquées, galerie réduite | faite : légendes sur trois lignes (`--cap` 3,3 rem), bande à `--s` 112 px de 600 à 899 px | légendes coupées à 768 : 0 (4 avant) |
| 15 | F2 | Combles 390 : portraits à 60 %, sombres | faite : portraits côte à côte en mobile (174 px ×2), photos des intérieurs éclaircies (`SOMBRES`) ; `sizes` portrait à 50vw | mesure 390 : 357, 357, 174@17, 174@199 |
| 16 | F2 | Filtres sur trois lignes | faite : rangée défilante (position relative, min-width 0) | 390 : 1 rangée, scrollWidth document 390 |
| 17 | F2 | Ligne 10 mobile sans bouton | faite : « Remplir ma ligne » en bouton plein sous 900 px | contenu ::after mesuré |
| 18 | F2 | Accueil 1440 : texte et lien sous la flottaison | faite : lien à y = 433 (925 avant) | mesure mes2 |
| 19 | F2 | Entreprise : petite photo, pas de portrait | faite en partie : texte rapproché de la photo (flex, bas aligné) ; photo plafonnée à sa largeur_max ; portrait non fait (aucun au dossier, cahier « aucun visage ») → a-demander | entreprise-1440 |
| 20 | F2 | Zone : siège numéroté, pas de tracé | faite en partie : siège hors numérotation (trait) ; tracé non fait : aucune commune ni contour au dossier, un tracé serait inventé → a-demander | grep zone |
| 21 | F2 | Numéros partout | faite : numéros réservés aux chantiers (index, fiches, ligne 10) ; services, méthode, zones, siège, services liés, postes et champs du devis portent un trait lichen | captures devis-1440 |
| 22 | F2 | Mouvement non démontré | preuves fournies : survol (titre souligné), focus clavier (outline 3 px), ouverture en vol et à l'arrivée, normal et réduit | survol-ligne-*, focus-*, ouverture-vol-*, ouverture-fin-* |
| 23 | F3 | Liens « Voir le chantier » collés | fait : `.planche__liens` en flex, écart 0,5 × 1,5 rem | CSS |
| 24 | F3 | « Fermé, ouvre lundi » un 24/12 | sans objet : statut d'ouverture retiré (F0 3) | grep |

Contrôle final : voir `qa/controle-revision.json` (résultat recopié dans ETAT.md). apercu.png : à refaire par l'agent
captures (le haut de l'accueil a changé : ligne ouverte en deux colonnes).
