# Plan de sections (section-layout-systems)

Motifs : SC = scène pleine page, NA = nappe (photo ou fiche posée décalée), LT = liste typographique d'affiche, GR = grille régulière, DE = dépliants (details), TB = tableau, CI = grande citation, RG = frise en rangée, AP = appel de fin de page. Aucun motif 3 fois de suite ; forme exclusive par page en **gras**.

## Accueil (`/`)
1. SC **La rangée de la rue de la Halle** — h1 « Cuisine grecque rue de la Halle » en capitales, chevauchant la photo 01 posée en nappe pivotée ; derrière, la rangée de tables blanc sur bleu qui file en perspective (forme exclusive). CTA ambre « Réserver : 081 23 19 18 ». (R3, R4, R6, R17)
2. LT Plats signatures (O7, R13) — 5 spécialités réelles avec prix, en capitales sur nappe blanche, serviette en repère ; lien vers la carte.
3. NA Deux espaces (O11) — salle (photo 03) en nappe pivotée à gauche, texte à droite sur fond bleu nappe : la salle l'hiver, la terrasse de la ruelle l'été (dite en texte, la façade étant déjà au héros).
4. CI Avis client en grande citation (extrait réel, R15).
5. AP Appel de page : menus groupes (lien groupes) + réserver.

## Carte (`/carte/`) — 80 lignes → R11 « plus de 60 »
1. Store d'ouverture : h1 « La carte du Myconos » + photo 06 en petite nappe ; « Prix par personne, service compris » non affirmé (omis).
2. **Sélection en tête** : 3 plats vedettes (Mézès, Brochette Myconos, Gigot flambé) en trois nappes décalées.
3. **Filtre CSS** (radios + `:has`, sans JS) : tout / de la mer / de la terre / sans viande ; index collant des 11 familles à serviettes (O12), aussi en mobile (barre défilante avec indice).
4. DE 11 familles repliables, chacune une nappe blanche sur bleue, rubriques insécables ; première famille ouverte.
5. AP Appel de page : menus groupes.

## Groupes (`/groupes/`)
1. NA Ouverture : h1 « Deux menus pour grandes tablées » (sur-titre : 15 personnes et plus), photo 04 en nappe.
2. **GR Deux menus côte à côte (O6)** : prix en chiffres d'affiche ambre sur marine, composition en liste. Forme exclusive : deux nappes jumelles en miroir.
3. AP Appel : réserver par téléphone.

## Maison (`/maison/`)
1. NA Ouverture : h1 « Une maison grecque depuis 1986 », photo 02 (meilleure photo) en grande nappe 1:1.
2. LT Récit : Takis, arrivé en Belgique à vingt ans, reprend la maison en 1986 ; Vangelis et Alexandra en cuisine.
3. **CI Coupure de presse** (extrait réel, presse locale) composée comme une nappe pliée — forme exclusive.
4. RG Ce qui est fait maison : dolmas, loukanikas, moussaka (valeurs + histoire) en rangée de trois tables.
5. AP Appel : voir la carte / réserver.

## Infos (`/infos/`)
1. Ouverture : h1 « Venir rue de la Halle », photo 05 (ruelle) ; adresse.
2. **TB Horaires en grille jours × services (O8)**, mercredi fermé en marine ; fermetures de fin d'année selon la date de build (R14).
3. **Numéro de téléphone géant (seule apparition du site, R16)** + « réservation par téléphone pendant les heures d'ouverture ».
4. **Plan stylisé** : piétonnier, rue de la Halle, point du restaurant (SVG dessiné, tables en rangée), lien Google Maps et Facebook (liens externes signalés).
5. AP Appel final : appeler.

## Pied (toutes pages)
Adresse, horaires en une ligne, téléphone, réserver, Facebook, pages ; puis pied KYW inchangé.
