# Révision 1 · Côté Meuse portfolio (ciblée F1 et F2 ; la revue ne comporte aucun F0)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | hero /bateau/ : `quai-meuse-bateaux.webp` à la place de `ponton-nuit.webp` à texte incrusté (`bateau.astro`) | capture 1440 : hero sans texte parasite, h1 lisible |
| F1-2 | corrige | dégradé sombre en haut de chaque hero photo (`base.css`, `.hero__media::before`, 11 rem, 0,78) | captures 1440 terrasse et bateau : en-tête lisible ; contraste non mesuré par pixels |
| F1-3 | corrige | phrase du menu en terrasse remplacée par un fait connu (`terrasse.astro`) ; traiteur : « prépare les repas de fêtes » (`groupes.astro`) | grep dist : 0 occurrence des anciennes phrases |
| F1-4 | corrige | `geo` JSON-LD émis seulement si `geoPlaceholder` faux (`Base.astro`) | grep dist/index.html : 0 GeoCoordinates |
| F2-1 | corrige | SplitText `aria: 'none'` (`engine/reveal.ts`) | axe : 0 violation, home 1440 et 390 |
| F2-2 | corrige | pied du site en `<section aria-label>` (`Footer.astro`), barre mobile en `<nav aria-label>` (`Base.astro`) | axe : 0 violation (home, bateau, terrasse, groupes, 1440 et 390) ; 1 seul `<footer>` |
| F2-3 | partiel | non rejoué par pixels ; le dégradé améliore le contraste des héros ; faux positif 404 confirmé par la revue | non mesuré |
| F2-4 | corrige | retrait de « sur demande » (`Maree.astro`), « Appelez-nous pour en parler » (`reservation.astro`) ; terrasse : « Téléphone : … » | grep dist : 0 occurrence |
| F2-5 | refuse | réécriture éditoriale multi-pages hors révision ciblée | sans objet |
| F2-6 | refuse | refonte du gabarit eyebrow/numéros : touche à la direction artistique | sans objet |
| F2-7 | corrige | `salle-restaurant.webp` à la place de la photo à affiche de réveillon (`bateau.astro`) | build OK |
| F2-8 | corrige | galerie à 4 images en 2 x 6 colonnes (`base.css`, `:has`) | non recapturé |
| F2-9 | refuse | rééquilibrage des marges : risque de casser la mise en page, non mesuré | sans objet |

Non vérifié : mobile visuel, galerie terrasse, contraste par pixels. Publiable : oui après revue suivante.
