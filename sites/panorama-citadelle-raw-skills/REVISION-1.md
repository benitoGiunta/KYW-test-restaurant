# Révision 1 · Le Panorama · raw-skills

Résultat : 15 findings corrigés (F1 : 7, F2 : 8), 0 refusé, 0 impossible. Les F3 n'étaient pas dans le périmètre.
Build : `pnpm build:site` via `scripts/q.sh` (exit 0). Mesures Playwright à 1920, 1440, 1366, 1280, 390 et 360 px sur 4 pages : débordement horizontal 0, aucune erreur console.

| Id | Décision | Changement (fichier, sous `src/`) | Preuve |
|---|---|---|---|
| F1-1 | corrigé | hauteur de `.scene` fixée par la fenêtre, image en absolu (`styles/site.css`) | bas du CTA : 855/900, 730/768, 684/720, 802/844, 703/740 |
| F1-2 | corrigé | héros pleine largeur, `sizes="100vw"` (`site.css`, `pages/index.astro`) | largeur photo = fenêtre (1280 à 1440), capture à 1920 |
| F1-3 | corrigé | panneau sous la photo, 40 rem au plus (`site.css`) | photo recouverte : 5 à 7 % sur ordinateur, 17 à 20 % sur mobile |
| F1-4 | corrigé | source portrait 750 x 1363 sous 700 px (`components/Photo.astro`, `data/photos.ts`) | `currentSrc` à 390 et 360 = fichier portrait. Agrandissement limité par la hauteur de l'original |
| F1-5 | corrigé | « places ajoutées en salle » (`pages/lieu.astro`) | texte de la bande lu dans la page |
| F1-6 | corrigé | boissons exclues du total (`data/site.ts`) | « 44 plats » dans `dist/`, plus de « 48 plats » |
| F1-7 | corrigé | « jusqu'à 23 h … (horaires à confirmer) », phrase sur le téléphone supprimée (`data/site.ts`, `pages/infos.astro`) | grep `dist/` : « par téléphone » absent |
| F2-1 | corrigé | trame retirée de la photo (`pages/index.astro`, `site.css`) | capture ; `scene__treille` absent de `dist/` |
| F2-2 | corrigé | « 400 places en terrasse » (`pages/index.astro`) | « 400 places sous » absent de `dist/` |
| F2-3 | corrigé | section et h2 propres, entrée d'index, masquage après le 31/12 (`pages/carte.astro`, `layouts/Base.astro`) | horloge simulée : visible le 28/12, masqué le 02/01 |
| F2-4 | corrigé | titre « Suivre le Panorama » (`pages/infos.astro`) | capture |
| F2-5 | corrigé | légende « Plan schématique », texte du plan agrandi sur mobile, une photo par cellule (`pages/infos.astro`, `site.css`) | captures 390 et 1366 |
| F2-6 | corrigé | index à la ligne au-dessus de 900 px ; en-tête de la carte non collant sur mobile (`site.css`) | débordement de l'index 0 sur ordinateur (85 px de haut) ; 49 px collants sur mobile |
| F2-7 | corrigé | `openingHours`, `image`, `menu`, `acceptsReservations` (`layouts/Base.astro`) | `openingHours` présent sur les 5 pages |
| F2-8 | corrigé | « Quelques repères », trois faits sans les 400 places (`pages/lieu.astro`, `site.css`) | capture du texte : 3 faits |

## À savoir
- `openingHours` publie « Mo-Su 08:00-23:00 », issu de la page d'accueil du client. La page contact donne 11 h pour la brasserie : à confirmer avec le client.
- Sur mobile, l'index des rubriques défile toujours horizontalement. Le bouton « Réserver » de l'en-tête ne reste plus à l'écran sur la page carte.
- Le menu des fêtes disparaît aussi à la source au prochain build après le 31/12/2026.
