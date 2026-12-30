# Révision 1 · Brasserie François (raw-skills) · réponse à REVUE-1.md

Aucun F0. 6 F1 et 8 F2 corrigés, 0 refusé, 0 impossible. F3 (R15 à R20) hors périmètre de cette révision ciblée.
Preuves : build OK ; script Playwright à 1440, 390 et 360 px (accueil, carte, infos, étage) ; h1 des infos à 8 largeurs ; grep dans `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | `norm` remplace œ et æ (`scripts/site.ts`) | « boeuf » : « 5 plats pour « boeuf » » |
| R2 | corrigé | légende conservée par ligne : « le verre · la bouteille », « la coupe · la bouteille », « le verre · les 75 cl » (`data.ts`) | texte de `#vins` |
| R3 | corrigé | `glisse-ruban` anime entre deux polygones à 6 points (`styles/mouvement.css`) | `clip-path` final = polygone à encoches ; capture |
| R4 | corrigé | nav mobile resserrée, masque retiré (`styles/global.css`) | `scrollWidth` = `clientWidth` : 350 à 390, 320 à 360 |
| R5 | corrigé | ligne brunch (horaire, saison, prix) et lien vers l'étage (`pages/index.astro`) | grep « brunch » ; capture |
| R6 | corrigé | bloc « Pratique » : PMR, terrasse et cabanons, WiFi, paiements (`pages/infos.astro`) | grep « PMR », « cabanon », « WiFi », « Maestro » |
| R7 | corrigé | « plats », « vins », « boissons » ; compte retiré de la meta (`pages/carte.astro`) | textes des familles repliées |
| R8 | corrigé | « Saint-Aubain, 3 » insécable ; h1 des infos réduit et colonnes rééquilibrées (`infos.astro`, `global.css`) | texte dans sa colonne de 360 à 1920 px, pas de débordement |
| R9 | corrigé | `.classee__in sup { text-transform: none }` | `text-transform: none` ; capture |
| R10 | corrigé | vrai tracé des abords d'après OpenStreetMap (`assets/plan.svg`), cathédrale, repère BF, attribution | capture 1440 et 390 |
| R11 | corrigé | « ouvre tous les jours dès 10 h, avec une cuisine midi et soir » | grep « de midi à tard » : 0 |
| R12 | corrigé | ruban « Namur », h1 « La carte », ruban de la carte sans doublon, légende de la passe retirée | grep « depuis la place » : 0 |
| R13 | corrigé | tarifs 2027 en prix principal (80 €, 55 €), tarif 2026 daté en note (`data.ts`, `index.astro`) | capture étage et accueil |
| R14 | corrigé | h1 sur deux lignes à 1440, photo de la salle en grand sous le texte, section « salle classée » en deux colonnes (`etage.astro`, `global.css`) | capture 1440 et 390 |

Hypothèses : le plan reprend les coordonnées de `donnees.json` comme centre ; après le 31/12/2026, un nouveau build retire la mention du tarif 2026.
