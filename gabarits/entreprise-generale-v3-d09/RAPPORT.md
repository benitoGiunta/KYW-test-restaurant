# Rapport · entreprise-generale-v3-d09

Concept : un retable de chantier, trois volets photo qui portent les six services.

## Contrôle (26/12, phase 3)
`controle-gabarit` sur 20 pages : **0 FAIL, 21 WARN** (`controle.json`, copie de `qa/controle-build.json`).
Captures complètes (`qa/captures/`, 1440 à 360, normal et mouvement réduit) regardées sur accueil, services,
toiture-façade, index, fiche maison brique, contact et 404. Séquence en mouvement réduit : images chargées, pas de trou.

## QA après révision heros (26/12, étape heros, essai 1)
Rebuild, capture complète (20 pages, 800 captures, 0 erreur) puis contrôle : **0 FAIL, 21 WARN**
(`qa/controle-heros.json`), mêmes WARN qu'avant. Planches de l'accueil (1440 à 360, normal et mouvement réduit)
regardées : triptyque terrasse-02, neuf-08, transformation-08 sans composition cassée. `apercu.png` recopié.

## WARN justifiés
- `page-pauvre` (13 : 9 fiches réalisation, 4 services à 233-241 mots) : la matière manque (une phrase par
  réalisation, ni commune, ni année, ni surface). Pas de remplissage ; champs à demander au client.
- `cliche-metier` (8 : accueil, services) : « devis gratuit » est le texte du dossier (étape Devis de la méthode) et le
  sous-titre imposé par le cahier.

## Corrigé en phase 3
- Légendes de séquence des fiches : détails d'observation retirés (étiquettes, film de protection, échafaudage), R11 ;
  la description complète reste en `alt`.
- Fiches service : espace parasite dans la date des capacités BCE.

## Leçon structurelle
Les `sujet` d'actifs.json affichés comme légendes portent des notes d'observation : les filtrer avant affichage.
Ne pas lancer capture et contrôle en parallèle sur le même port : le premier qui finit coupe le serveur.
