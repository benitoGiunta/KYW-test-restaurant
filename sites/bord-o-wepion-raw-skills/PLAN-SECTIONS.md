# Plan de sections (skill section-layout-systems)

Forme du contenu → motif. Aucun motif 3 fois de suite ; une forme exclusive par page (★).

## Accueil `/`
1. **Scène d'assiette** ★ (plein écran) : photo `13` à fond perdu, grand marli bordeaux posé sur la photo, lettrage de bord « BORD'O · WÉPION · BRASSERIE », h1 « Une brasserie au bord de la Meuse, à Wépion » dans le marli, CTA « Réserver une table ». Forme : scène composée.
2. **Le service** (O7, R13) : fond porcelaine, arc de service en haut ; 6 spécialités en « tour de table » : pastilles numérotées et lignes plat + prix, deux assiettes en marli (`15`, `16`). Forme : liste typographique + 2 ronds.
3. **Trois moments** (fond berge) : midi, soir, dimanche en continu ; une phrase chacun, photo `08`. Forme : bande horizontale à trois temps (pas de tableau : le détail est sur infos, R15).
4. **Appel de page** : « Une table face à l'eau » + CTA réserver + lien carte. Forme : bloc centré dans un demi-marli.

## Carte `/carte/` (R11 : 64 plats, > 60 lignes)
1. **Assiette vedette** ★ : h1 « La carte de la brasserie » à gauche, marli avec `14` à droite (h1 dans les 500 px, R18).
2. **Sélection illustrée** : 3 signatures avec photo ronde (apéro `17`, vins `12`, tartine `15`).
3. **Index collant** (O12) : barre de pastilles numérotées des familles, collante en mobile et bureau, défilement horizontal avec indice ; filtre sans JS (radios + `:has`) : tout / végétarien / poisson.
4. **Familles repliables** (`details`), la première ouverte : lignes plat · description · prix sur double filet ; accompagnements et sauces en encadré.
5. **Offres datées** (R14) : Comptoir de l'Écailler ou Saint-Valentin selon la date du build ; rien hors période.
6. **Boissons** : 18 familles repliables, grille à 2 colonnes en bureau (rubriques insécables).
7. **Appel de page** : réserver.

## Maison `/maison/`
1. **Portrait de Meuse** ★ : photo verticale `03` dans un marli ovale haut, h1 « Un lieu de brasserie sur les quais de Wépion ».
2. **Semih** : grande citation (citation unique du site, R15).
3. **Une section par espace** (O11) : terrasse `02`, salle `05`, bord de l'eau `04` ; alternance gauche/droite (2 photo/texte max non consécutifs : la 2e est une bande différente).
4. **La cuisine** : `21` + valeurs (faits maison, influences) en liste.
5. **Appel de page** : venir par la route ou par l'eau, lien infos.

## Infos `/infos/`
1. **Façade et adresse** ★ : `01` large, adresse lisible, h1 « Venir chez Bord'O ».
2. **Horaires en image** (O8) : frise des services par jour (cuisine midi/soir, continu le dimanche) avec pastilles des jours ; phrase sur la brasserie ouverte toute la journée.
3. **Réserver** : numéro en très grand (unique sur le site, R16), e-mail, lien externe de réservation.
4. **Plan rond** (bloc d'accès visuel) : plan stylisé dans un marli (Meuse, quai, rue), coordonnées, lien OpenStreetMap.
5. **Services** : terrasse, parking, PMR, ponton, paiements, en liste à pastilles.

## 404
Assiette vide en marli, lettrage « PAGE INTROUVABLE », retour accueil.

## R13, R15, R16
- R13 : 6 plats nommés sur l'accueil avec prix.
- R15 : horaires détaillés seulement sur infos ; pied = une ligne.
- R16 : numéro géant seulement sur infos ; chaque page finit par un appel propre.
