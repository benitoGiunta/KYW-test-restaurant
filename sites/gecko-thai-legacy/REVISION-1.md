# Révision 1 · gecko-thai legacy (revue REVUE-1, F0 à F2)

| Finding | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-1 CLS mobile Namur | corrigé | Polices Jost 700 et Karla servies en woff2 locales avec `<link rel="preload">` et `@font-face` (`src/layouts/Base.astro`, fichiers déjà dans `public/fonts/`), lien Google Fonts retiré ; replis `local("Arial"), local("Liberation Sans"), local("Helvetica Neue"), local("Roboto")` (`src/styles/tokens.css`) | CPU x4 + 4G lente, 2 passes, 390 px : namur 0,000, grez-doiceau 0,000, accueil 0,000 (avant : 0,140) ; `document.fonts` : Jost et Karla `loaded` ; 0 occurrence `fonts.googleapis` dans dist |
| F1-2 JSON-LD | corrigé | `@graph` de `Restaurant` (nom, adresse, tél., geo, `openingHoursSpecification` tirés de `site.ts`) : deux entrées sur les pages générales, une sur `/namur/` et `/grez-doiceau/` (prop `lieu`) ; pas d'`aggregateRating` | `ld+json` = 1 sur index, namur, 404 |
| F2-1 hero vide | corrigé | Bloc texte centré verticalement, plus de `margin-top: auto` (`src/styles/page.css`) | 1440x900 : bloc 130-877, h1 à 298, dernier élément à 709 (marges 168 / 168 px) |
| F2-2 slogan répété | corrigé | 1re valeur « Cuisiné à la demande » (`site.ts`, tiré de « cuisiné pour votre commande ») ; pied raccourci (`Foot.astro`) | 2 occurrences restantes dans index.html (lead du hero + h2) |
| F2-3 double contentinfo | corrigé | `<footer class="close">` devenu `<section aria-label="Au revoir et coordonnées">` (`Foot.astro`) ; `kyw-footer` intact | 1 seul `footer`/`contentinfo` par page (accueil, namur, contact) |
| F2-4 méta | corrigé | canonical, og:type/locale/site_name/title/description/url/image (photo du hero), twitter:card (`Base.astro`) | présents sur index, namur, 404 |
| F2-5 prix accueil | corrigé | Format nommé quand Namur affiche le cornet : « Namur cornet dès 8,50 € / Grez-Doiceau boîte dès 14,50 € » (`Dish.astro`) | grep dist/index.html : 2 paires cornet/boîte (Pad Thai, Keng Deng), chiffres inchangés |
| F2-6 cibles 19 px | corrigé | `display:inline-block; min-block-size:24px; line-height:1.6` sur liens tel/mailto des adresses, coordonnées, pied et paragraphes de `main` (`page.css`) | 0 lien tel/mailto < 23,5 px sur accueil, namur, contact à 1440 px |

Aussi (F3, gratuit) : `<title>` de l'accueil ramené à 70 caractères (F3-1). Non traités : F3-2 à F3-5.

Hypothèses : origine canonique = `Astro.site` (injecté par le build) ; image OG = photo du hero.

Sloplint (src + URL, genre atmospheric), non-régressions à noter, hors liste : 2 FAIL 26a anneau de focus sur `a.cell` du hero (préexistants, non dans F0 à F2), 1 FAIL « overflow-x: clip on body only » (faux positif : `html, body` posés ensemble en `is:global`), 1 REFLEX 79 (191 px sous le contenu centré du hero, contre 168 px au-dessus : le bloc est centré, jugé acceptable). Pas de capture visuelle complète ni d'axe complet (rôle de la revue suivante).
