# Révision 1 · Lydie Potelle awwwards

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 (F0) | corrigé | « Au barreau de Namur depuis 2020 » devient « Avocate depuis 2020 » (`cabinet.astro`) | grep dist : 0 « Au barreau de Namur » ; capture 390 et 1440 |
| R2 (F1) | corrigé | trois lignes RC auto en phrases complètes, verbes et condition (« injustement ») de la source `expertise_droit-assurances.txt` (`site.ts`) | grep dist : 0 « Lorsque la responsabilit… » |
| R3 | corrigé | marge 2,5 rem sous le h1 de Matières, et de la 404 qui avait le même défaut (`matieres.astro`, `404.astro`) | écart h1-chapô : 32 px à 390, 17 px à 1440 (404 : 32 px à 390, 17 px à 1440) |
| R4 | corrigé | lien vers `/rendez-vous/#premiere` (`Appel.astro`) | clic réel à 320, 390, 1440 : titre en haut d'écran ; le bord de sa boîte dépasse de 3 à 4 px (haut d'écran ou en-tête), texte lisible |
| R5 | corrigé | section « La liste des avocats » supprimée (`cabinet.astro`) | grep dist : 0 |
| R6 | corrigé | h1 « Page introuvable » (`404.astro`) | 320, 390, 1440 : pas de débordement |
| R7 | corrigé | « divers types de responsabilité civile, tels que » retiré (`site.ts`) ; `a_verifier` déjà présent | grep dist : 0 « divers types » |
| R8 | déjà fait | `a_verifier` de `donnees.json` porte la ligne formation et année 2020 | lecture du fichier |

R9 à R13 (F3) : hors de la liste demandée, non traités. Contrôle métier : 0 ALERTE. Texte du hero inchangé : image OG conservée.
