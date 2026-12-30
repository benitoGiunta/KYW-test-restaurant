# Plan de sections (section-layout-systems)

Motifs codés : SC scène, CP cadre-prix, AF affiche typographique, GL grille de lettres, CI grande citation, PL planche numérotée, AN anneau, PH photo/texte, PS plan stylisé, AP appel de fin. Aucun motif trois fois de suite ; une forme exclusive par page (★).

## Accueil `/` (fonds : brun → crème → brun → noir → crème)
1. **SC ★ Scène recto de carte** (brun à vagues) : bande verticale « Y U M M Y » à gauche, h1 pinceau « Yummy Ramen » qui chevauche le disque-bol 01, ligne « Ramen · Rue de Bruxelles 26, Namur », CTA plein « Commander en ligne » + lien « Voir la carte ». Mobile : disque 300 px sous le titre, CTA dans le premier écran.
2. **CP Trois bouillons** (crème) : titre « Trois bouillons ouvrent la carte », cadre-prix doré n° 1 Tonkotsu 9,80 €, n° 2 Shoyu 9,80 €, n° 3 Miso 10,80 € (R13). Forme : cadre à titre posé dans le filet.
3. **AF Le n° 18** (brun) : pastille 18 géante (unique effet > 100 px après le h1 ? non : la pastille reste ≤ 96 px), nom « Spécial ramen curry épicé » en affiche display, mention « Yummy's signature ramen », 16,80 €. O7.
4. **GL Menus A à E** (noir, bande verticale « MENU ») : cinq lettres cerclées avec leur accompagnement (gyoza, kara-age, teriyaki, vegan, tempura), prix 15,80 € dit une fois. O6.
5. **CI Avis** (crème) : grande citation « Un régal, de nouveau ! Livraison rapide. », note Google 4,4 sur 5 (266 avis) en clair (O5).
6. **AP Fin d'accueil** : appel propre « Passer par la rue de Bruxelles » → infos, puis pied du restaurant + pied KYW.

## Carte `/carte/` (R11, 89 lignes > 60)
1. **Ouverture** (brun) : h1 « La carte, numéro par numéro » dans les 500 px, chapeau, filtre (Tout / Végétarien / Épicé), « Prix TVA comprise » non affirmé → rien.
2. **Sélection illustrée** (crème) : 3 niveaux — vedette n° 18, signatures avec photo (gyoza, yakitori en disques 220 px, « photo d'illustration »), puis le reste.
3. **PL ★ Planche numérotée** (brun à vagues) : index collant à gauche = bande verticale des 7 familles (bureau) / barre d'onglets défilante collante (mobile, indice de défilement par fondu). Familles en `<details>` : Ramen ouvert, autres fermés. Ramen et nouilles numérotés 1 à 26 (ordre de donnees.json, identique à la carte imprimée), menus en lettres A–E, suppléments dans un cadre-prix. Rubriques insécables, grille 2 colonnes en bureau.
4. **AP** : « Commander en ligne » (plein) + rappel de la note.

## Esprit `/esprit/`
1. **Ouverture** (brun) : h1 « Ce qui fait un bol chez Yummy », disque-bol 03 (photo d'illustration) à droite, chapeau tiré des valeurs (ingrédients frais, options végétariennes).
2. **AN ★ Le bol décomposé** (crème) : anneau de pastilles-numéros autour d'un disque vide « bol » : bouillons (tonkotsu, shoyu, miso), nouilles, suppléments (œuf 1,00 €, porc, tofu, naruto, gingembre, nouilles) en cadre-prix.
3. **CP Vegan friendly** (noir, bande verticale « VEGI ») : liste des 5 lignes végétariennes (comptées dans donnees.json) avec renvoi au filtre de la carte.
4. **AF Le comptoir à boire** (brun) : saké, bières japonaises, ramune, umeshu, cités par famille sans prix (prix sur la carte, R15).
5. **AP** : « Voir la carte complète ».

## Infos `/infos/`
1. **Ouverture** (crème) : h1 « Rue de Bruxelles 26, au centre de Namur » ; le téléphone en très grand (seule fois du site, R16).
2. **PS ★ Plan stylisé** (brun) : la rue en bande, pastille « 26 », coordonnées GPS, lien Google Maps (externe signalé).
3. **CP Horaires** : cadre-prix « Du mardi au dimanche · 12 h – 15 h 30 et 18 h – 22 h 30 · Fermé le lundi, sauf jours fériés » en phrase (R15).
4. **Commander / emporter** (noir) : commande en ligne, téléphone, Uber Eats et Too Good To Go cités (donnees.json, reseaux.autre), Facebook.
5. **AP** : « Commander en ligne ».

## 404
Disque vide + pastille « 404 » ; « Ce numéro n'est pas à la carte. » ; liens accueil / carte.

Logements : R11 (carte §3), R13 (accueil §2–4), R15 (horaires infos §3 seulement, pied en une ligne), R16 (CTA plein par page, numéro géant infos §1, CTA collant mobile).
