# Plan de sections (skill `section-layout-systems`)

Règle : la forme suit la forme du contenu. Motifs codés : SC scène, ET étapes numérotées, PL plaque (mosaïque posée), FI fiche de tarif, LI liste d'ingrédients, PT photo/texte, CI citation-valeurs, PA plan d'accès, AP appel final. Aucun motif 3 fois de suite ; aucune charpente commune (R2).

## Accueil (`/`) — fond : papier → sulfurisé → feutre → papier
1. **SC Scène de la fiche** (pleine page, exclusive à l'accueil) : photo 30 à fond perdu à droite, fiche de biais qui la chevauche avec le h1 surligné « Des ateliers de cuisine saine à Wépion », liste d'ingrédients (valeurs), bouton plein « Demander une date ». R3, R4, R6, R17.
2. **ET Cinq façons de cuisiner avec Gwen** : les 5 spécialités en étapes numérotées sur tache jaune, chacune avec une photo carrée ; prix des deux formules chiffrées sur leur étape (R13 : 5 formules nommées, 2 prix). Carrousel horizontal en mobile avec indice de défilement.
3. **PL La plaque du goûter** (forme exclusive) : 6 collations posées de biais sur fond feutre comme sur une plaque, étiquettes manuscrites tirées de `photos/index.json` (sujet).
4. **AP Une date à fixer ensemble** : fiche d'appel, lien vers Infos et formulaire.

## Ateliers et tarifs (`/ateliers/`) — R11 : moins de 15 lignes → une seule composition, sans sous-navigation
1. **PT ouverture** : h1 « Ateliers, stages et tarifs » dans les 500 px, photo 09 (mains d'enfants) jusqu'au bord droit.
2. **FI Deux fiches chiffrées** (vedette, forme exclusive) : atelier parent-enfant(s) 65 € et teambuilding dès 75 € HTVA ; chaque fiche a sa liste « compris » et ses étapes.
3. **LI Le reste de l'offre** : ateliers à thème (4 thèmes), stages 6-12 ans, traiteur, partage de recettes ; « Tarif sur demande » une seule fois.
4. **AP Réserver cet atelier** (bouton plein vers le formulaire).

## Gwen (`/gwen/`) — fond : papier → sulfurisé → papier
1. **PT ouverture** : h1 « Gwen, cuisinière et animatrice namuroise », photo 03 (tajine végétarien).
2. **CI La recette de la maison** (forme exclusive) : les 5 valeurs en grande fiche, numéros surlignés, une seule échelle extrême (numéral de la page).
3. **PT La fiche, en vrai** : photo 12 montrée en entier (objet directeur), bocaux 22, 23, 27 en rangée.
4. **AP Cuisiner avec Gwen**.

## Infos (`/infos/`)
1. **ouverture** : h1 « Réserver un atelier à Wépion », numéro de téléphone en très grand (seule occurrence du site, R16).
2. **PA Plan d'accès stylisé** (forme exclusive) : croquis Namur, Meuse, Wépion sur fiche, adresse, lien itinéraire externe.
3. **LI Comment ça se passe** : phrase horaires (sur réservation, R14/R15), e-mail, formulaire, partenaire Les Epicurieux.
4. **AP Écrire à Gwen**.

## 404 : fiche « Cette page s'est envolée », retour à l'accueil.

## Règles logées
- R11 : ateliers = une composition (7 lignes d'offre).
- R13 : accueil nomme 5 formules, 2 prix.
- R15 : horaires = une phrase (aucun jour connu), développée sur Infos seulement ; le pied la résume en une ligne.
- R16 : un bouton plein jaune-vert par écran ; numéro géant une seule fois (Infos).
