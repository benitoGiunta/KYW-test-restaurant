# DESIGN — Toque & Chez Vous, variante portfolio (gabarit « Collage »)

## Choix du gabarit (matrice, /5)
Restaurant : chef privé à domicile et traiteur premium, sans salle ni horaires ; 3 vies (domicile, entreprises et événements, La Salle sur Demande) plus une carte cadeau ; 13 photos pro (portraits 2:3 dominants, un paysage 3:2) ; menus en PDF, pas de prix ; devis Fillout.

| Gabarit | Positionnement | Ambiance | Contenu dispo | Type de carte | Réservation | Signature | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| collage | 5 (lieu « à plusieurs vies ») | 4 | 4 | 3 | 3 | 4 (une couleur par activité) | 23 |
| velours | 3 (gastro, mais menu unique) | 4 | 3 | 3 | 2 | 3 | 18 |
| comptoir | 3 | 3 | 4 (assiette seule) | 3 | 2 | 3 | 18 |
| cahier | 4 (traiteur, produits locaux) | 3 | 3 | 4 | 2 | 3 | 19 |
| quatre-mains | 2 (pas de duo) | 3 | 2 | 3 | 2 | 2 | 14 |
| forno, braise, verger, ardoise, maree, nocturne, affiche, encre, guinguette, journee | 1 à 3 | 1 à 3 | 2 à 3 | 2 à 3 | 1 à 3 | 1 à 3 | 10 à 16 |

Décision : **collage**. Le client vend trois vies distinctes ; chacune devient un aplat de couleur, comme les activités du gabarit. Le logo en trois cases épouse « Toque / & / Chez Vous ». Collage n'était pas encore dans `gabarits/UTILISATION.md` (à mettre à jour par la session mère : le dossier `gabarits/` est protégé).

## Direction artistique
- Palette tirée du logo et de la veste du chef (liseré rose) : encre noire, écru, fuchsia `#f0529a` (chef à domicile), rose pâle `#f7c6dc` (entreprises et événements), lilas `#d6c3ec` (La Salle sur Demande), post-it champagne `#f6e6a6`. Les noms de variables du moteur (`--c-vert`, `--c-rose`, `--c-bleu`) sont conservés, seules les valeurs changent.
- Typographie du gabarit conservée (Libre Caslon, Space Mono) : proche du serif italique du site actuel.
- Hero : photo paysage de la sauce versée (2400 px) ; favicon tiré du logo ; OG 1200x630 recadrée du hero.

## Sections
- Conservées : hero en 3 cases, manifeste + bulle (devise du chef), trois aplats d'activité, cartouche sur photo (Toque Box), infos en 4 cartes, agenda, page « chef » (ex histoire), 404.
- Retirées : horaires, réservation de table, avis (aucun avis connu), équipe (un seul chef), brunch et sa tasse, scène, formulaires de démonstration.
- Ajoutées : pages `menus` (menu assis, walking dinner, buffet, menu des fêtes avec prix réels), `toque-box` (carte cadeau, paniers, atelier), `salle`, `devis` (renvoi vers Fillout, téléphone, e-mail).
- Composants modifiés : `Agenda.astro` (date réelle en grand à la place du jour de semaine), `Header`/`Footer` (liens), `Base.astro` (JSON-LD `FoodService`, sans horaires ni GPS).

## Données
`src/data/site.ts` + `src/data/carte.json` (tiré de `donnees.json` par script). Aucune donnée inventée : horaires, avis, GPS, prix des formules absents (« tarif sur devis »). Aucun `placeholder: true` nécessaire. Adresse publiée : La Salle sur Demande, Spontin (site du client) ; l'adresse BCE de Namur n'est pas publiée.

## Adéquation estimée : 82 %
1. Les trois activités réelles prennent chacune une couleur et un aplat (structure fidèle à l'offre).
2. Photos pro nombreuses, identité noir et rose respectée, devise du chef mise en avant.
3. Contenu 100 % issu du dossier, sans faux avis ni faux horaires.

Limites : photos surtout verticales sous un gabarit pensé pour le paysage (recadrages à vérifier en phase 2) ; pas de photo de la salle ; pas de vrai formulaire de devis intégré (Fillout externe) ; intro de loader et signature à valider en phase 2.
