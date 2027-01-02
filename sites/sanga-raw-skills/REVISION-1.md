# Révision 1 · Sanga raw-skills (revue REVUE-1.md, F0 à F2)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | règle `.horaires-jours` placée avant la media query (`global.css`) | 7 jours visibles à 360, 390, 768 ; tableau à 1280 et 1440 |
| F1-1 | corrigé | libellé « Ramen » (`carte.astro`) | 0 occurrence dans dist/ |
| F1-2 | corrigé | bol sans marge négative, `min(86vw, 42svh)` (`global.css`) | bol entier ; bouton Commander finit à 831 px sur 844 (390) ; le second bouton et la note passent sous le pli ; à 360×740 le bouton est aussi sous le pli |
| F1-3 | corrigé | photo 02, bol borné à la hauteur utile (`index.astro`, `global.css`) | hauteur de scène calculée sur l’en-tête réel (82 px) : bas à 720 pour 720 et 900 pour 900 par calcul ; note à 650 et 754 mesurée avant ce réglage |
| F1-4 | corrigé | bloc Livraison gratuite et Paiement (`infos.astro`) | grep dist/ |
| F2-1 | corrigé | « Sanga » en texte à côté du logo (`Base.astro`) | capture 390 et 1440, aucun débordement à 360 |
| F2-2 | corrigé | 4 images OG régénérées (photo et texte) (`public/og/`) | accueil.jpg relue |
| F2-3 | corrigé | « au choix pour les cinq ramen », lien `carte/#ramen`, cases de 220 px au plus | clic shio mesuré, grep |
| F2-4 | corrigé | numéros retirés ; colonne de la carte masquée en mobile | grep `colonne__n` : 0 |
| F2-5 | corrigé | un seul compte par marche, « Quatre familles de plats », « Reste à choisir votre bol. » | grep dist/ |
| F2-6 | corrigé | vignettes générées en carré (`fit="cover"`, cadrage centré) | naturalWidth 112×112 à 1440 |
| F2-7 | corrigé | description du Chashu rétablie, « d’unagi », point final partout | grep dist/, aucune description sans point |
| F2-8 | corrigé | bloc cobalt udon étendu sur les colonnes 5 à 12 | capture 1440 |
| F2-9 | corrigé | sur la carte en mobile, seul le bandeau des rubriques reste collant | en-tête `relative`, rubriques `top: 0` |

F3 non traités (hors périmètre demandé). F3-2 (JSON-LD `aggregateRating`) reste à retirer de préférence.
Build : `scripts/q.sh revision-build pnpm build:site sites/sanga-raw-skills` : exit 0. Aucune erreur console sur 4 pages aux largeurs 360, 390, 768, 1280, 1440. Pas d'audit ni d'axe relancés.
