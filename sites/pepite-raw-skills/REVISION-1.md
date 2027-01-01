# Révision 1 · Pépite raw-skills (REVUE-1)

13 findings F0/F1/F2 corrigés, 0 refusé, 0 impossible. Les F3 sont hors périmètre et non traités.
Build `pnpm build:site` réussi (6 pages). Vérification ciblée : grep dans `dist/`, mesures Playwright, captures.

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | Phrase remplacée par « Composition et prix : à demander à la maison. » ; niches identiques sans I/II/III (cave.astro, global.css) | grep « Du plus petit », `niche__n` : 0 ; capture à 1440 |
| F1-1 | corrigé | « Un menu récent de la maison · samedi 26 décembre 2026 » (index.astro, data.js) ; date sur /carte/ | grep : accueil et carte |
| F1-2 | corrigé | « Deux menus récents », chaque menu daté (carte.astro) | grep : anciens libellés 0, deux dates présentes |
| F1-3 | corrigé | « boutique dès 16 h (jeudi, vendredi), dès 10 h 30 le samedi » (data.js, infos.astro) | « après-midi » : 0 ; 6 pages |
| F1-4 | corrigé | Photo en position absolue, hauteur calée sur l'en-tête, titre borné en svh, variante écran bas (global.css) | Bas du bouton : 678/720, 729/768, 861/900, 1043/1080, 252/390 |
| F1-5 | corrigé | Triptyque en 1/2, cadrage 100 %, 100 %, 58 % (maison.astro) | Captures 390 et 1440 : bouteille, dessert, bougie visibles |
| F2-1 | corrigé | Masque supprimé, nav en pleine largeur, écarts réduits sous 25rem (global.css) | Bord droit du texte : 312/320, 352/360, 382/390 ; débordement 0 |
| F2-2 | corrigé | En-tête compact ; non collant en écran bas | 124 px -> 92 px à 390/360/320 ; 60 px non collant à 844x390 |
| F2-3 | corrigé | Numéro en lien `tel:` dans la phrase (index.astro) | `href="tel:+32476620182"` ; « page Venir » : 0 |
| F2-4 | corrigé | Bloc géant supprimé, photo à sa place (carte.astro, global.css) | `verre__chiffre` : 0 ; capture |
| F2-5 | corrigé | Titre « Réserver une table », bouton « Réserver en ligne » (carte.astro) | « Réservez avant » : 0 |
| F2-6 | corrigé | « envoyez un message avant de venir » (infos.astro) | grep /infos/ |
| F2-7 | corrigé | Eyebrows et numéros retirés ; titres « Les colis à offrir », « Depuis 2017 », « La cave, la table » ; 3e puce retirée (pages, data.js) | « Trois partis », « Partage et convivialité » : 0 |

Débordement horizontal : 0 sur accueil, carte, cave, maison et infos à 320, 390 et 1440 px.

Hypothèses et limites : « jeu. » et « sam. » développés en toutes lettres. Pas de QA complète (axe, LCP) : à la revue suivante.
