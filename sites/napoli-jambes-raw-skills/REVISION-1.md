# Révision 1 · napoli-jambes raw-skills (revue : REVUE-1.md)

Vérification : build OK ; contrôle Playwright sur 5 pages à 1920, 1440, 1024, 768, 390, 360 et 320 px (débordement, console) ; `grep` sur `dist/` ; captures ciblées.

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | « Votre commande » et prix 0 écartés avant tous les comptes ; ruban issu des mêmes listes (`src/data.ts`, `pages/index.astro`) | 0 occurrence dans `dist/` ; 143 références, 20 boissons |
| F1-1 | corrigé | légende posée sur l'angle de la photo ; alt réécrit (`site.css`, `index.astro`) | `elementFromPoint` rend la légende aux 7 largeurs |
| F1-2 | corrigé | largeur du nœud au facteur 1 (`site.css`) | bas des actions à 871 px pour 900 (était 977) |
| F1-3 | corrigé | « Les spéciales, en 30 et en 50 cm » ; même généralisation retirée sur Maison | `grep` : 0 « Chaque spéciale » |
| F1-4 | corrigé | titres « Horaires, adresse, téléphone » et « Téléphone » (`infos.astro`). Partie refusée : « numéro à confirmer » (interdit par `agents/variante-raw-skills/commun.md`, Règles, et `regles.md` R14 : « Rien de visible ne parle de « à confirmer » ») ; le numéro est le champ `telephone` de `donnees.json` | `grep` : 0 « Par téléphone », « appeler », « Ou sur le site » |
| F1-5 | corrigé | table de 20 libellés français, tri par type puis format (`data.ts`) | liste relue dans `dist/.../carte/` (Oasis et Red Bull sans format : absent des données) |
| F2-1 | corrigé | horaires autorisés à passer à la ligne ; titres de famille de la carte aussi sous 22 rem (`site.css`) | 0 débordement à 320 px sur les 5 pages |
| F2-2 | corrigé | barres pleines et repères alignés (`site.css`) | capture Infos 1440 |
| F2-3 | corrigé | repère 55 rattaché au bord de la voie (`infos.astro`, `site.css`) | capture Infos 1440 |
| F2-4 | corrigé | deux ailes en aplat écartées du nœud (`site.css`) | captures 404 à 1440 et 390 |
| F2-5 | corrigé | 7 familles, rangées qui remplissent la largeur (`index.astro`, `site.css`) | 7 entrées dans le ruban |
| F2-6 | corrigé | les quatre formulations réécrites (`maison.astro`, `index.astro`) | `grep` : 0 occurrence des anciennes |

F3-1 à F3-6 : hors périmètre de cette révision (F0 à F2), non traités.

Côté données (non modifié) : `data/restaurants/napoli-jambes/donnees.json` contient l'article parasite « Votre commande » à 0,00 € (capture du panier), à retirer à la source ; `dossier.md` et `donnees.json` divergent sur des fourchettes de prix (voir la revue).
